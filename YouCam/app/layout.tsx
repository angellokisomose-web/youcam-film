
import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "YouCam Connect - Attendance",
  description: "A multi-campus attendance and service management portal."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
