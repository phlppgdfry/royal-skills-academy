import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/components/progress-provider";
import { Shell } from "@/components/shell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Royal Skills Academy — jouw ondernemerspraktijk",
    template: "%s | Royal Skills Academy",
  },
  description:
    "Leer ondernemen door te lezen, op te halen, te oefenen en toe te passen. Je persoonlijke Nederlandstalige leerwerkplek.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl-BE">
      <body>
        <ProgressProvider>
          <Shell>{children}</Shell>
        </ProgressProvider>
      </body>
    </html>
  );
}
