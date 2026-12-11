import { Newsreader, Outfit } from "next/font/google";
import StyledComponentsRegistry from "./registry";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Detroit Media Vault",
  description:
    "Located in Detroit's historic Russell Industrial Center, Detroit Media Vault is a book and physical media store with a continually refreshed stock of over 25,000 items. Books for $1 or less.",
  icons: { icon: "/images/profile.jpg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${newsreader.variable}`}>
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
