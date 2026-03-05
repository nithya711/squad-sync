import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { ConvexClientProvider } from "@/components/convex-client-provider";
import { JotaiProvider } from "@/components/jotai-provider";
import { ConvexAuthNextjsServerProvider } from "@convex-dev/auth/nextjs/server";

import "./globals.css";

import { Modals } from "@/components/modals";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SquadSync",
  description: "A feature-rich team collaboration app with instant messaging, threaded conversations and file sharing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ConvexAuthNextjsServerProvider>
      <html lang="en">
       <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
       >
        <ConvexClientProvider>
          <JotaiProvider>
            <Toaster/>
            <Modals/>
            <NuqsAdapter>
              {children}
            </NuqsAdapter>
          </JotaiProvider>          
        </ConvexClientProvider>        
       </body>
      </html>      
    </ConvexAuthNextjsServerProvider>
  );
}