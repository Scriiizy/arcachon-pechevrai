import "./globals.css";

export const metadata = {
  title: "Peche Arcachon - Surf Casting",
  description: "Conditions en direct pour tes spots surf casting Arcachon",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
