import "./globals.css";
import Nav from "../components/Nav";

export const metadata = {
  title: "WC2026 Predictor",
  description: "Live FIFA World Cup 2026 predictions, powered by a Random Forest model trained on 47,000+ historical matches.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
