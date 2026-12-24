import { writeFileSync, mkdirSync } from 'node:fs';
import { contentSecurityPolicy } from './content-security-policy.mjs';
import { viewerRequestCode } from './viewer-request.mjs';
const ref = (name) => ({ Ref: name });
const sub = (value) => ({ 'Fn::Sub': value });
const get = (name, field) => ({ 'Fn::GetAtt': [name, field] });
const yes = (a, b) => ({ 'Fn::If': ['CustomDomain', a, b] });
const bucket = () => ({
  Type: 'AWS::S3::Bucket',
  DeletionPolicy: 'Retain',
  UpdateReplacePolicy: 'Retain',
  Properties: {
    PublicAccessBlockConfiguration: {
      BlockPublicAcls: true,
      BlockPublicPolicy: true,
      IgnorePublicAcls: true,
      RestrictPublicBuckets: true
    },
    BucketEncryption: {
      ServerSideEncryptionConfiguration: [{ ServerSideEncryptionByDefault: { SSEAlgorithm: 'AES256' } }]
    },
    VersioningConfiguration: { Status: 'Enabled' },
    // Versions are the undo for a bad deploy, not an archive: an old version, and the marker a delete leaves,
    // go after 30 days (Jamie, 2026-12-24). The Playdate and Thingy site buckets keep the same rule.
    LifecycleConfiguration: {
      Rules: [
        { Id: 'AbortIncompleteUploads', Status: 'Enabled', AbortIncompleteMultipartUpload: { DaysAfterInitiation: 7 } },
        {
          Id: 'ExpireOldVersions',
          Status: 'Enabled',
          NoncurrentVersionExpiration: { NoncurrentDays: 30 },
          ExpiredObjectDeleteMarker: true
        }
      ]
    }
  }
});
const output = (value) => ({ Value: value, Description: 'Deployment resource' });
const wrap = (description, Resources, Outputs, extra = {}) => ({
  AWSTemplateFormatVersion: '2010-09-09',
  Description: description,
  ...extra,
  Resources,
  Outputs
});
mkdirSync('infra/generated', { recursive: true });
const save = (name, template) =>
  writeFileSync(`infra/generated/${name}.json`, JSON.stringify(template, null, 2) + '\n');
