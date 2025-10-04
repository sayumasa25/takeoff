export default function NewsSection() {
  const newsData = [
    {
      id: 1,
      date: '2024.09.15',
      category: 'お知らせ',
      title: '東京ビッグサイト展示会への出展のお知らせ',
      summary: '10月開催の展示会にて、最新のLEDコルトン什器を展示いたします。',
    },
    {
      id: 2,
      date: '2024.08.20',
      category: '実績',
      title: '羽田空港新店舗への什器納入完了',
      summary: 'ターミナル2の新しい土産店舗に、カスタム什器を納入いたしました。',
    },
    {
      id: 3,
      date: '2024.07.10',
      category: '新商品',
      title: 'デジタルサイネージ什器の新ラインナップ発表',
      summary: 'より高解像度で省エネ性能を向上させた新モデルを発表いたします。',
    },
  ]

  return (
    <section id="news" className="py-20 bg-gray-50">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            News
          </h2>
          <p className="text-lg text-gray-600">
            最新のお知らせや実績をご紹介します
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {newsData.map((news) => (
            <article 
              key={news.id}
              className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-4">
                  <time className="text-brand-navy font-medium text-sm">
                    {news.date}
                  </time>
                  <span className="bg-brand-blue text-white px-3 py-1 rounded-full text-xs font-medium">
                    {news.category}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-brand-navy mb-2 hover:text-brand-blue transition-colors cursor-pointer">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {news.summary}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-secondary">
            すべてのニュースを見る
          </button>
        </div>
      </div>
    </section>
  )
}
