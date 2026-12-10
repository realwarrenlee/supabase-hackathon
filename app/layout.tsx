import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mindread",
  description:
    "One prompt. Four answers. Guess what the AI actually said. Join a Mindread game and put your intuition to the test.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans overflow-x-hidden">
        {children}
        <Toaster
          position="top-right"
          richColors
          closeButton
          expand
          duration={4000}
        />
      </body>
    </html>
  );
}
