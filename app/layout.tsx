import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YORIMICHI — いつもと違う通勤経路を選ぶ",
  description:
    "最短だけではない。歩く駅と乗る路線を少し変えて、毎日の通勤に新鮮さをつくる関東向けルートセレクター。",
  applicationName: "YORIMICHI",
  openGraph: {
    title: "YORIMICHI",
    description: "いつもより、少しだけ遠回りする通勤へ。",
    type: "website",
    locale: "ja_JP",
  },
};

export const viewport: Viewport = {
  themeColor: "#07100f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
