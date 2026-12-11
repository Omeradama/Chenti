import type { Metadata } from "next";
import { Frank_Ruhl_Libre, Assistant, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const serif = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Assistant({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chenti Ceramics · כלי קרמיקה בעבודת יד",
  description:
    "סטודיו Chenti — סדנאות קרמיקה וכלים בעבודת יד. אובניים, בנייה ביד, קורסים ואירועים.",
  openGraph: {
    title: "Chenti Ceramics",
    description: "סטודיו קרמיקה — סדנאות וכלים בעבודת יד.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${display.variable}`}>
      <head>
        {/* Runs before first paint: returning visitors never see the entry
            screen (the React component renders it, this hides it instantly). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('chenti-seen'))document.documentElement.classList.add('entry-seen')}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
