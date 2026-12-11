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
        <link rel="preload" as="image" href="/images/ceramics-entry.jpg" fetchPriority="high" />
        {/* Runs before first paint. Returning visitors (this session) never see
            the entry screen. First-time visitors get it for 2s with scrolling
            locked; then it fades and the page reveals. Timing lives here and
            in CSS so it starts at first paint, independent of hydration. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;try{if(sessionStorage.getItem('chenti-seen')){d.classList.add('entry-seen');return}}catch(e){}d.classList.add('entry-active');setTimeout(function(){d.classList.remove('entry-active');try{sessionStorage.setItem('chenti-seen','1')}catch(e){}},2000)})()",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
