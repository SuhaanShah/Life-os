import "./globals.css";

export const metadata = {
  title: "Life OS",
  description: "Your personal operating system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}