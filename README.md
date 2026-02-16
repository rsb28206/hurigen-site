# ふりがな自動変換ツール (FuriGana)

日本語テキストに自動でふりがな（ルビ）を付ける無料ツール。

## 機能

- 漢字に自動でふりがなを付与
- 括弧書き形式でコピー可能（例：漢字（かんじ））
- ひらがなのみ出力モード
- 学年別フィルター（小学1年〜中学生以上）
- ダークモード対応

## 技術スタック

- React + Vite + TypeScript
- Tailwind CSS
- kuromoji.js（形態素解析）
- Cloudflare Pages（ホスティング）

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

## デプロイ

Cloudflare Pagesにデプロイ:

1. GitHubリポジトリに接続
2. ビルドコマンド: `npm run build`
3. 出力ディレクトリ: `dist`

## ライセンス

MIT
