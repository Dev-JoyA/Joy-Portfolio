import localFont from "next/font/local";
import { profile } from "@/content";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  display: "swap",
});

const title = `${profile.name}, ${profile.role}`;

export const metadata = {
  title,
  description: profile.description,
  openGraph: {
    title,
    description: profile.description,
    type: "website",
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image", title, description: profile.description },
};

export const viewport = { themeColor: "#111827" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="bg-paper font-sans text-[1.0625rem] leading-relaxed text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
