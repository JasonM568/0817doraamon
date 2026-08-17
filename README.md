# 哆啦A夢編年史

記錄《哆啦A夢》（小叮噹）從 1969 年一則學年誌連載，到今日仍在運轉的文化現象之間，發生過的事。

## 內容

| 路由 | 內容 |
| --- | --- |
| `/` | 首頁：五個階段的敘事摘要與關鍵時刻 |
| `/timeline` | 完整年表，27 個節點，可依時期篩選 |
| `/works` | 三代電視動畫的更迭與劇場版里程碑 |
| `/characters` | 主要角色，含台灣舊譯名對照 |
| `/gadgets` | 道具，以及被現實追上的部分 |
| `/legacy` | 各地譯名演變（小叮噹 → 哆啦A夢）與文化影響 |

年表日期以日本原始的連載、首播與上映時間為準。

## 技術

- Next.js 16（App Router）＋ TypeScript
- Tailwind CSS v4
- 全站靜態預先產生（SSG），無需執行期資料庫
- 部署目標：Vercel

## 開發

```bash
npm install
npm run dev
```

## 資料層

所有內容目前是靜態資料，放在 `src/data/`：

```
src/data/timeline.ts     年表
src/data/characters.ts   角色
src/data/gadgets.ts      道具
src/data/works.ts        動畫世代與劇場版
src/data/legacy.ts       譯名與文化影響
```

頁面元件不直接讀這些檔案，一律透過 `src/lib/content.ts` 取得資料。
**日後若要接 Supabase 做後台編輯，只需要改寫 `src/lib/content.ts` 裡的函式，
讓它們改為查詢資料表，所有頁面元件都不必更動。**

## 環境變數

| 變數 | 用途 | 必填 |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | sitemap 與 robots.txt 的網站網址 | 否（預設為 Vercel 網址） |

## 版權聲明

《哆啦A夢》（ドラえもん）之著作權、商標與角色權利屬藤子·F·不二雄製作、小學館、
朝日電視台、Shin-Ei 動畫等權利人所有。本專案為個人整理之資料性網站，未經授權，
與上述權利人無隸屬關係，站內未使用任何官方圖像素材——所有插圖皆為原創的幾何構成。
