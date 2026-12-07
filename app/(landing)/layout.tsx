import { cookies, headers } from "next/headers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { LanguageProvider } from "@/components/providers/language-provider";
import { isValidLocale, type Locale } from "@/lib/i18n";

export default async function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const headerStore = await headers();

  const cookieLocale = cookieStore.get("NEXT_LOCALE")?.value ?? "";
  const headerLocale = headerStore.get("x-locale") ?? "";

  const locale: Locale = isValidLocale(cookieLocale)
    ? cookieLocale
    : isValidLocale(headerLocale)
      ? headerLocale
      : "es";

  return (
    <LanguageProvider initialLocale={locale}>
      <SmoothScrollProvider>
        <div className="flex min-h-screen flex-col bg-[#f6f6f3] text-neutral-900 selection:bg-neutral-950 selection:text-white">
          <Header />
          <main className="flex-1 w-full flex flex-col">{children}</main>
          <Footer />
        </div>
      </SmoothScrollProvider>
    </LanguageProvider>
  );
}
