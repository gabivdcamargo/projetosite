import { Header } from "@/componentes/header";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      className={`antialised`}>
        <Header />

        {children}
      </body>
    </html>
  );
}
