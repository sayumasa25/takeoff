'use client'

import Image from 'next/image'
import { useState } from 'react'

const catalogData = [
  {
    id: 1,
    title: 'LEDコルトン什器',
    description: 'LED照明を内蔵したコルトン什器。明るく美しい商品展示を実現し、店舗の魅力を最大限に引き出します。省エネ設計で長時間の使用にも対応。',
    image: '/カタログ1.jpg',
    features: ['LED照明内蔵', '省エネ設計', '交換容易', '多サイズ対応'],
    category: 'LED什器',
  },
  {
    id: 2,
    title: 'デジタルサイネージ什器',
    description: '最新のデジタル技術を活用したサイネージ什器。動画や画像での商品紹介が可能で、顧客の注目を集める効果的な販促ツールです。',
    image: '/カタログ2.jpg',
    features: ['高解像度ディスプレイ', 'リモート更新対応', '防塵・防水', 'タッチパネル対応'],
    category: 'デジタル什器',
  },
  {
    id: 3,
    title: '折り畳み平台什器',
    description: '現場での組み立て・収納が簡単な折り畳み式平台。イベントや展示会での迅速な設営・撤去を可能にし、運搬コストも削減できます。',
    image: '/カタログ3.jpg',
    features: ['折り畳み式', '軽量設計', '組み立て簡単', '収納効率良好'],
    category: '折り畳み什器',
  },
]

export default function CatalogSection() {
  const [selectedCatalog, setSelectedCatalog] = useState<number | null>(null)

  return (
    <section id="catalog" className="py-20 bg-white">
      <div className="container-max section-padding">
        {/* セクションヘッダー */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            リース什器カタログ
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            豊富な什器ラインナップから、お客様のニーズに最適なソリューションをご提案いたします。
          </p>
        </div>

        {/* カタロググリッド */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {catalogData.map((catalog) => (
            <div
              key={catalog.id}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedCatalog(catalog.id)}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={catalog.image}
                  alt={catalog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-brand-blue text-white px-3 py-1 rounded-full text-sm font-medium">
                    {catalog.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-blue transition-colors">
                  {catalog.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {catalog.description}
                </p>
                
                {/* 特徴タグ */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {catalog.features.slice(0, 2).map((feature, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                    >
                      {feature}
                    </span>
                  ))}
                  {catalog.features.length > 2 && (
                    <span className="text-gray-500 text-xs">
                      +{catalog.features.length - 2}個の特徴
                    </span>
                  )}
                </div>
                
                <button className="text-brand-blue font-medium text-sm hover:text-brand-navy transition-colors">
                  詳細を見る →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 詳細モーダル */}
        {selectedCatalog && (
          <div 
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCatalog(null)}
          >
            <div 
              className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const catalog = catalogData.find(c => c.id === selectedCatalog)
                if (!catalog) return null
                
                return (
                  <>
                    <div className="relative h-64 md:h-80">
                      <Image
                        src={catalog.image}
                        alt={catalog.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <button
                        onClick={() => setSelectedCatalog(null)}
                        className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 transition-colors"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <div className="p-6">
                      <div className="mb-4">
                        <span className="bg-brand-blue text-white px-3 py-1 rounded-full text-sm font-medium">
                          {catalog.category}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-brand-navy mb-4">
                        {catalog.title}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {catalog.description}
                      </p>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-brand-navy mb-3">主な特徴</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {catalog.features.map((feature, index) => (
                            <div key={index} className="flex items-center">
                              <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex gap-4">
                        <button className="btn-primary flex-1">
                          お見積もり依頼
                        </button>
                        <button className="btn-secondary flex-1">
                          カタログダウンロード
                        </button>
                      </div>
                    </div>
                  </>
                )
              })()}
            </div>
          </div>
        )}

        {/* CTA セクション */}
        <div className="bg-gradient-to-r from-brand-navy to-brand-blue rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            カスタム什器のご相談も承ります
          </h3>
          <p className="text-lg mb-6 opacity-90">
            お客様の具体的なニーズに合わせて、オーダーメイドの什器設計・製作も可能です。<br />
            まずはお気軽にご相談ください。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-brand-navy hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              お問い合わせ
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-brand-navy font-medium py-3 px-8 rounded-lg transition-colors duration-200">
              総合カタログダウンロード
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
