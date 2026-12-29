import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CoreProvider } from "./_site/core-provider";
import { SiteFooter } from "./_site/footer";
import { SiteHeader } from "./_site/header";
import "./globals.css";

const text = Geist({ variable: "--font-text", subsets: ["latin"] });
const code = Geist_Mono({ variable: "--font-code", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Nuklo UI", template: "%s | Nuklo UI" },
  description: "React components with motion, dark mode and keyboard support. Install them with the shadcn CLI and keep the code.",
};

/** Applies the saved theme before the first paint. */
const themeScript = `try{const t=localStorage.getItem("nuklo-theme");if(t==="light"||t==="dark")document.documentElement.classList.add(t)}catch{}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${text.variable} ${code.variable} antialiased`}
    >
      <body suppressHydrationWarning className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <CoreProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </CoreProvider>
      </body>
    </html>
  );
}
