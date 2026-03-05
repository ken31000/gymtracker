# 💪 GYM TRACKER — PWAセットアップ手順

## iPhoneアプリとして使うまでの手順

### 1. 必要なもの
- GitHubアカウント（無料）
- Vercelアカウント（無料）

---

### 2. GitHubにアップロード

1. [github.com](https://github.com) でログイン
2. 「New repository」→ 名前: `gym-tracker` → Create
3. このフォルダの中身を全部アップロード  
   （「uploading an existing file」リンクをクリックしてドラッグ&ドロップ）

---

### 3. Vercelでデプロイ（無料）

1. [vercel.com](https://vercel.com) でGitHubログイン
2. 「Add New Project」→ さっき作ったリポジトリを選択
3. 設定はデフォルトのまま「Deploy」
4. `https://gym-tracker-xxxx.vercel.app` のようなURLが発行される

---

### 4. iPhoneのホーム画面に追加

1. iPhoneのSafariで上記URLを開く
2. 下の共有ボタン（□↑）をタップ
3. 「ホーム画面に追加」をタップ
4. 名前を「GYM」などにして「追加」

**→ これでアプリアイコンがホーム画面に現れ、全画面で起動します！**

---

## ローカルで動かす場合

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```
