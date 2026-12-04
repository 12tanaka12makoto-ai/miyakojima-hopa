# ホパ都島

都島区の暮らし・お悩み解決ナビです。Astro と Tailwind CSS で作っています。記事は `src/content/blog/` に Markdown を追加すると、トップページとカテゴリページへ載ります。

## 開発

```bash
npm install
npm run dev
```

本番用のファイルは `npm run build` で `dist/` に出力されます。

## 記事の追加

`src/content/blog/` に `.md` ファイルを作ります。ファイル名が URL になります（例: `tennyu-todoke.md` → `/blog/tennyu-todoke`）。

```md
---
title: 記事タイトル
description: 一覧に出る短い説明
pubDate: 2026-12-04
category: 行政・手続き
memo: |
  都島区メモに出る体験談です。
figures:
  - src: /images/example.svg
    alt: 画像の説明
    caption: キャプション
    kind: diagram
---

本文。見出し（##）は記事ページの目次になります。
```

`category` は次のいずれかです。

- 行政・手続き
- 医療・健康
- 住まいのトラブル
- 教育・シニア

`kind` は `comic`（4コマ）または `diagram`（図解）です。画像ファイルは `public/images/` に置きます。

本文の途中にも、同じ見た目の部品を置けます。

```html
<figure class="figure-frame">
  <img src="/images/example.svg" alt="図の説明" />
  <figcaption><span class="figure-kind">図解</span>キャプション</figcaption>
</figure>

<aside class="miyakojima-memo">
  <p class="miyakojima-memo-label">都島区メモ</p>
  <p>ここに体験談を書きます。</p>
</aside>
```
