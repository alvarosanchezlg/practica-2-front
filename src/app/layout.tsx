import "./globals.css";

export const metadata = {
  title: "World Explorer",
  description: "Práctica 2 - Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}