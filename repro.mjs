import routing from "@next/routing"

const { resolveRoutes } = routing

// The same afterFiles entry `next build` hands an adapter for:
//   rewrites: [{ source: "/api/:path*", destination: "http://localhost:8787/api/:path*" }]
const external = {
   source: "/api/:path*",
   sourceRegex: "^\\/api(?:\\/((?:[^\\/]+?)(?:\\/(?:[^\\/]+?))*))?(?:\\/)?$",
   destination: "http://localhost:8787/api/$1",
}

// An internal rewrite, for comparison
const internal = {
   source: "/old/:path*",
   sourceRegex: "^\\/old(?:\\/((?:[^\\/]+?)(?:\\/(?:[^\\/]+?))*))?(?:\\/)?$",
   destination: "/new/$1",
}

const cases = [
   ["external", external, "https://example.com/api/items?page=2&sort=asc"],
   ["internal", internal, "https://example.com/old/page?page=2&sort=asc"],
]

for (const [label, route, url] of cases) {
   const result = await resolveRoutes({
      url: new URL(url),
      basePath: "",
      requestBody: null,
      headers: new Headers(),
      pathnames: ["/new/page"],
      routes: {
         beforeMiddleware: [],
         beforeFiles: [],
         afterFiles: [route],
         dynamicRoutes: [],
         onMatch: [],
         fallback: [],
      },
      invokeMiddleware: async () => ({}),
   })

   console.log(
      `${label}: ${url}\n  ->`,
      result.externalRewrite
         ? `externalRewrite = ${result.externalRewrite}`
         : `resolvedPathname = ${result.resolvedPathname}, resolvedQuery = ${JSON.stringify(result.resolvedQuery)}`,
   )
}
