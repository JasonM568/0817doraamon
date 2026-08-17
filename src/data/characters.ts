export type Character = {
  id: string;
  name: string;
  jp: string;
  legacyName?: string;
  role: string;
  /** 強調用的亮色（色塊、標記） */
  color: string;
  /** 白底上可讀的深色版本（文字用） */
  textColor: string;
  summary: string;
  facts: { label: string; value: string }[];
};

export const characters: Character[] = [
  {
    id: "doraemon",
    name: "哆啦A夢",
    jp: "ドラえもん",
    legacyName: "小叮噹",
    role: "來自 22 世紀的貓型機器人",
    color: "#0095D9",
    textColor: "#00618F",
    summary:
      "量產型育兒機器人，因故障與意外而成為次級品，被大雄的玄孫世修送回 20 世紀照顧祖先。原本是黃色、有耳朵，在一次午睡中被機器老鼠咬掉雙耳，傷心痛哭後鍍層剝落，才變成今天的藍色——牠怕老鼠的理由，也在這裡。牠不是萬能的，牠會慌張、會賭氣、會被銅鑼燒收買，這正是牠可親的原因。",
    facts: [
      { label: "生日", value: "2112 年 9 月 3 日" },
      { label: "身高／體重", value: "129.3 公分／129.3 公斤" },
      { label: "最愛", value: "銅鑼燒" },
      { label: "最怕", value: "老鼠" },
      { label: "名字由來", value: "野貓（どら猫）＋ 衛門（えもん）" },
    ],
  },
  {
    id: "nobita",
    name: "野比大雄",
    jp: "野比のび太",
    legacyName: "葉大雄",
    role: "故事的主角，也是這部作品的核心命題",
    color: "#F5C518",
    textColor: "#8A6D00",
    summary:
      "考試零分、運動白癡、睡覺與翻花繩是唯二專長。他之所以重要，不是因為他有多平凡，而是因為他懦弱卻善良——見到有人受苦就無法坐視，哪怕自己毫無勝算。整部作品的道德重心，其實一直放在他身上。",
    facts: [
      { label: "生日", value: "8 月 7 日" },
      { label: "專長", value: "翻花繩、射擊、三秒入睡" },
      { label: "口頭禪", value: "哆啦A夢——！" },
    ],
  },
  {
    id: "shizuka",
    name: "源靜香",
    jp: "源静香",
    legacyName: "宜靜",
    role: "大雄的同班同學",
    color: "#F19EC2",
    textColor: "#B14C7D",
    summary:
      "成績優秀、性格溫和，愛洗澡與小提琴（後者是全班的災難）。她是全作中少數真正看見大雄優點的人——不是因為他厲害，而是因為他「見到別人不幸就會為對方著想」。未來的婚禮前夜，她父親說出的那段話，被許多讀者視為全作最動人的段落。",
    facts: [
      { label: "生日", value: "5 月 2 日" },
      { label: "興趣", value: "洗澡、小提琴、烤番薯" },
    ],
  },
  {
    id: "gian",
    name: "剛田武（胖虎）",
    jp: "剛田武（ジャイアン）",
    legacyName: "技安",
    role: "孩子王",
    color: "#E85D2A",
    textColor: "#B3400F",
    summary:
      "力氣大、脾氣壞、歌聲是生化武器。名言「你的東西就是我的東西，我的東西還是我的東西」。但在劇場版裡他總是最可靠的那一個——這種「電影版胖虎」的反差，本身已經成為日本流行文化的固定梗。",
    facts: [
      { label: "生日", value: "6 月 15 日" },
      { label: "絕活", value: "演唱會（強制參加）" },
      { label: "弱點", value: "媽媽、妹妹小珠" },
    ],
  },
  {
    id: "suneo",
    name: "骨川小夫",
    jp: "骨川スネ夫",
    legacyName: "阿福",
    role: "富家子弟",
    color: "#8B5FBF",
    textColor: "#6A3F9C",
    summary:
      "家境優渥，愛炫耀新玩具與海外旅行，是團體裡的軍師與見風轉舵者。他的虛榮心其實非常人性——那是一種需要被看見的焦慮，只是被畫成了喜劇。",
    facts: [
      { label: "生日", value: "2 月 6 日" },
      { label: "興趣", value: "模型、釣魚、炫耀" },
    ],
  },
  {
    id: "dekisugi",
    name: "出木杉英才",
    jp: "出木杉英才",
    role: "什麼都做得好的那個同學",
    color: "#00A480",
    textColor: "#00735A",
    summary:
      "成績頂尖、運動全能、個性還很好。他的存在是大雄永恆的參照點，卻從來不是壞人——作品刻意不讓他變成反派，等於溫和地否定了「敵人就是比我優秀的人」這種想法。",
    facts: [{ label: "設定", value: "全科滿分，且沒有任何惡意" }],
  },
  {
    id: "dorami",
    name: "哆啦美",
    jp: "ドラミ",
    legacyName: "小叮鈴",
    role: "哆啦A夢的妹妹",
    color: "#F7B32B",
    textColor: "#8C6108",
    summary:
      "同一批機器人，卻性能全面優於哥哥：更聰明、更可靠、道具更高級。她的存在既是救援投手，也是對哆啦A夢最溫柔的嘲諷。",
    facts: [
      { label: "生日", value: "2114 年 12 月 2 日" },
      { label: "最愛", value: "奶油麵包" },
    ],
  },
];