save(
  'certificate',
  wrap(
    'Thingelstad.xyz HTTPS certificate - external DNS validation',
    {
      Certificate: {
        Type: 'AWS::CertificateManager::Certificate',
        Properties: {
          DomainName: 'thingelstad.xyz',
          SubjectAlternativeNames: ['www.thingelstad.xyz'],
          ValidationMethod: 'DNS'
        }
      }
    },
    { CertificateArn: output(ref('Certificate')) }
  )
);
save(
  'site',
  wrap(
    'Thingelstad.xyz static site',
    {
      SiteBucket: bucket(),
      OriginAccess: {
        Type: 'AWS::CloudFront::OriginAccessControl',
        Properties: {
          OriginAccessControlConfig: {
            Name: sub('${AWS::StackName}-s3'),
            OriginAccessControlOriginType: 's3',
            SigningBehavior: 'always',
            SigningProtocol: 'sigv4'
          }
        }
      },
      Headers: {
        Type: 'AWS::CloudFront::ResponseHeadersPolicy',
        Properties: {
          ResponseHeadersPolicyConfig: {
            Name: sub('${AWS::StackName}-headers'),
            SecurityHeadersConfig: {
              ContentSecurityPolicy: { ContentSecurityPolicy: contentSecurityPolicy, Override: true },
              ContentTypeOptions: { Override: true },
              FrameOptions: { FrameOption: 'DENY', Override: true },
              ReferrerPolicy: { ReferrerPolicy: 'strict-origin-when-cross-origin', Override: true },
              StrictTransportSecurity: { AccessControlMaxAgeSec: 31536000, Override: true }
            }
          }
        }
      },
      // Directory indexes, the slash form, and www to the apex. The code and its rules are in viewer-request.mjs.
      DirectoryIndex: {
        Type: 'AWS::CloudFront::Function',
        Properties: {
          Name: sub('${AWS::StackName}-directory-index'),
          AutoPublish: true,
          FunctionConfig: {
            Comment: 'Serve index.html for directory URLs and redirect www to the apex',
            Runtime: 'cloudfront-js-2.0'
          },
          FunctionCode: viewerRequestCode
        }
      },
      Distribution: {
        Type: 'AWS::CloudFront::Distribution',
        Properties: {
          DistributionConfig: {
            Enabled: true,
            Comment: 'Thingelstad.xyz - Things I have built',
            PriceClass: 'PriceClass_100',
            IPV6Enabled: true,
            HttpVersion: 'http2and3',
            // The shared web ACL from projects-sysadmin's edge-waf stack, counting only until tuned.
            WebACLId: { 'Fn::ImportValue': 'edge-waf-WebAclArn' },
            DefaultRootObject: 'index.html',
            Aliases: yes(['thingelstad.xyz', 'www.thingelstad.xyz'], ref('AWS::NoValue')),
            ViewerCertificate: yes(
              {
                AcmCertificateArn: ref('CertificateArn'),
                SslSupportMethod: 'sni-only',
                MinimumProtocolVersion: 'TLSv1.2_2021'
              },
              { CloudFrontDefaultCertificate: true }
            ),
            Origins: [
              {
                Id: 'site',
                DomainName: get('SiteBucket', 'RegionalDomainName'),
                OriginAccessControlId: ref('OriginAccess'),
                S3OriginConfig: { OriginAccessIdentity: '' }
              }
            ],
            DefaultCacheBehavior: {
              TargetOriginId: 'site',
              ViewerProtocolPolicy: 'redirect-to-https',
              AllowedMethods: ['GET', 'HEAD', 'OPTIONS'],
              CachedMethods: ['GET', 'HEAD'],
              Compress: true,
              CachePolicyId: '658327ea-f89d-4fab-a63d-7e88639e58f6',
              ResponseHeadersPolicyId: ref('Headers'),
              FunctionAssociations: [{ EventType: 'viewer-request', FunctionARN: get('DirectoryIndex', 'FunctionARN') }]
            },
            // A missing object is a 403 from S3 behind OAC (no ListBucket). Both become the site's 404 page.
            CustomErrorResponses: [
              { ErrorCode: 403, ResponseCode: 404, ResponsePagePath: '/404.html', ErrorCachingMinTTL: 10 },
              { ErrorCode: 404, ResponseCode: 404, ResponsePagePath: '/404.html', ErrorCachingMinTTL: 10 }
            ]
          }
        }
      },
      SitePolicy: {
        Type: 'AWS::S3::BucketPolicy',
        Properties: {
          Bucket: ref('SiteBucket'),
          PolicyDocument: {
            Version: '2012-10-17',
            Statement: [
              {
                Effect: 'Allow',
                Principal: { Service: 'cloudfront.amazonaws.com' },
                Action: 's3:GetObject',
                Resource: sub('${SiteBucket.Arn}/*'),
                Condition: {
                  StringEquals: {
                    'AWS:SourceArn': sub(
                      'arn:${AWS::Partition}:cloudfront::${AWS::AccountId}:distribution/${Distribution}'
                    )
                  }
                }
              }
            ]
          }
        }
      },
      // Access logs, the same shape as the other sites' (/links/web-access, /weekly/web-access): CloudFront's
      // standard logging into CloudWatch Logs, kept 24 months (731 days), with no client IP and no query string.
      AccessLogGroup: {
        Type: 'AWS::Logs::LogGroup',
        Properties: { LogGroupName: '/thingelstad-xyz/web-access', RetentionInDays: 731 }
      },
      AccessLogSource: {
        Type: 'AWS::Logs::DeliverySource',
        Properties: {
          Name: 'thingelstad-xyz-web-access',
          LogType: 'ACCESS_LOGS',
          ResourceArn: sub('arn:${AWS::Partition}:cloudfront::${AWS::AccountId}:distribution/${Distribution}')
        }
      },
      AccessLogDestination: {
        Type: 'AWS::Logs::DeliveryDestination',
        Properties: {
          Name: 'thingelstad-xyz-web-access',
          DestinationResourceArn: get('AccessLogGroup', 'Arn'),
          OutputFormat: 'json'
        }
      },
      AccessLogDelivery: {
        Type: 'AWS::Logs::Delivery',
        DependsOn: 'AccessLogSource',
        Properties: {
          DeliverySourceName: 'thingelstad-xyz-web-access',
          DeliveryDestinationArn: get('AccessLogDestination', 'Arn'),
          RecordFields: [
            'timestamp(ms)',
            'cs-method',
            'cs-uri-stem',
            'sc-status',
            'sc-bytes',
            'sc-range-start',
            'sc-range-end',
            'time-taken',
            'time-to-first-byte',
            'x-edge-result-type',
            'x-edge-detailed-result-type',
            'x-edge-location',
            'cs-protocol',
            'cs(User-Agent)'
          ]
        }
      }
    },
    {
      SiteBucket: output(ref('SiteBucket')),
      DistributionId: output(ref('Distribution')),
      CloudFrontDomain: output(get('Distribution', 'DomainName'))
    },
    {
      Parameters: {
        CertificateArn: { Type: 'String', Default: '' }
      },
      Conditions: { CustomDomain: { 'Fn::Not': [{ 'Fn::Equals': [ref('CertificateArn'), ''] }] } }
    }
  )
);

