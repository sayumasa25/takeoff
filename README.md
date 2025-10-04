# テイクオフ有限会社 公式ウェブサイト

## プロジェクト概要

既存サイト（http://takeoff-dp.co.jp/）をベースにしたトップページのリニューアルプロジェクトです。

### 目的
- ビジュアル強化
- 更新性向上
- スマホ最適化
- 高速化

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **画像最適化**: Next.js Image Optimization
- **フォント**: システムUI + Noto Sans JP

## 主な機能

### ✨ ロゴ分割アニメーション
- ページ読み込み時にロゴが分割されたブロックから組み立てられるアニメーション
- 1.2秒でロゴ組み立て完了、0.5秒でフェードアウト

### 🎬 ヒーロー動画セクション
- `top動画.mp4` の自動再生（ミュート・ループ・playsInline対応）
- レスポンシブ対応のオーバーレイテキスト
- スムーズなスクロールインジケーター

### 📱 レスポンシブヘッダー
- スクロール時の背景色変化
- アクティブセクションのハイライト
- モバイル対応ハンバーガーメニュー

### 🏢 コンテンツセクション
- **News**: 最新情報の表示
- **実績紹介**: グリッドレイアウト + モーダル詳細表示
- **リース什器カタログ**: 商品カタログ + 特徴紹介
- **会社案内**: サービス概要 + 会社情報
- **採用情報**: 募集職種 + 働く環境
- **お問合せ**: フォーム + 会社情報

## セットアップ

### 1. 依存関係のインストール
```bash
npm install
```

### 2. 開発サーバーの起動
```bash
npm run dev
```

### 3. ブラウザでアクセス
```
http://localhost:3000
```

## ビルド・デプロイ

### 本番ビルド
```bash
npm run build
```

### 本番サーバー起動
```bash
npm start
```

## ファイル構成

```
src/
├── app/
│   ├── globals.css          # グローバルスタイル
│   ├── layout.tsx           # ルートレイアウト
│   └── page.tsx             # メインページ
└── components/
    ├── Header.tsx           # ヘッダー（ナビゲーション）
    ├── LogoAssembleAnimation.tsx  # ロゴアニメーション
    ├── HeroSection.tsx      # ヒーロー動画セクション
    ├── NewsSection.tsx      # ニュースセクション
    ├── WorksSection.tsx     # 実績紹介セクション
    ├── CatalogSection.tsx   # カタログセクション
    ├── AboutSection.tsx     # 会社案内セクション
    ├── RecruitSection.tsx   # 採用情報セクション
    ├── ContactSection.tsx   # お問合せセクション
    └── Footer.tsx           # フッター

public/
├── logo.svg                 # 会社ロゴ
├── top動画.mp4             # ヒーロー動画
├── 実績1.jpg               # 実績画像1
├── 実績2.jpg               # 実績画像2
├── 実績3.jpg               # 実績画像3
├── カタログ1.jpg           # カタログ画像1
├── カタログ2.jpg           # カタログ画像2
└── カタログ3.jpg           # カタログ画像3
```

## パフォーマンス最適化

- **画像最適化**: Next.js Image コンポーネント使用
- **遅延読み込み**: loading="lazy" 属性
- **CLS対策**: width/height 指定
- **LCP最適化**: 重要画像の priority 指定
- **フォント最適化**: システムフォント優先

## アクセシビリティ対応

- **キーボードナビゲーション**: Tab操作対応
- **スクリーンリーダー**: ARIA属性設定
- **コントラスト比**: WCAG準拠
- **フォーカスリング**: 視覚的フィードバック

## SEO対応

- **メタタグ**: title, description, keywords設定
- **OGP**: Open Graph Protocol対応
- **Twitter Cards**: 対応
- **構造化データ**: 今後実装予定

## ブラウザ対応

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)
- iOS Safari (iOS 12+)
- Chrome Mobile (Android 8+)

## 今後の拡張予定

- [ ] 各セクションの詳細ページ作成
- [ ] CMS連携（ニュース管理）
- [ ] お問い合わせフォームのバックエンド実装
- [ ] 多言語対応
- [ ] PWA化

## ライセンス

© 2024 テイクオフ有限会社 All rights reserved.
