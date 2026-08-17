import Link from "next/link";
import { BellMark } from "./BellMark";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-paper-dim">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <BellMark className="h-6 w-6" />
              <span className="font-display text-base font-extrabold">
                哆啦A夢編年史
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-ink-soft">
              一個非官方的資料整理專案，記錄《哆啦A夢》從 1969
              年一則學年誌連載，到今日仍在運轉的文化現象之間，發生過的事。
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {[
              { href: "/timeline", label: "年表" },
              { href: "/works", label: "動畫與電影" },
              { href: "/characters", label: "角色" },
              { href: "/gadgets", label: "道具" },
              { href: "/legacy", label: "譯名與影響" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-ink-soft transition-colors hover:text-dora-blue-deep"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-xs leading-6 text-ink-soft">
          <p>
            《哆啦A夢》（ドラえもん）之著作權、商標與角色權利屬藤子·F·不二雄製作、小學館、朝日電視台、Shin-Ei
            動畫等權利人所有。本站為個人整理之資料性網站，未經授權，與上述權利人無隸屬關係，站內未使用任何官方圖像素材。
          </p>
          <p className="mt-3">
            年表日期以日本原始連載、首播與上映時間為準；若有錯漏，歡迎指正。
          </p>
        </div>
      </div>
    </footer>
  );
}
