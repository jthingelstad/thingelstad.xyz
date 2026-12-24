// The viewer-request CloudFront Function for the site distribution (cloudfront-js-2.0), kept as source
// here so tests can run it. S3 behind Origin Access Control does not serve directory indexes, so
// "/things/elixir/" is rewritten to its index.html and "/things/elixir" is sent to the slash form. Paths
// with a dot are files and pass through. www.thingelstad.xyz answers with one redirect to the apex, already
// in slash form. Redirects keep the query string as the viewer sent it. The pages the 2026 redesign merged answer
// with one redirect to where they went, and a browser carries the #fragment across: /years/ reads a fragment that
// names a year, a week or an event and goes on to that year's page. A thing that was folded into another
// (retiredThings, below) answers with one redirect to the thing that took it in.
// A redirect on this host always starts with exactly one slash: "//example.com/x" would otherwise be sent to
// "//example.com/x/", which a browser reads as another site.
// Things that left the registry by becoming part of another thing, and the thing each became part of. A thing
// that simply left has no entry: the deploy removes its page and its address answers 404.
export const retiredThings = {
  'another-thing-builder': 'wt-builder',
  'elixir-ladder': 'elixir',
  'homebrew-mb-tap': 'mb',
  librarian: 'thingy',
  'thing-hugo': 'jamie-thingelstad-blog',
  'things-4-good-fall-fundraiser': 'things-4-good',
  'wicky-thing-candles': 'things-4-good'
};
export const viewerRequestCode = `var apex = 'https://thingelstad.xyz';
var retired = ${JSON.stringify(retiredThings)};

function search(querystring) {
  var parts = [];
  for (var name in querystring) {
    var item = querystring[name];
    var values = item.multiValue ? item.multiValue : [item];
    for (var i = 0; i < values.length; i++) parts.push(values[i].value === '' ? name : name + '=' + values[i].value);
  }
  return parts.length ? '?' + parts.join('&') : '';
}

function moved(location) {
  return { statusCode: 301, statusDescription: 'Moved Permanently', headers: { location: { value: location } } };
}

function renamed(path) {
  if (path === '/timeline/' || path === '/history/' || path === '/activity/') return '/years/';
  if (path === '/topics/') return '/things/';
  var thing = path.match(/^\\/things\\/([a-z0-9-]+)\\/$/);
  if (thing && Object.prototype.hasOwnProperty.call(retired, thing[1])) return '/things/' + retired[thing[1]] + '/';
  var topic = path.match(/^\\/topics\\/([a-z0-9-]+)\\/$/);
  return topic ? '/things/?topic=' + topic[1] : null;
}

function joined(path, query) {
  return path.includes('?') && query ? path + '&' + query.slice(1) : path + query;
}

function handler(event) {
  var request = event.request;
  var uri = request.uri;
  var host = request.headers.host ? request.headers.host.value.toLowerCase() : '';
  var bare = !uri.endsWith('/') && !uri.split('/').pop().includes('.');
  var target = bare ? uri + '/' : uri;
  var query = search(request.querystring);
  var current = renamed(target);
  if (host === 'www.thingelstad.xyz') return moved(apex + joined(current || target, query));
  if (current) return moved(joined(current, query));
  if (bare) return moved(target.replace(/^[\\/\\\\]+/, '/') + query);
  if (uri.endsWith('/')) request.uri = uri + 'index.html';
  return request;
}
`;
