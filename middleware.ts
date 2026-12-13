import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  const isAuthRoute = pathname.startsWith("/api/auth");
  const isTestRoute = pathname.startsWith("/api/test-db") || pathname.startsWith("/api/test-login") || pathname.startsWith("/api/test-login-post");
  const isLoginPage = pathname === "/login";
  // La landing pública y su configuración son visibles sin sesión:
  // el agente publica `sitio.json` para que cualquiera vea el sitio.
  const isPublicPage = pathname === "/" || pathname === "/sitio.json";
  const isStaticFile =
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.endsWith(".ico");

  if (
    !token &&
    !isAuthRoute &&
    !isTestRoute &&
    !isLoginPage &&
    !isPublicPage &&
    !isStaticFile
  ) {
    if (pathname.startsWith("/api")) {
      return Response.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (token && isLoginPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
