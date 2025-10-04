'use client'

import { useEffect, useRef } from 'react'

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(console.error)
    }
  }, [])

  return (
    <section className="relative h-screen overflow-hidden">
      {/* 背景動画 */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/top動画.mp4" type="video/mp4" />
        お使いのブラウザは動画をサポートしていません。
      </video>

      {/* オーバーレイ */}
      <div className="absolute inset-0 bg-black/30" />

      {/* コンテンツ */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container-max section-padding">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
              私たちは35年間、<br className="hidden sm:block" />
              空間づくりを支えてきた<br className="hidden sm:block" />
              <span className="text-blue-300">什器のプロフェッショナル</span>です。
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              展示会・ファッションショーから空港・駅の店舗まで、<br className="hidden sm:block" />
              あらゆる空間に最適な什器ソリューションを提供します。
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary text-lg px-8 py-4"
              >
                実績を見る
              </button>
              <button 
                onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary bg-white/10 border-white text-white hover:bg-white hover:text-brand-navy text-lg px-8 py-4"
              >
                カタログを見る
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* スクロールインジケーター */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center text-white/70">
          <span className="text-sm mb-2">SCROLL</span>
          <div className="w-px h-12 bg-white/30 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
