import { NextResponse, type NextRequest } from "next/server";

// Domain shift 2027-01-01: yatools.vegevista.pk is the only canonical host.
// The old vercel.app host stays attached forever but 301-redirects every
// path (query preserved) to the new domain, so the two hosts never serve
// duplicate content. Host-guarded: requests already on the new domain
// (or localhost/preview) pass through untouched — no redirect loop.
const OLD_HOSTS = new Set(["yatools-tan.vercel.app","yatools.dpdns.org","www.yatools.dpdns.org"]);
const NEW_ORIGIN = "https://yatools.vegevista.pk";

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") || "").split(":")[0].toLowerCase();
  if (OLD_HOSTS.has(host)) {
    const url = new URL(req.nextUrl.pathname + req.nextUrl.search, NEW_ORIGIN);
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  // Everything except Next static assets (old-host asset requests are
  // pointless once pages redirect; skipping them keeps the redirect fast).
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
