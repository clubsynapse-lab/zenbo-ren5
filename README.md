# 全ぼ連 LP サイト

40代・50代のおひとり様向け実践型コミュニティサロン「全ぼ連」のランディングページです。

---

## 起動方法

```bash
cd zenbo-ren
npm install      # 初回のみ
npm run dev      # 開発サーバー起動
```

ブラウザで http://localhost:3000 を開いてください。

---

## テキスト・内容を編集したい場合

**`constants/index.ts`** が編集の起点です。  
ここにすべての文言が集約されています。コンポーネントを触らずに内容を変更できます。

| 変数名 | 内容 |
|--------|------|
| `HERO` | ファーストビューのコピー・CTAボタン |
| `PROBLEMS` | 悩み・課題の一覧 |
| `SERVICES` | サービス概要3項目 |
| `FEATURES` | 特徴・強み5項目 |
| `FLOW_STEPS` | 利用の流れ（ステップ） |
| `FAQS` | よくある質問 |
| `CTA_SECTION` | 最終CTAセクション |

---

## ファイル構成

```
app/
  page.tsx            ← ページ本体（各コンポーネントを並べるだけ）
  layout.tsx          ← タイトル・OGP等のメタデータ
  globals.css         ← フォント・基本スタイル
components/lp/
  Hero.tsx            ← ファーストビュー
  Problem.tsx         ← 悩み・課題の提示
  ServiceOverview.tsx ← サービス概要
  Features.tsx        ← 特徴・強み
  Flow.tsx            ← 利用の流れ
  FAQ.tsx             ← よくある質問（アコーディオン）
  CTA.tsx             ← 最終CTA
  Footer.tsx          ← フッター
constants/
  index.ts            ← ★ テキスト編集はここ
public/               ← 画像ファイルを置く場所
```

---

## 画像を追加したい場合

1. `public/` フォルダに画像ファイルを置く（例: `public/hero.jpg`）
2. コンポーネント内で `<Image src="/hero.jpg" ... />` と書く

---

## 次にやること（優先順）

### すぐできる
- [ ] `constants/index.ts` のURLを実際のURLに更新（LINE登録・入会ページなど）
- [ ] ヒーロー画像・メンバー写真を `public/` に追加してコンポーネントに組み込む
- [ ] `app/layout.tsx` の OGP画像（`openGraph.images`）を追加

### 機能追加
- [ ] お問い合わせフォームの実装（`app/contact/page.tsx` を追加）
- [ ] LINE登録ボタンの実装（LINE公式アカウントのURLを設定）
- [ ] Google Analyticsの組み込み（`app/layout.tsx` にスクリプト追加）
- [ ] 成功事例・メンバーの声セクションの追加（`components/lp/Testimonials.tsx`）

### 公開・デプロイ
- [ ] Vercel にデプロイ（`vercel deploy` または GitHub連携）
- [ ] 独自ドメインの設定

---

## 技術スタック

- [Next.js 16](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS v4