// Application delivery only. Infrastructure changes remain a separate deployment.
save(
  'delivery',
  wrap(
    'Thingelstad.xyz GitHub application delivery',
    {
      DeploymentRole: {
        Type: 'AWS::IAM::Role',
        Properties: {
          AssumeRolePolicyDocument: {
            Version: '2012-10-17',
            Statement: [
              {
                Effect: 'Allow',
                Principal: {
                  Federated: sub(
                    'arn:${AWS::Partition}:iam::${AWS::AccountId}:oidc-provider/token.actions.githubusercontent.com'
                  )
                },
                Action: 'sts:AssumeRoleWithWebIdentity',
                Condition: {
                  StringEquals: {
                    'token.actions.githubusercontent.com:aud': 'sts.amazonaws.com',
                    'token.actions.githubusercontent.com:sub':
                      'repo:jthingelstad@5351/thingelstad.xyz@1417506858:ref:refs/heads/main'
                  }
                }
              }
            ]
          },
          Policies: [
            {
              PolicyName: 'ApplicationDelivery',
              PolicyDocument: {
                Version: '2012-10-17',
                Statement: [
                  {
                    Effect: 'Allow',
                    Action: ['s3:ListBucket', 's3:GetBucketLocation'],
                    Resource: sub('arn:${AWS::Partition}:s3:::${SiteBucket}')
                  },
                  {
                    Effect: 'Allow',
                    // DeleteObject removes a page the build no longer writes. On this versioned bucket that
                    // leaves the old version in place for 30 days; the role cannot delete a version.
                    Action: ['s3:GetObject', 's3:PutObject', 's3:DeleteObject'],
                    Resource: sub('arn:${AWS::Partition}:s3:::${SiteBucket}/*')
                  },
                  {
                    Effect: 'Allow',
                    Action: [
                      'cloudfront:CreateInvalidation',
                      'cloudfront:GetInvalidation',
                      'cloudfront:GetDistribution'
                    ],
                    Resource: sub('arn:${AWS::Partition}:cloudfront::${AWS::AccountId}:distribution/${DistributionId}')
                  },
                  {
                    // Read-only: the deploy refuses to publish unless the live template matches the generated one.
                    Effect: 'Allow',
                    Action: ['cloudformation:DescribeStacks', 'cloudformation:GetTemplate'],
                    Resource: sub(
                      'arn:${AWS::Partition}:cloudformation:${AWS::Region}:${AWS::AccountId}:stack/thingelstad-xyz-site/*'
                    )
                  }
                ]
              }
            }
          ]
        }
      }
    },
    { DeploymentRoleArn: output(get('DeploymentRole', 'Arn')) },
    {
      Parameters: {
        SiteBucket: { Type: 'String' },
        DistributionId: { Type: 'String' }
      }
    }
  )
);
