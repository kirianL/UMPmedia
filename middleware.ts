import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Locale } from "@/lib/i18n/types";

const SPANISH_COUNTRIES = new Set([
  "CR",
  "ES",
  "MX",
  "CO",
  "AR",
  "CL",
  "PE",
  "EC",
  "VE",
  "GT",
  "CU",
  "BO",
  "DO",
  "HN",
  "PY",
  "SV",
  "NI",
  "PA",
  "UY",
  "PR",
  "GQ",
]);

const NON_LANDING_PREFIXES = ["/admin", "/login", "/api"];

function normalize(value: string | null | undefined): string {
  return (value ?? "").trim().toLowerCase();
}

function isLandingRoute(pathname: string): boolean {
  return !NON_LANDING_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function resolveLocale(request: NextRequest): Locale {
  // 1. Explicit visitor choice stored in a cookie.
  const cookieLocale = normalize(request.cookies.get("NEXT_LOCALE")?.value);
  if (cookieLocale === "es" || cookieLocale === "en") {
    return cookieLocale;
  }

  const acceptLanguage = normalize(request.headers.get("accept-language"));
  const country = normalize(
    request.headers.get("x-vercel-ip-country") ??
      request.headers.get("cf-ipcountry"),
  ).toUpperCase();

  // 2. Geo headers take priority over the browser language.
  if (country) {
    if (SPANISH_COUNTRIES.has(country)) {
      return "es";
    }
    return acceptLanguage.startsWith("es") ? "es" : "en";
  }

  // 3. No geo header: weigh the browser's language preferences.
  if (acceptLanguage.startsWith("en")) {
    return "en";
  }

  const enIndex = acceptLanguage.indexOf("en");
  const esIndex = acceptLanguage.indexOf("es");
  if (enIndex !== -1 && (esIndex === -1 || enIndex < esIndex)) {
    return "en";
  }

  return "es";
}

export async function middleware(request: NextRequest) {
  try {
    const locale = resolveLocale(request);

    // Expose the resolved locale to Server Components.
    if (isLandingRoute(request.nextUrl.pathname)) {
      request.headers.set("x-locale", locale);
    }

    let response = NextResponse.next({
      request: {
        headers: request.headers,
      },
    });

    // Supabase auth only matters for the admin area and the login page.
    const needsAuth =
      request.nextUrl.pathname.startsWith("/admin") ||
      request.nextUrl.pathname.startsWith("/login");
    if (!needsAuth) {
      return response;
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      console.warn("Supabase environment variables are missing in middleware.");
      return response;
    }

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Protect Admin Routes
    if (request.nextUrl.pathname.startsWith("/admin") && !user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Redirect if already logged in
    if (request.nextUrl.pathname.startsWith("/login") && user) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }

    return response;
  } catch (e) {
    console.error("Middleware error:", e);
    return NextResponse.next({
      request: {
        headers: request.headers,
      },
    });
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
