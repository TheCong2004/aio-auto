import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import "flag-icons/css/flag-icons.min.css";
import { ClientProviders } from "@/components/sellerwix/donutbrowser/components/client-providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function DonutBrowserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-hidden bg-background`}
    >
        <ClientProviders>{children}</ClientProviders>
    </div>
  );
}
