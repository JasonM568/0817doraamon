import type { Metadata } from "next";
import { Noto_Sans_TC, M_PLUS_Rounded_1c } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const notoTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-tc",
  display: "swap",
});

const rounded = M_PLUS_Rounded_1c({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-rounded",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "哆啦A夢編年史｜從 1969 年的一則連載到今天",
    template: "%s｜哆啦A夢編年史",
  },
  description:
    "記錄《哆啦A夢》從無到有的完整發展過程：1969 年的連載起點、三代電視動畫、四十餘年的劇場版、藤子·F·不二雄的離世，以及「小叮噹」如何變回「哆啦A夢」。",
  keywords: [
    "哆啦A夢",
    "小叮噹",
    "藤子F不二雄",
    "多啦A夢",
    "年表",
    "動畫史",
    "漫畫史",
  ],
  openGraph: {
    title: "哆啦A夢編年史",
    description:
      "從 1969 年的學年誌連載，到今日仍在運轉的文化現象——一份完整的發展年表。",
    type: "website",
    locale: "zh_TW",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant-TW">
      <body
        className={`${notoTC.variable} ${rounded.variable} font-sans antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-dora-blue focus:px-4 focus:py-2 focus:text-white"
        >
          跳至主要內容
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
