export default function RecruitSection() {
  const positions = [
    {
      title: '什器設計スタッフ',
      type: '正社員',
      description: 'CADを使用した什器設計業務。お客様のニーズに合わせたオリジナル什器の設計をお任せします。',
      requirements: ['CAD操作経験', '設計業務経験優遇', '普通自動車免許'],
    },
    {
      title: '施工管理スタッフ',
      type: '正社員',
      description: '展示会場や店舗での什器設置・施工管理業務。現場での品質管理と安全管理を担当していただきます。',
      requirements: ['施工管理経験優遇', '普通自動車免許', '体力に自信のある方'],
    },
    {
      title: '営業スタッフ',
      type: '正社員',
      description: '既存顧客のフォローと新規開拓。什器のプロフェッショナルとしてお客様に最適な提案を行います。',
      requirements: ['営業経験優遇', '普通自動車免許', 'コミュニケーション能力'],
    },
  ]

  return (
    <section id="recruit" className="py-20 bg-gray-50">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            採用情報
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            私たちと一緒に、お客様の空間づくりをサポートしませんか？<br />
            やりがいのある仕事で、あなたの成長をお待ちしています。
          </p>
        </div>

        {/* 募集職種 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {positions.map((position, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-brand-navy">
                    {position.title}
                  </h3>
                  <span className="bg-brand-blue text-white px-3 py-1 rounded-full text-sm font-medium">
                    {position.type}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {position.description}
                </p>
              </div>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-brand-navy mb-2">応募要件</h4>
                <ul className="space-y-1">
                  {position.requirements.map((req, reqIndex) => (
                    <li key={reqIndex} className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
              
              <button className="btn-primary w-full text-sm">
                詳細を見る
              </button>
            </div>
          ))}
        </div>

        {/* 働く環境 */}
        <div className="bg-white rounded-2xl p-8 md:p-12 mb-12">
          <h3 className="text-2xl font-bold text-brand-navy text-center mb-8">
            働く環境・待遇
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-brand-blue/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h4 className="font-semibold text-brand-navy mb-2">充実の待遇</h4>
              <p className="text-sm text-gray-600">昇給年1回、賞与年2回、各種手当充実</p>
            </div>
            
            <div className="text-center">
              <div className="bg-brand-blue/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h4 className="font-semibold text-brand-navy mb-2">教育制度</h4>
              <p className="text-sm text-gray-600">新人研修、技術研修、資格取得支援</p>
            </div>
            
            <div className="text-center">
              <div className="bg-brand-blue/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 className="font-semibold text-brand-navy mb-2">働きやすさ</h4>
              <p className="text-sm text-gray-600">アットホームな職場、チームワーク重視</p>
            </div>
            
            <div className="text-center">
              <div className="bg-brand-blue/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="font-semibold text-brand-navy mb-2">成長機会</h4>
              <p className="text-sm text-gray-600">多様なプロジェクト、スキルアップ支援</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-600 mb-6">
            まずはお気軽にお問い合わせください。職場見学も歓迎いたします。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              エントリーする
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary"
            >
              お問い合わせ
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
