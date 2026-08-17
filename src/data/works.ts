export type AnimeGeneration = {
  id: string;
  title: string;
  period: string;
  studio: string;
  station: string;
  voice: string;
  /** 亮色，用於色塊 */
  color: string;
  /** 加深版本，白底文字用 */
  textColor: string;
  summary: string;
  highlights: string[];
};

export const animeGenerations: AnimeGeneration[] = [
  {
    id: "gen-1973",
    title: "第一代・日視版",
    period: "1973 年 4 月 — 1973 年 9 月",
    studio: "日本電視動畫",
    station: "日本電視台",
    voice: "富田耕生 → 野澤雅子",
    color: "#8B7355",
    textColor: "#6B563F",
    summary:
      "半年就結束的短命版本。畫風與後來差異極大，語氣也更粗獷。製作公司解散後母帶大多散佚，長年只能靠零星片段與劇照拼湊，被稱為「幻之哆啦A夢」。",
    highlights: [
      "全 26 回（每回兩則故事）",
      "中途更換主角聲優，極為罕見",
      "多數影像資料已佚失",
    ],
  },
  {
    id: "gen-1979",
    title: "第二代・大山羨代版",
    period: "1979 年 4 月 — 2005 年 3 月",
    studio: "Shin-Ei 動畫",
    station: "朝日電視台",
    voice: "大山羨代",
    color: "#0095D9",
    textColor: "#00618F",
    summary:
      "橫跨 26 年、超過一千七百集的國民動畫。這是把哆啦A夢送進全亞洲客廳的版本，也是台灣、香港、東南亞絕大多數觀眾記憶中的聲音與畫面。",
    highlights: [
      "主題曲《ドラえもんのうた》傳唱數十年",
      "確立每年一部劇場版的節奏",
      "台灣、香港、東南亞在地配音多以此版為本",
    ],
  },
  {
    id: "gen-2005",
    title: "第三代・水田山葵版",
    period: "2005 年 4 月 — 至今",
    studio: "Shin-Ei 動畫",
    station: "朝日電視台",
    voice: "水田山葵",
    color: "#E60012",
    textColor: "#C4000F",
    summary:
      "全體主要聲優更換、作畫與配色全面翻新的重啟版。線條更接近藤子原作，畫面規格現代化。換角初期反彈劇烈，但這次世代交替最終讓作品得以繼續活下去。",
    highlights: [
      "角色設計回歸原作漫畫線條",
      "大量重製經典短篇",
      "3DCG 劇場版於此期間誕生",
    ],
  },
];

export type Film = {
  id: string;
  year: number;
  title: string;
  jp: string;
  note: string;
  milestone?: boolean;
};

/** 選錄具有里程碑意義的劇場版，非完整片單。 */
export const films: Film[] = [
  {
    id: "1980-dinosaur",
    year: 1980,
    title: "大雄的恐龍",
    jp: "のび太の恐竜",
    note: "首部劇場版。確立「大長篇」格式：日常出發、遠方冒險、含淚道別。",
    milestone: true,
  },
  {
    id: "1981-space",
    year: 1981,
    title: "大雄的宇宙開拓史",
    jp: "のび太の宇宙開拓史",
    note: "把舞台推向外太空，證明這個世界觀可以承載真正的科幻規模。",
  },
  {
    id: "1982-daimakyo",
    year: 1982,
    title: "大雄的大魔境",
    jp: "のび太の大魔境",
    note: "叢林探險與失落文明，長篇冒險的類型光譜就此展開。",
  },
  {
    id: "1984-makai",
    year: 1984,
    title: "大雄的魔界大冒險",
    jp: "のび太の魔界大冒険",
    note: "以「如果魔法是科學」為前提重寫世界，是設定最大膽的一部。",
  },
  {
    id: "1986-tetsujin",
    year: 1986,
    title: "大雄與鐵人兵團",
    jp: "のび太と鉄人兵団",
    note: "討論戰爭、奴役與犧牲，公認是全系列主題最沉重也最完整的作品之一。",
    milestone: true,
  },
  {
    id: "1997-clockwork",
    year: 1997,
    title: "大雄的發條都市冒險記",
    jp: "のび太のねじ巻き都市冒険記",
    note: "藤子·F·不二雄畫到一半病倒的遺作，最終由工作室依其構想完成。",
    milestone: true,
  },
  {
    id: "2014-standbyme",
    year: 2014,
    title: "STAND BY ME 哆啦A夢",
    jp: "STAND BY ME ドラえもん",
    note: "首部 3DCG 劇場版，把原作中關於相遇與離別的名篇重新縫合為一部長片。",
    milestone: true,
  },
  {
    id: "2020-standbyme2",
    year: 2020,
    title: "STAND BY ME 哆啦A夢 2",
    jp: "STAND BY ME ドラえもん 2",
    note: "以大雄與奶奶的重逢為核心，在疫情下仍取得高票房。",
    milestone: true,
  },
];
