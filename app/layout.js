import { Playfair_Display, Caveat, Newsreader } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// Best guess for "Newsy" — a tabloid/newspaper-headline serif. Swap this
// import if a different font was meant.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["700", "800"],
  style: ["italic", "normal"],
});

export const metadata = {
  title: "Rakhi Renewal Portal",
  description: "Renew your protection contract this Rakshabandhan.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${caveat.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream font-body text-ink">
        {children}
      </body>
    </html>
  );
}
