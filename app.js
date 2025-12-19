
const DATA = [{"date": "03/07", "dow": "六", "city": "神戶", "theme": "yellow", "entries": [{"period": "早上", "time": "07:00-10:30", "items": ["桃園-神戶機場"], "note": ""}, {"period": "中午", "time": "11:00-11:20", "items": ["JR三宮站-寄放行李"], "note": "一樓東口"}, {"period": "下午", "time": "11:30-15:30", "items": ["Gashoken神戸豚骨ラーメン 賀正軒 三宮店(四色湯底拉麵（拉麵店）", "北野天滿神社(牛牛", "風見雞館、萌黃館", "星巴克 神戶北野異人館店", "The Bake(漢堡麵包", "搭公車", "神戶鄰海樂園(逛、拍神戶塔", "南京町", "本神戶肉 森谷商店(牛肉可麗餅"], "note": ""}, {"period": "行程", "time": "16:00-17:30", "items": ["三宮站-奈良約1.5h", "JR須轉一站-1000多日"], "note": "藍A東海道、山陽本線\n紅O大阪環狀線"}, {"period": "行程", "time": "18:00", "items": ["まるしん(居酒屋)（店名為日文）", "KOHYO超市 JR奈良店", "超商7-11、lawson、全家"], "note": ""}]}, {"date": "03/08", "dow": "日", "city": "宇治", "theme": "yellow", "entries": [{"period": "早上中午", "time": "", "items": ["宇治", "任天堂博物館 門票費3300日", "株式會社丸久小山園 總公司", "Hariyoshi(抹茶可樂餅", "中村藤吉本店 宇治本店(抽號碼牌之後就可以去逛了", "平等院", "宇治神社(兔子神社"], "note": "任天堂博物館-需預約"}, {"period": "下午", "time": "", "items": ["大佛布丁"], "note": ""}, {"period": "行程", "time": "", "items": [], "note": ""}]}, {"date": "03/09", "dow": "一", "city": "奈良", "theme": "yellow", "entries": [{"period": "早上中午下午", "time": "", "items": ["三樂洞-奈良公園", "柿葉壽司", "中古堂(紅豆艾草麻糬", "興福寺", "鹿餅", "南大門-東大寺大佛殿(門票600日", "冰室神社", "春日大社、若草山(夕陽"], "note": ""}, {"period": "行程", "time": "", "items": [], "note": ""}]}, {"date": "03/10", "dow": "二", "city": "大阪", "theme": "orange", "entries": [{"period": "早上", "time": "9:00-12:30", "items": ["台中-神戶"], "note": ""}, {"period": "早上", "time": "", "items": ["前往大阪"], "note": "放行李"}, {"period": "中午", "time": "13:00", "items": ["大阪車站集合前往展場", "Osaka Tonkatsu Umeda(5公分豬排)", "C-pla(扭蛋店)", "治一郎"], "note": "預約蛋包飯晚上19:30"}, {"period": "下午", "time": "13:30-16:00", "items": ["展場"], "note": ""}, {"period": "行程", "time": "17:00-18:00", "items": ["大阪車站前往京都約1h"], "note": ""}, {"period": "行程", "time": "", "items": ["一蘭or蛋包飯"], "note": ""}]}, {"date": "03/11", "dow": "三", "city": "京都", "theme": "orange", "entries": [{"period": "早上", "time": "", "items": ["河合神社&下鴨神社"], "note": ""}, {"period": "行程", "time": "", "items": ["京都大學"], "note": ""}, {"period": "中午", "time": "", "items": ["一寸法師"], "note": "搭公車去清水寺"}, {"period": "下午", "time": "", "items": ["清水寺"], "note": ""}, {"period": "行程", "time": "", "items": ["星巴克典藏咖啡 京都三條大橋店"], "note": ""}, {"period": "行程", "time": "", "items": ["錦市場", "史奴比茶屋 京都錦店", "鰻魚料理Kyo Unawa Honten京うな和本店 四条堺町（鰻魚飯）", "一蘭拉麵"], "note": "鰻魚需預訂"}, {"period": "行程", "time": "", "items": ["Kichi Kichi Omuriceザ・洋食屋 キチ・キチ-老爺爺蛋包飯（店名為日文）"], "note": ""}]}, {"date": "03/12", "dow": "四", "city": "大阪", "theme": "orange", "entries": [{"period": "早上／中午", "time": "", "items": ["OMO3早餐"], "note": ""}, {"period": "早上／中午", "time": "", "items": ["月桂冠大倉紀念館", "鳥せい 本店(Torisei)（店名為日文）"], "note": "中書島站(寄放行李)"}, {"period": "下午", "time": "", "items": ["京都前往大阪約1.5 h"], "note": ""}, {"period": "晚上", "time": "", "items": ["通天閣"], "note": ""}, {"period": "行程", "time": "", "items": [], "note": ""}]}, {"date": "03/13", "dow": "五", "city": "大阪", "theme": "blue", "entries": [{"period": "早上", "time": "", "items": ["木津市場", "大阪城"], "note": ""}, {"period": "中午", "time": "", "items": ["心齋橋", "難波神社", "道頓堀", "千代松勝蓋飯(5公分豬排蓋飯"], "note": ""}, {"period": "下午", "time": "", "items": ["黑門市場", "嵜本 Bakery cafe"], "note": ""}]}, {"date": "03/14", "dow": "六", "city": "神戶", "theme": "blue", "entries": [{"period": "早上", "time": "", "items": ["大阪-神戶機場1.5h"], "note": ""}, {"period": "中午", "time": "11:30-13:50", "items": ["神戶-桃園"], "note": "9.到機場"}, {"period": "下午", "time": "", "items": [], "note": ""}, {"period": "行程", "time": "", "items": [], "note": ""}]}];

const STAMPS = {
  "早上":"⛩️",
  "中午":"🍜",
  "下午":"☕",
  "晚上":"🍡",
  "其他":"🗺️",
  "行程":"🗓️",
};

function themeClass(theme) {
  if (theme === "yellow") return "yellow";
  if (theme === "orange") return "orange";
  return "blue";
}

function inferStamp(title) {
  // title like "早上／中午"
  const key = Object.keys(STAMPS).find(k => title.includes(k));
  return STAMPS[key || "行程"];
}

let pages = [];
let currentIndex = 0;

const pager = document.getElementById("pager");
const indicator = document.getElementById("indicator");

render();

window.addEventListener("resize", ()=>{ syncHeaderHeight(); goTo(currentIndex, true); });
