import { ServiceWorkerRegistration } from "@/components/service-worker-registration";
// src\app\layout.tsx

import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import ClientLayout from "./client-layout";

import { fontVars } from "@/configs/fontsConfig";
import { metadata } from "@/configs/metadataConfig";
import { viewport } from "@/configs/viewportConfig";

export { metadata, viewport };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-Hant-TW"
      className="scroll-smooth"
      // className="scroll-smooth scroll-pt-12"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className={`${fontVars}`}>
        <ServiceWorkerRegistration />
        <NextTopLoader color="#155896" height={4} />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
