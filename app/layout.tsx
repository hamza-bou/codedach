import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeStash",
  description: "Save and organize your code snippets.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
