# @next/routing: external rewrite drops the incoming query string

```sh
npm install
npm run repro
```

Observed with `@next/routing@16.4.2` (and the same code is in `16.5.1` and `16.6.0-canary.9`):

```
external: https://example.com/api/items?page=2&sort=asc
  -> externalRewrite = http://localhost:8787/api/items
internal: https://example.com/old/page?page=2&sort=asc
  -> resolvedPathname = /new/page, resolvedQuery = {"page":"2","sort":"asc"}
```

Expected for the external case: `http://localhost:8787/api/items?page=2&sort=asc`,
as `next start` / `next dev` forward it.
