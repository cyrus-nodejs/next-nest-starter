import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next + Nest Starter",
  description: "Reusable full-stack monorepo starter"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
