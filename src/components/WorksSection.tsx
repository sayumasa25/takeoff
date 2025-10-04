'use client'

import Image from 'next/image'
import { useState } from 'react'

const worksData = [
  {
    id: 1,
    title: '空港・駅・百貨店での什器展開',
    description: '空港、駅、サービスエリアそして百貨店等 様々な場所でお客様のニーズに答えて商品に合った什器を展開します',
    image: '/実績1.jpg',
    category: '店舗什器',
    location: '羽田空港・成田空港・東京駅等',
  },
  {
    id: 2,
    title: 'イベントブース・ファッションショー',
    description: '東京ビッグサイト、パシフィコ横浜、東京駅、羽田空港等での、イベントブース設営 ファッションショーは東京コレクションをはじめ様々なアパレルブランドに関わって来ました',
    image: '/実績2.jpg',
    category: 'イベント什器',
    location: '東京ビッグサイト・パシフィコ横浜等',
  },
  {
    id: 3,
    title: '内装工事・施工実績',
    description: '内装工事は関東圏以外にも大阪、仙台、長崎など また、羽田空港、成田空港、千歳空港などにも実績があります。',
    image: '/実績3.jpg',
    category: '内装工事',
    location: '全国主要都市・空港',
  },
]

export default function WorksSection() {
  const [selectedWork, setSelectedWork] = useState<number | null>(null)

  return (
    <section id="works" className="py-20 bg-gray-50">
      <div className="container-max section-padding">
        {/* セクションヘッダー */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            実績のご紹介
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            35年間で培った豊富な経験と実績。様々な業界・場所での什器ソリューションをご紹介します。
          </p>
        </div>

        {/* 実績グリッド */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {worksData.map((work) => (
            <div
              key={work.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => setSelectedWork(work.id)}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-navy text-white px-3 py-1 rounded-full text-sm font-medium">
                    {work.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-brand-navy mb-2">
                  {work.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {work.description}
                </p>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {work.location}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 詳細モーダル */}
        {selectedWork && (
          <div 
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedWork(null)}
          >
            <div 
              className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const work = worksData.find(w => w.id === selectedWork)
                if (!work) return null
                
                return (
                  <>
                    <div className="relative h-64 md:h-80">
                      <Image
                        src={work.image}
                        alt={work.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <button
                        onClick={() => setSelectedWork(null)}
                        className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 transition-colors"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <div className="p-6">
                      <div className="mb-4">
                        <span className="bg-brand-navy text-white px-3 py-1 rounded-full text-sm font-medium">
                          {work.category}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-brand-navy mb-4">
                        {work.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {work.description}
                      </p>
                      <div className="flex items-center text-gray-500 mb-6">
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        {work.location}
                      </div>
                      <button 
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="btn-primary w-full"
                      >
                        お問い合わせ
                      </button>
                    </div>
                  </>
                )
              })()}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            その他の実績についてもお気軽にお問い合わせください
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            すべての実績を見る
          </button>
        </div>
      </div>
    </section>
  )
}
