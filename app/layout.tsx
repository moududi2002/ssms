import type { Metadata } from "next";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/hind-siliguri/700.css";
import "@fontsource/noto-serif-bengali/600.css";
import "@fontsource/noto-serif-bengali/700.css";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import { ToastProvider } from "@/components/ui";

export const metadata: Metadata = {
  title: {
    default: "Social Solvency Human Society | সামাজিক স্বচ্ছলতামূলক মানবিক সোসাইটি",
    template: "%s | Social Solvency Human Society",
  },
  description: "১০০% সুদমুক্ত কর্জে হাসানাহ, সাপ্তাহিক সঞ্চয় ও মানবিক সেবামূলক সংগঠন — socialsolvency.org",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn">
      <body className="min-h-screen antialiased">
        <LangProvider>
          <ToastProvider>{children}</ToastProvider>
        </LangProvider>
      </body>
    </html>
  );
}
