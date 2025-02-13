import "./globals.css";

export const metadata = {
  title: "Crownbridge",
  description: "Building Bridges to Global Success",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
