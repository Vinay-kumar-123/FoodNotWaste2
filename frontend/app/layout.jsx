import "./globals.css";

export const metadata = {
  title: "Food Not Waste",
  description: "Reduce food waste, transform communities",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
