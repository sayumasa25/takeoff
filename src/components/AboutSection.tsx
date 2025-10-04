export default function AboutSection() {
  const services = [
    {
      title: '展示会・ファッションショー向け什器',
      description: '東京ビッグサイト、パシフィコ横浜等での展示ブース設営から東京コレクションまで幅広く対応',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: '展示ブース設計施工',
      description: 'お客様のブランドイメージに合わせた効果的な展示空間の設計から施工まで一貫対応',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: '店舗内装設計施工',
      description: '関東圏から全国まで、羽田・成田・千歳空港等での豊富な施工実績',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      ),
    },
    {
      title: '空港・駅土産店舗什器リース',
      description: '羽田・成田・東京駅等の主要交通拠点での土産店舗什器の設計・リース・メンテナンス',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            会社案内
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            テイクオフ有限会社は、35年間にわたり什器のプロフェッショナルとして、<br />
            お客様の空間づくりをサポートしてまいりました。
          </p>
        </div>

        {/* サービス一覧 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index}
              className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
            >
              <div className="flex-shrink-0 text-brand-blue">
                {service.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-brand-navy mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 会社情報 */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-brand-navy mb-6">
                テイクオフ有限会社について
              </h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  <strong>設立：</strong>1989年
                </p>
                <p>
                  <strong>事業内容：</strong>什器リース・設計・施工、展示ブース設営、店舗内装工事
                </p>
                <p>
                  <strong>主要取引先：</strong>空港・駅・百貨店・展示会場・アパレルブランド
                </p>
                <p>
                  <strong>対応エリア：</strong>関東圏を中心に全国対応
                </p>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="inline-block bg-white rounded-xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-brand-navy mb-2">35年</div>
                <div className="text-gray-600">の実績と信頼</div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary">
            詳しい会社情報を見る
          </button>
        </div>
      </div>
    </section>
  )
}
