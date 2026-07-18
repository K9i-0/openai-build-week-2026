import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "yorimichi-kanto-2026.geukfyger.chatgpt.site";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const imageUrl = new URL("/og.png", origin).toString();

  return {
    metadataBase: new URL(origin),
    title: "YORIMICHI — いつもと違う通勤経路を選ぶ",
    description:
      "最短だけではない。歩く駅と乗る路線を少し変えて、毎日の通勤に新鮮さをつくる関東向けルートセレクター。",
    applicationName: "YORIMICHI",
    openGraph: {
      title: "YORIMICHI",
      description: "いつもより、少しだけ遠回りする通勤へ。",
      type: "website",
      locale: "ja_JP",
      images: [{ url: imageUrl, width: 1536, height: 1024, alt: "YORIMICHI 通勤ルートセレクター" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "YORIMICHI",
      description: "いつもより、少しだけ遠回りする通勤へ。",
      images: [imageUrl],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f4efe4",
  colorScheme: "light",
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
