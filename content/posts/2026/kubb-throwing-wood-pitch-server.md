---
date: 2026-11-21
kind: milestone
title: 'Kubb: Throwing Wood’s online play moves to the pitch server'
summary: 'Live play on the web moves from the WebSocket rooms to a pitch server on Cloudflare, a Worker with Durable Objects for the pitches and the lobby, beside an HTTPS API. A dropped connection comes back in about a second. The old rooms server is retired the same day, the privacy page names Cloudflare, and the iPhone game follows in build 162 the next day.'
source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/102
things:
  - kubb-throwing-wood-web
  - kubb-throwing-wood-iphone
---
