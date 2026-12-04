import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import { ThemeProvider } from "next-themes";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Agent OS",
  description: "One private home for the AIs you use.",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} nonce={nonce}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
