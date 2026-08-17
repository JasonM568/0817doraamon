export type NameRegion = {
  id: string;
  region: string;
  oldName: string;
  newName: string;
  changedAt: string;
  detail: string;
};

export const nameRegions: NameRegion[] = [
  {
    id: "tw",
    region: "台灣",
    oldName: "小叮噹",
    newName: "哆啦A夢",
    changedAt: "1997 年起",
    detail:
      "早年在無授權時期，角色被全面在地化：葉大雄、宜靜、技安、阿福，連背景都改成台灣街景。1997 年青文出版社取得正式授權後，依藤子遺願改用音譯，人名也逐步回歸原作。對六、七年級生而言，「小叮噹」三個字至今仍比正式譯名更有溫度。",
  },
  {
    id: "hk",
    region: "香港",
    oldName: "叮噹",
    newName: "多啦A夢",
    changedAt: "1990 年代末",
    detail:
      "「叮噹」之名源自胸前的鈴鐺，曾是粵語圈最通行的譯名。正名時同樣採音譯，但用字與台灣略異，寫作「多啦A夢」。",
  },
  {
    id: "cn",
    region: "中國大陸",
    oldName: "機器貓／阿蒙",
    newName: "哆啦A夢",
    changedAt: "1990 年代末起",
    detail:
      "早期版本稱「機器貓」，主角譯為「康夫」，胖虎叫「大熊」。正名後與台灣採同一組用字。",
  },
  {
    id: "vn",
    region: "越南",
    oldName: "Đô-rê-mon",
    newName: "Doraemon",
    changedAt: "1990 年代起",
    detail:
      "越南是這部作品海外普及率最高的市場之一，早期盜版時期的發行量極為驚人，後由金童出版社取得正式授權。",
  },
];

export type Legacy = {
  id: string;
  title: string;
  body: string;
};

export const legacies: Legacy[] = [
  {
    id: "why-nobita",
    title: "為什麼主角必須是最沒用的那個人",
    body: "如果大雄夠優秀，這部作品就會變成一則勵志故事。但藤子選擇讓他一直不及格、一直被欺負、一直依賴道具——然後在每一集結尾告訴讀者：即使如此，你依然值得被幫助。這個選擇讓作品能同時對孩子與大人說話。",
  },
  {
    id: "gadget-fails",
    title: "道具幾乎總是帶來災難",
    body: "留意一個模式：大雄拿到道具，濫用，然後自食惡果。表面是喜劇節奏，實際是一套關於技術倫理的反覆教學——工具本身沒有善惡，出問題的永遠是使用的人。這在 1970 年代寫給小學生看，相當超前。",
  },
  {
    id: "author-death",
    title: "一部沒有作者的作品，如何繼續活著",
    body: "藤子·F·不二雄 1996 年逝世後，作品由製作公司與後繼團隊延續至今。它必須不斷更新畫風、聲優與製作規格，才能被新一代接受；又必須保留某種不能動的核心，否則就不再是它自己。它成為一個罕見的長期案例：文化資產如何在原創者缺席後被守護。",
  },
  {
    id: "future-arrived",
    title: "被追上的未來",
    body: "即時翻譯、視訊通話、隨身資訊終端、無人機——1970 年代的奇想，如今有一部分成了日常。真正還沒實現的，反而是最簡單的那些：一扇能立刻見到想見的人的門，和一台能回去一趟的時光機。這或許正說明了它們為什麼始終最受喜愛。",
  },
];
