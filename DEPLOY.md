# Deploying thingelstad.xyz

The application lives in `/Users/otto/Projects/thingelstad.com/thingelstad.xyz` (moved into the thingelstad.com tree on 2026-11-09), as its own repository beside the Thingelstad.com publishing repositories. Hosting is AWS in account `<account>`, with application resources in `us-east-1`. DNS is a Route 53 hosted zone owned by the `dns-thingelstad-xyz` stack in `projects-sysadmin` (moved from Namecheap BasicDNS on October 27, 2026; Namecheap remains the registrar). See `DNS.md`.

## Resources

- `thingelstad-xyz-certificate`: ACM certificate for the apex and `www`. Its initial creation waits for external DNS validation.
- `thingelstad-xyz-site`: private versioned static bucket, CloudFront distribution with an Origin Access Control, a response headers policy, the directory-index CloudFront Function, and the distribution's access logs (no alarm since November 3, 2026). The distribution uses the shared `edge` web ACL, imported from projects-sysadmin's `edge-waf` stack (rules count only until tuned), through the reviewed change set `cloud-engineer-edge-waf-20261102` on November 2, 2026.
- `thingelstad-xyz-delivery`: repository-scoped GitHub OIDC application delivery role.
- Templates are generated from `infra/templates.mjs` by `npm run templates` into the gitignored `infra/generated/`. The certificate is separate so its external validation cannot block hosting changes.
- Each stack carries the standard tags in `infra/deployment.json` `stackTags`, and CloudFormation propagates them to the resources. Change sets that omit `Tags` keep them; pass them when creating a stack. Templates set no tags of their own.
- `thingelstad-xyz-assets`, the deployment-artifact bucket for the retired guide, was removed with the guide (see below).

## Build

```sh
npm ci
npm run check
npm run templates
```

`npm run check` runs formatting, lint, unused-code checks, TypeScript, unit tests, and the Eleventy build into `_site/`. Only `_site/` is uploaded. Nothing from `research/` is part of the build.

## Publish an update

Pushing to `main` publishes (see GitHub Actions delivery below). To publish by hand, use `cloud-engineer` in `us-east-1`. Verify STS account `<account>` and `assumed-role/ProjectsCloudEngineer/projects-cloud-engineer` before mutation. Agents use AWS MCP; human CLI commands use the same profile.

1. Build. If `infra/templates.mjs` changed, validate the generated templates with cfn-lint, `infra/security.guard`, and a CloudFormation change set against the stack; inspect, execute, and wait for `UPDATE_COMPLETE`. Only then may the code change merge: the deploy refuses to publish while the live template differs from the generated one.
2. Upload `_site/` in the order `scripts/publish-plan.mjs` gives: `assets/` (content-hashed stylesheet, script, and fonts) and the search index's content-named files under `pagefind/` with `Cache-Control: public,max-age=31536000,immutable`, then the other files and pages with `Cache-Control: no-cache`, the front page last. Every object gets an explicit content type with charset (`.md` is `text/markdown`; `feed.xml` and `activity.xml` are `application/rss+xml` and `feed.json` is `application/feed+json`, the types their head links name, while the sitemap and other JSON keep `application/xml` and `application/json`). Every file is copied on every deploy, so a changed type lands on the next one. Keep old assets for already-open pages and rollback; nothing is deleted.
3. Invalidate `/*` on the stack’s distribution.
4. Verify the front page and a thing page match the built bytes and a missing page returns 404.

Intercept the Tinylytics collector during browser checks to keep test visits out of live analytics.

## Directory URLs and the 404 page

The site is a tree of directories, each holding an `index.html`, and S3 behind Origin Access Control does not serve directory indexes. The distribution's default behavior runs the `thingelstad-xyz-site-directory-index` CloudFront Function (cloudfront-js-2.0, viewer request): a URI ending in `/` gets `index.html` appended, a URI whose last segment has no dot is redirected (301) to its slash form, and anything with a dot passes through. A request for `www.thingelstad.xyz` is redirected (301) once to the apex, already in slash form. Redirects keep the query string. The code is in `infra/viewer-request.mjs`, and `tests/deployment.test.ts` runs it. A missing object is a 403 from S3 (CloudFront has no `ListBucket`), so both 403 and 404 are mapped to `/404.html` with a 404 status and a 10-second error cache. Both were added through the reviewed change set `cloud-engineer-directory-index-20261017` on October 17, 2026; the www redirect through `cloud-engineer-www-redirect-20261020` on October 20, 2026.

