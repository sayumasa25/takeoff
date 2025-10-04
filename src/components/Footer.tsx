'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleMenuClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <footer className="bg-brand-navy text-white">
        <div className="container-max section-padding">
          {/* メインフッターコンテンツ */}
          <div className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* 会社情報 */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <Image
                    src="/logo.svg"
                    alt="テイクオフ有限会社"
                    width={150}
                    height={60}
                    className="w-32 h-auto brightness-0 invert"
                  />
                </div>
                <div className="space-y-2 text-gray-300">
                  <p className="font-medium text-white">テイクオフ有限会社</p>
                  <p>〒000-0000</p>
                  <p>東京都○○区○○ 0-0-0</p>
                  <p>○○ビル 0F</p>
                  <p>TEL: 03-0000-0000</p>
                  <p>FAX: 03-0000-0001</p>
                </div>
                <div className="mt-6">
                  <p className="text-sm text-gray-400">
                    私たちは35年間、空間づくりを支えてきた什器のプロフェッショナルです。
                  </p>
                </div>
              </div>

              {/* サイトマップ */}
              <div>
                <h3 className="text-lg font-bold mb-4">サイトマップ</h3>
                <ul className="space-y-2">
                  <li>
                    <button 
                      onClick={() => handleMenuClick('#news')}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      News
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleMenuClick('#works')}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      実績のご紹介
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleMenuClick('#catalog')}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      リース什器カタログ
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleMenuClick('#about')}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      会社案内
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleMenuClick('#recruit')}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      採用情報
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleMenuClick('#contact')}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      お問合せ
                    </button>
                  </li>
                </ul>
              </div>

              {/* サービス */}
              <div>
                <h3 className="text-lg font-bold mb-4">サービス</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>展示会・ファッションショー向け什器</li>
                  <li>展示ブース設計施工</li>
                  <li>店舗内装設計施工</li>
                  <li>空港・駅土産店舗什器リース</li>
                  <li>LEDコルトン・デジタルサイネージ</li>
                  <li>折り畳み平台什器</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ボトムバー */}
          <div className="border-t border-gray-600 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-gray-400">
                © 2024 テイクオフ有限会社 All rights reserved.
              </div>
              <div className="flex items-center space-x-6">
                <button className="text-sm text-gray-400 hover:text-white transition-colors">
                  プライバシーポリシー
                </button>
                <button className="text-sm text-gray-400 hover:text-white transition-colors">
                  利用規約
                </button>
                <a 
                  href="https://instagram.com/takeoff.co.ltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.611-3.197-1.559l1.559-1.297c.449.611 1.237 1.019 2.099 1.019c1.297 0 2.347-1.05 2.347-2.347s-1.05-2.347-2.347-2.347c-.862 0-1.65.408-2.099 1.019L5.252 10.18c.749-.948 1.9-1.559 3.197-1.559c2.246 0 4.065 1.819 4.065 4.065S10.695 16.751 8.449 16.751z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ページトップボタン */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-brand-blue hover:bg-brand-navy text-white p-3 rounded-full shadow-lg transition-all duration-300 z-30"
          aria-label="ページトップへ戻る"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </>
  )
}
