import "./globals.css";

export const metadata = {
  title: "Happy Birthday Wanda",
  description: "A special birthday for Wanda",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
