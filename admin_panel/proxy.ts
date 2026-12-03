// proxy.ts (Next 16: former middleware.ts)
import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";
import { NextResponse } from "next/server";
import { isPublicApiRequest, normalizeApiPath } from "@/lib/public-api";

// Ініціалізуємо auth спеціально для Proxy
const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { nextUrl, method, headers } = req;
  const isLoggedIn = !!req.auth;

  // 1. --- CORS ---
  if (normalizeApiPath(nextUrl.pathname).startsWith('/api/')) {
    const origin = headers.get('origin');
    const allowedOrigins = [
      'https://european-lyceum.pp.ua',
      'https://site.european-lyceum.pp.ua',
      'https://www.european-lyceum.pp.ua',
      ...(process.env.NODE_ENV === 'development' ? ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3003'] : [])
    ];

    const response = NextResponse.next();

    if (origin && allowedOrigins.includes(origin)) {
      response.headers.set('Access-Control-Allow-Origin', origin);
      response.headers.set('Access-Control-Allow-Credentials', 'true');
    } else if (!origin) {
      response.headers.set('Access-Control-Allow-Origin', '*');
    }

    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Copy only CORS headers: response.headers also carries x-middleware-next, which would let the request through
    const corsHeaders = new Headers();
    response.headers.forEach((v, k) => { if (k.startsWith('access-control-')) corsHeaders.set(k, v); });

    if (method === 'OPTIONS') {
      return new NextResponse(null, { status: 200, headers: corsHeaders });
    }
    // Writes and private models (e.g. adminUser) require a logged-in admin
    if (!isLoggedIn && !isPublicApiRequest(method, nextUrl.pathname)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: corsHeaders });
    }
    return response;
  }

  // 2. --- ЛОГІКА ЗАХИСТУ СТОРІНОК ---
  const isLoginPage = nextUrl.pathname.includes("/login");

  if (!isLoggedIn && !isLoginPage) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  if (isLoggedIn && isLoginPage) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico|public).*)"],
};