The same function carries the round 2 redirects (301, keeping the query): `/timeline/`, `/history` and `/activity/` to `/years/`, `/topics/` to `/things/`, `/topics/<id>/` to `/things/?topic=<id>`. It went live through the reviewed change set `cloud-engineer-round2-redirects-20261104` on November 4, 2026, which modified only the function and the distribution. A change set goes first, so the old addresses redirected to pages the next deploy published, a gap of about eight minutes. A redirect the function sends always starts with exactly one slash, so `//example.com/x` goes to `/example.com/x/` on this site and never to another one (change set `cloud-engineer-redirect-one-slash-20261224`, December 24, 2026). A thing that was folded into another redirects to it: `retiredThings` in `infra/viewer-request.mjs` lists the seven (Jamie, December 24, 2026; change set `cloud-engineer-retired-things-20261224`). A thing that simply left has no redirect and answers 404.

## Connect the custom domain

The two ACM validation CNAMEs and the apex and `www` routing records are in the `thingelstad.xyz` zone stack (`config/dns-thingelstad-xyz-stack.yaml` in `projects-sysadmin`); keep the CNAMEs for automatic certificate renewal. A new or changed record is a pull request to that stack and a deploy, never a console edit. If the certificate is ever replaced, add its validation CNAMEs to the zone stack (or give the certificate `DomainValidationOptions` with the zone's `HostedZoneId`), wait for ACM to reach `ISSUED` and the certificate stack to complete, then update the site stack's `CertificateArn` to the certificate stack output. Both HTTPS names and desktop/phone browsing passed on October 13, 2026; `infra/deployment.json` records the state.

The apex is an alias A/AAAA to the CloudFront hostname. Do not copy CloudFront's current IP addresses into fixed A records. `www` uses an ordinary CNAME. Current resource IDs and verification state are in `infra/deployment.json`.

## Operations

Every response carries a Content-Security-Policy (reviewed change set `cloud-engineer-content-security-policy-20261224`, December 24, 2026, which modified only the response headers policy). It is written in `infra/content-security-policy.mjs`: the site's own files, Tinylytics, WebAssembly for Pagefind, the two inline scripts by hash, the two image hosts, and the six sites the gadgets read. A headless browser loaded 22 pages under it, every gadget page included, with no violation. `npm run site:build` fails when a built page has an inline script or an outside host the policy does not name, so a new gadget source or inline script is an infrastructure change: edit the policy, apply the change set, then merge.

The site has no CloudWatch alarm: `thingelstad-xyz-site-distribution-5xx` was retired through the reviewed change set `cloud-engineer-remove-alarms-20261103` on November 3, 2026, when Jamie cut the account to a handful of alarms, none here. There is no application runtime: the site is files in a bucket.

CloudFront access logs go to the CloudWatch Logs group `/thingelstad-xyz/web-access`, kept 24 months (731 days), through CloudFront standard logging (delivery source and destination `thingelstad-xyz-web-access`, JSON). The shape is the other sites' (`/links/web-access`, `/weekly/web-access`): time, method, path, status, bytes, range, timings, edge result and location, protocol, and user agent, with no client IP and no query string. Added through the reviewed change set `cloud-engineer-access-logs-20261026` on October 26, 2026.

IndexNow: after the deploy is verified, `scripts/deploy.mjs` tells IndexNow (Bing, Yandex, Seznam, Naver, Yep) which pages that deploy changed (`scripts/indexnow.mjs`). Before uploading it lists the bucket's `index.html` objects with their ETags; a sitemap page on `thingelstad.xyz` whose object is missing or whose ETag differs from the MD5 of the built file is changed (the bucket is SSE-S3 and pages go up single-part, so the ETag is the MD5). No change, no ping. The key is public by design and served at `/79f379d18599eeec9bebf34c9a2a5deb.txt` (the key as its whole body, `text/plain`), shared with Jamie's other sites and kept out of the sitemap, feeds and search. A failed listing or ping is logged and never fails the deploy. By hand only `node scripts/indexnow.mjs --dry-run [live.json]` runs, which prints the payload and sends nothing.

The site bucket is versioned, so rollback is restoring the previous object versions (or reverting the commit on `main` and letting delivery republish) and invalidating. After a deploy is verified it removes the files that build no longer writes, other than content-named ones: the page and Markdown twin of a thing that left the registry, a page a redesign merged away. It refuses when there are more than 100. Old hashed assets stay, since they serve already-open pages. A removed file's versions stay 30 days, like every old version (lifecycle rule `ExpireOldVersions`, change set `cloud-engineer-expire-old-versions-20261224`), so rollback by restoring a version works for that long. Never delete an object by hand.

## GitHub Actions delivery

The `CI and deploy` workflow checks each commit with Quality, Browser, and CodeQL jobs. Only a passing push to `main` (or a manual run on `main`) reaches Deploy. Deploy checks out the same workflow commit, rebuilds from the lockfile, assumes the `thingelstad-xyz-delivery` stack's role through the account's existing GitHub OIDC provider, and runs `npm run deploy`. The role ARN is the non-secret repository variable `AWS_DEPLOY_ROLE_ARN`. Only this repository's immutable OIDC subject `repo:jthingelstad@5351/thingelstad.xyz@1417506858:ref:refs/heads/main` is trusted; PR jobs have no AWS token permission.

The role can list, read, and write the site bucket, create and read invalidations on this site's distribution, and read (`DescribeStacks`, `GetTemplate`) this site's stack. It can remove an object (which, on this versioned bucket, leaves its versions) but not a version. It cannot change CloudFormation, IAM, or CloudFront configuration. `scripts/deploy.mjs` checks the runtime identity, requires the stack to be in a complete state, compares the generated site template to the live template and stops if they differ, uploads in the publish-plan order, invalidates `/*`, waits for the invalidation, verifies the front page, one thing page, and a 404 against the built bytes, and then removes what the build no longer writes and invalidates once more. Deployments serialize without canceling an active release, and delivery checks the current `main` revision before publishing, so stale workflow reruns cannot overwrite a newer release.

To change the delivery role itself, regenerate `infra/generated/delivery.json`, review it with cfn-lint and a change set, and apply it with `CAPABILITY_IAM` through `cloud-engineer`.

## Retiring the AI guide (October 17, 2026)

The guide (a Lambda Web Function calling Bedrock, a DynamoDB daily allowance table, two log groups, a failure metric and alarm, a runtime role, a resource policy, and a CloudFront origin plus `/api/*` behavior) was removed in reviewed change sets, in this order, before the code that drops it from `infra/templates.mjs` merged:

1. `cloud-engineer-retire-guide-step1-20261017` on `thingelstad-xyz-site`: switched the allowance table, both log groups, and the Web Function revision from `Retain` to `Delete` policies. CloudFormation applies the policy from the last template that declared a resource, so this had to land as its own update.
2. `cloud-engineer-retire-guide-step2-20261017` on `thingelstad-xyz-site`: the static-site template. Removes the eleven guide resources, the `api` origin, and the `/api/*` behavior; the distribution keeps its aliases, certificate, headers policy, directory-index function, and error pages. The only parameter left is `CertificateArn`.
3. `thingelstad-xyz-assets` stack deletion. The bucket `thingelstad-xyz-assets-assetsbucket-p9dnw4dc1dcv` had `Retain`; it was emptied (12 object versions, the old guide ZIPs) and deleted on October 17, 2026 after Jamie's approval. Nothing of the guide remains in the account.
4. `cloud-engineer-delivery-shrink-20261017` on `thingelstad-xyz-delivery`: the role loses the assets bucket, change-set, `DescribeEvents`, IAM, and Lambda permissions described above.

Bedrock invocation logging is an account-level setting and was not part of this retirement. The host-side editor service `com.thingelstad.collection-editor` and its Tailscale Serve mapping on port 10003 were removed from Otto the same day.
