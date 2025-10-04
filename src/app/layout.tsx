import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'テイクオフ有限会社 | 什器のプロフェッショナル',
  description: '私たちは35年間、空間づくりを支えてきた什器のプロフェッショナルです。展示会・ファッションショー向け什器、店舗内装設計施工、空港・駅の土産店舗什器のリースなど、幅広いサービスを提供しています。',
  keywords: '什器, リース, 展示会, ファッションショー, 店舗内装, 設計施工, テイクオフ',
  openGraph: {
    title: 'テイクオフ有限会社 | 什器のプロフェッショナル',
    description: '私たちは35年間、空間づくりを支えてきた什器のプロフェッショナルです。',
    type: 'website',
    locale: 'ja_JP',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'テイクオフ有限会社 | 什器のプロフェッショナル',
    description: '私たちは35年間、空間づくりを支えてきた什器のプロフェッショナルです。',
  },
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
