import "@/assets/styles/globals.css";

import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";
import { Toaster } from "@/components/ui/toaster";
import { QueryProvider } from "@/components/providers/query-provider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const cairo = Cairo({ subsets: ["arabic"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: `${APP_DESCRIPTION}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.className} antialiased bg-gray-50`}>
        <QueryProvider>
          {children}
          {/* <ReactQueryDevtools initialIsOpen={false} /> */}
          <Toaster />
        </QueryProvider>
      </body>
    </html>
  );
}
