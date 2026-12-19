/**
 * 灰白兔子 ｜ The Grey & White Bunny - Main JavaScript
 * Handles dynamic content rendering, gallery filtering, lightbox modal, and tribute interactions.
 */

// Default data fallback in case fetch is blocked by local file:// CORS
const FALLBACK_PROFILE = {
  name: "王小咪",
  gender: "女生 ♀",
  breed: "萌兔寶貝 (灰白色 / 蓬鬆白圍巾)",
  color: "溫暖灰白相間",
  dates: {
    birthday: "2015-06-08",
    homeArrival: "2015-06-24",
    rainbowBridge: "2025-12-27",
    yearsOfLove: "10 年又 6 個月"
  },
  favorites: {
    food: "最愛大口啃櫻桃 🍒",
    activities: "最喜歡被溫柔地摸摸頭、在地板上融化成一灘小麻糬",
    personality: "優雅獨立、懂事療癒、有自己專屬堅持的小天使"
  },
  dislikes: "討厭布製品（超有原則的個性小妞！）",
  selectedSlogan: {
    en: "Small paws, endless love, forever home.",
    zh: "小小的腳爪，無盡的愛，永恆的家。"
  },
  avatar: "assets/images/profile/avatar.jpg",
  heroImage: "assets/images/profile/B701A515-0BAF-460B-A79C-730052BFF135.png"
};

const FALLBACK_TIMELINE = [
  {
    "id": "tl-01",
    "year": "2015",
    "date": "2015 年 6 月 8 日／6 月 24 日",
    "title": "初夏與比相遇",
    "description": "2015年6月8日來到這個世界，6月24日正式成為我們家中最疼愛的成員。小小的身軀、輕巧的腳步，開啟了長達十載的美好緣分。",
    "image": "assets/images/timeline/(1)2015-arrival.jpg",
    "tag": "相遇時刻",
    "images": [
      "assets/images/timeline/(1)2015-arrival.jpg",
      "assets/images/timeline/(1).jpg"
    ]
  },
  {
    "id": "tl-02",
    "year": "",
    "date": "",
    "title": "台南生活",
    "description": "台南是最熟悉的家，從初來乍到帶點警戒，到全屋跑透透(還會上下樓梯)，度過了好幾年的時光，在屋子的各個角落留下足跡與記憶。",
    "image": "assets/images/timeline/(2).jpg",
    "tag": "溫暖歲月",
    "images": [
      "assets/images/timeline/(2).jpg",
      "assets/images/timeline/(2)1.jpg",
      "assets/images/timeline/(2)2.jpg"
    ]
  },
  {
    "id": "tl-xindian",
    "year": "2021",
    "date": "2021年9月",
    "title": "新店租屋",
    "description": "2021 年 9 月，在北部有了落腳處，小比也開始了北漂生活。從熟悉的台南搬到一個新地方，屋裡的每個角落都要重新認識。日子一天天過去，看見小比滿屋跑跑、找到趴下休息的安心處，這裡開始有了家的樣子。",
    "image": "assets/images/timeline/(3).jpg",
    "images": [
      "assets/images/timeline/(3).jpg",
      "assets/images/timeline/(3)2.jpg"
    ]
  },
  {
    "id": "tl-jingmei",
    "year": "2023",
    "date": "2023年9月",
    "title": "景美小套房",
    "description": "2023 年 9 月，小比搬進了景美的小套房。小小的空間，籠子都不用關門，整個房間都是比的。我們的生活更近了，隨時都能看看小比在做什麼。煮飯時，比都聞的到有什麼食物，馬上就跑過來討吃~",
    "image": "assets/images/timeline/(4).jpg",
    "images": [
      "assets/images/timeline/(4).jpg",
      "assets/images/timeline/(4)2.jpg"
    ]
  },
  {
    "id": "tl-xiaonanmen",
    "year": "2025",
    "date": "2025年8月",
    "title": "小南門生活",
    "description": "2025 年 8 月，搬到了小南門，小比開始了與阿說的室友生活。每次換了住處，總擔心小比無法適應，但適應力200分的小比總會自己找到舒服的地方趴下來，那一刻我的心也跟著放鬆下來。",
    "image": "assets/images/timeline/(5).jpg",
    "images": [
      "assets/images/timeline/(5).jpg"
    ]
  },
  {
    "id": "tl-03",
    "year": "2025",
    "date": "2025-12-27",
    "title": "彩虹橋的約定",
    "description": "2025 年 12 月 27 日，小比離開了我們。現在最常想起的，還是那些平常的畫面：在屋裡跑來跑去，聞到食物就湊過來，累了就自己找地方趴下。寶貝小兔，畢業快樂🎓",
    "image": "assets/images/timeline/(6)2025-rainbow.jpg",
    "tag": "永恆紀念"
  },
  {
    "id": "tl-memorial",
    "year": "2026",
    "date": "2026 年 7 月－現在",
    "title": "台南紀念區",
    "description": "2026 年 7 月，在台南弄了一個專屬區域給小比，擺上比的各種周邊，還有因小比而來到我們家的各種灰白兔子。跟以前一樣，每天都要打招呼。這裡是最熟悉的家，一直有妳的位置。",
    "image": "assets/images/timeline/S__154664963_0.jpg",
    "images": [
      "assets/images/timeline/S__154664963_0.jpg",
      "assets/images/timeline/26B1E82D-90D7-411E-A351-5B32C36B1E64.jpg"
    ]
  }
];

const FALLBACK_GALLERY = [
  {
    "id": "gal-11",
    "date": "2019-09-26",
    "category": "台南生活",
    "image": "assets/images/gallery/11-looking-back.jpg",
    "keywords": [
      "台南",
      "沒耳朵",
      "便盆"
    ]
  },
  {
    "id": "gal-12",
    "date": "2015-初夏",
    "category": "台南生活",
    "image": "assets/images/gallery/12-baby-sploot.jpg",
    "keywords": [
      "台南",
      "小時候",
      "桌上",
      "伸腿"
    ]
  },
  {
    "id": "gal-13",
    "date": "悠閒日常",
    "category": "台南生活",
    "image": "assets/images/gallery/13-cool-tiles-loaf.jpg",
    "keywords": [
      "台南",
      "磁磚",
      "趴著",
      "陽台"
    ]
  },
  {
    "id": "gal-14",
    "date": "悠閒日常",
    "category": "台南生活",
    "image": "assets/images/gallery/14-fairy-side-profile.jpg",
    "keywords": [
      "台南",
      "側臉",
      "望遠",
      "陽台"
    ]
  },
  {
    "id": "gal-15",
    "date": "悠閒日常",
    "category": "台南生活",
    "image": "assets/images/gallery/15-curious-black-eyes.jpg",
    "keywords": [
      "台南",
      "特寫",
      "大眼",
      "陽台"
    ]
  },
  {
    "id": "gal-16",
    "date": "悠閒日常",
    "category": "台南生活",
    "image": "assets/images/gallery/16-grooming-ball.jpg",
    "keywords": [
      "台南",
      "縮成一團",
      "陽台",
      "吃腳腳"
    ]
  },
  {
    "id": "gal-17",
    "date": "悠閒日常",
    "category": "台南生活",
    "image": "assets/images/gallery/17-bunny-yoga-leg.jpg",
    "keywords": [
      "台南",
      "伸腿",
      "兔兔瑜伽",
      "陽台",
      "踩手手"
    ]
  },
  {
    "id": "gal-18",
    "date": "悠閒日常",
    "category": "台南生活",
    "image": "assets/images/gallery/18-screen-door-spy.jpg",
    "keywords": [
      "台南",
      "紗門",
      "探頭",
      "陽台"
    ]
  },
  {
    "id": "gal-batch-066",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-E-066-IMG20230113092858.jpg",
    "keywords": [
      "台南",
      "外出籠",
      "綠色提籃"
    ]
  },
  {
    "id": "gal-batch-093",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-093-IMG20230205134923_01.jpg",
    "keywords": [
      "台南",
      "木地板",
      "坐著",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-092",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-092-IMG20230205134922_01.jpg",
    "keywords": [
      "台南",
      "木地板",
      "坐著",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-091",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-091-IMG20230205134920_01.jpg",
    "keywords": [
      "台南",
      "木地板",
      "坐著",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-090",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-090-IMG20230205134515_01.jpg",
    "keywords": [
      "台南",
      "櫻桃",
      "木地板",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-089",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-089-IMG20230205134514_01.jpg",
    "keywords": [
      "台南",
      "櫻桃",
      "木地板",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-088",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-088-IMG20230205134513_01.jpg",
    "keywords": [
      "台南",
      "櫻桃",
      "木地板",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-087",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-087-IMG20230205134452_01.jpg",
    "keywords": [
      "台南",
      "櫻桃",
      "木地板",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-086",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-086-IMG20230205134408_01.jpg",
    "keywords": [
      "台南",
      "櫻桃",
      "木地板",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-085",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-085-IMG20230205134254_01.jpg",
    "keywords": [
      "台南",
      "櫻桃",
      "木地板",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-084",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-084-IMG20230205134251_03.jpg",
    "keywords": [
      "台南",
      "櫻桃",
      "木地板",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-083",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-083-IMG20230205134251_01.jpg",
    "keywords": [
      "台南",
      "櫻桃",
      "木地板",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-082",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-082-IMG20230205134250_01.jpg",
    "keywords": [
      "台南",
      "櫻桃",
      "木地板",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-081",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-E-081-IMG20230203164533_01.jpg",
    "keywords": [
      "台南",
      "外出籠",
      "綠色提籃"
    ]
  },
  {
    "id": "gal-batch-080",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-080-IMG20230122195212.jpg",
    "keywords": [
      "台南",
      "水果",
      "籠內",
      "吃番茄",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-079",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-079-IMG20230122194256_01.jpg",
    "keywords": [
      "台南",
      "水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-078",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-078-IMG20230122194252_01.jpg",
    "keywords": [
      "台南",
      "水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-077",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-077-IMG20230122194251_01.jpg",
    "keywords": [
      "台南",
      "水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-076",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-076-IMG20230122194245_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-075",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-075-IMG20230122194242_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-074",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-074-IMG20230122194241_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-073",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-073-IMG20230122194145_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-072",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-072-IMG20230122194144_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-071",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-071-IMG20230122194141_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-070",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-070-IMG20230122194136_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-069",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-069-IMG20230122194134_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-068",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-068-IMG20230122194129_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-067",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-067-IMG20230122194119_01.jpg",
    "keywords": [
      "台南",
      "吃水果",
      "籠內",
      "吃番茄"
    ]
  },
  {
    "id": "gal-batch-094",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-094-IMG20230205134924_01.jpg",
    "keywords": [
      "台南",
      "木地板",
      "坐著",
      "吃櫻桃"
    ]
  },
  {
    "id": "gal-batch-095",
    "category": "台南生活",
    "image": "assets/images/gallery/台南生活-D-095-IMG20230208211350.jpg",
    "keywords": [
      "台南",
      "木地板",
      "桌下"
    ]
  },
  {
    "id": "gal-01",
    "date": "2022-07-24",
    "category": "新店日常",
    "image": "assets/images/gallery/01-poised-beauty.jpg",
    "keywords": [
      "新店",
      "端坐"
    ]
  },
  {
    "id": "gal-02",
    "date": "2022-07-24",
    "category": "新店日常",
    "image": "assets/images/gallery/02-melting-loaf.jpg",
    "keywords": [
      "新店",
      "木地板",
      "躺著"
    ]
  },
  {
    "id": "gal-03",
    "date": "2022-07-24",
    "category": "新店日常",
    "image": "assets/images/gallery/03-yawn-smile.jpg",
    "keywords": [
      "新店",
      "張嘴",
      "打呵欠"
    ]
  },
  {
    "id": "gal-04",
    "date": "2022-08-06",
    "category": "新店日常",
    "image": "assets/images/gallery/04-fluffy-bunny-butt.jpg",
    "keywords": [
      "新店",
      "兔屁屁",
      "背影"
    ]
  },
  {
    "id": "gal-05",
    "date": "2022-07-24",
    "category": "新店日常",
    "image": "assets/images/gallery/05-eating-hay-noodle.jpg",
    "keywords": [
      "新店",
      "吃草",
      "牧草"
    ]
  },
  {
    "id": "gal-06",
    "date": "2022-08-06",
    "category": "新店日常",
    "image": "assets/images/gallery/06-bunny-sprint.jpg",
    "keywords": [
      "新店",
      "放風",
      "跑跑",
      "模糊"
    ]
  },
  {
    "id": "gal-07",
    "date": "2022-07-24",
    "category": "新店日常",
    "image": "assets/images/gallery/07-curious-whiskers.jpg",
    "keywords": [
      "新店",
      "特寫",
      "大眼",
      "鬍鬚"
    ]
  },
  {
    "id": "gal-08",
    "date": "2019-09-26",
    "category": "新店日常",
    "image": "assets/images/gallery/08-cheek-squish.jpg",
    "keywords": [
      "新店",
      "討摸摸",
      "臉頰"
    ]
  },
  {
    "id": "gal-09",
    "date": "2022-08-06",
    "category": "新店日常",
    "image": "assets/images/gallery/09-standing-proud.jpg",
    "keywords": [
      "新店",
      "站立"
    ]
  },
  {
    "id": "gal-10",
    "date": "2022-07-24",
    "category": "新店日常",
    "image": "assets/images/gallery/10-dewlap-queen.jpg",
    "keywords": [
      "新店",
      "白圍巾"
    ]
  },
  {
    "id": "gal-batch-001",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-001-IMG20220719202402.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "牧草"
    ]
  },
  {
    "id": "gal-batch-064",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-064-IMG20230108204147_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-063",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-063-IMG20230108204119_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-062",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-062-IMG20230108204036.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-061",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-061-IMG20230108204028.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "低頭"
    ]
  },
  {
    "id": "gal-batch-060",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-060-IMG20230108203953_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-059",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-059-IMG20230108203938_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-058",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-058-IMG20230108203936_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-057",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-057-IMG20230108203756_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-056",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-056-IMG20230108203754_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-055",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-055-IMG20230108203753_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-054",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-054-IMG20230108203750_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-053",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-053-IMG20230103234236.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-052",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-052-IMG20230103234236_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-051",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-051-IMG20230103234223_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "籠門"
    ]
  },
  {
    "id": "gal-batch-050",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-050-IMG20230103234220_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "籠門"
    ]
  },
  {
    "id": "gal-batch-099",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-099-IMG20230301200251_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-100",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-100-IMG20230301200259_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-101",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-101-IMG20230301200300_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-102",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-102-IMG20230301200304_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-118",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-118-IMG20230323200623_01.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-117",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-117-IMG20230323200622_03.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-116",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-116-IMG20230323200622_01.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-115",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-115-IMG20230301200513_01.jpg",
    "keywords": [
      "新店",
      "水果",
      "木紋地板",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-114",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-114-IMG20230301200451_01.jpg",
    "keywords": [
      "新店",
      "水果",
      "木紋地板",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-113",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-113-IMG20230301200411_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-112",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-112-IMG20230301200402_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-049",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-049-IMG20230102232115_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-111",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-111-IMG20230301200359_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-109",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-109-IMG20230301200334_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-108",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-108-IMG20230301200328_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-107",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-107-IMG20230301200320_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-106",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-106-IMG20230301200319_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-105",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-105-IMG20230301200318_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-104",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-104-IMG20230301200317_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-103",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-103-IMG20230301200306_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-110",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-110-IMG20230301200357_01.jpg",
    "keywords": [
      "新店",
      "吃水果",
      "手餵",
      "吃紅蘿蔔"
    ]
  },
  {
    "id": "gal-batch-119",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-119-IMG20230323200629_01.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-048",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-048-IMG20230102232113_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-046",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-046-IMG20230102232043.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-025",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-025-IMG20221130093539.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "牧草"
    ]
  },
  {
    "id": "gal-batch-024",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-024-IMG20221129083846.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-023",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-023-IMG20221112211430_01.jpg",
    "keywords": [
      "新店",
      "趴著",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-022",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-022-IMG20221112211334.jpg",
    "keywords": [
      "新店",
      "趴著",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-021",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-021-IMG20221005085529.jpg",
    "keywords": [
      "新店",
      "書桌",
      "椅子",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-020",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-020-IMG20221003010059_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "牧草",
      "紅色草盆"
    ]
  },
  {
    "id": "gal-batch-019",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-019-IMG20221003010058_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "牧草",
      "紅色草盆"
    ]
  },
  {
    "id": "gal-batch-018",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-018-IMG20220925141904_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "叉子",
      "吃梨子"
    ]
  },
  {
    "id": "gal-batch-017",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-017-IMG20220925141902_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "叉子",
      "吃梨子"
    ]
  },
  {
    "id": "gal-batch-016",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-016-IMG20220925141853_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "叉子",
      "吃梨子"
    ]
  },
  {
    "id": "gal-batch-015",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-015-IMG20220925141851_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "叉子",
      "吃梨子"
    ]
  },
  {
    "id": "gal-batch-014",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-014-IMG20220909222716_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "低頭"
    ]
  },
  {
    "id": "gal-batch-013",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-013-IMG20220909222424.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "籠門"
    ]
  },
  {
    "id": "gal-batch-012",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-012-IMG20220909111906.jpg",
    "keywords": [
      "新店",
      "木紋地板",
      "趴著"
    ]
  },
  {
    "id": "gal-batch-011",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-011-IMG20220909111858.jpg",
    "keywords": [
      "新店",
      "木紋地板",
      "趴著"
    ]
  },
  {
    "id": "gal-batch-026",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-026-IMG20221213204942_01.jpg",
    "keywords": [
      "新店",
      "門邊"
    ]
  },
  {
    "id": "gal-batch-027",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-027-IMG20221214000037_01.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-028",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-028-IMG20221217171632.jpg",
    "keywords": [
      "新店",
      "書桌",
      "椅子",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-029",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-029-IMG20221217171652.jpg",
    "keywords": [
      "新店",
      "書桌",
      "椅子",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-045",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-045-IMG20230102232032.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-044",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-044-IMG20230102232031.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-043",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-043-IMG20230102232021.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-042",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-042-IMG20230102232012.jpg",
    "keywords": [
      "新店",
      "摸摸",
      "兔籠"
    ]
  },
  {
    "id": "gal-batch-041",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-041-IMG20230102231828_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "籠門"
    ]
  },
  {
    "id": "gal-batch-040",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-040-IMG20221230110201.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "牧草"
    ]
  },
  {
    "id": "gal-batch-039",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-039-IMG20221230110147.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "牧草"
    ]
  },
  {
    "id": "gal-batch-047",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-047-IMG20230102232111_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-038",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-038-IMG20221219220732_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "籠門"
    ]
  },
  {
    "id": "gal-batch-036",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-036-IMG20221219220721.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "籠門"
    ]
  },
  {
    "id": "gal-batch-035",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-035-IMG20221217210436_01.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-034",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-034-IMG20221217210435_01.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-033",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-033-IMG20221217210350.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-032",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-032-IMG20221217210346.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-031",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-031-IMG20221217210316_01.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-batch-030",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-030-IMG20221217171755.jpg",
    "keywords": [
      "新店",
      "摸摸",
      "兔籠旁"
    ]
  },
  {
    "id": "gal-batch-037",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-C-037-IMG20221219220725_01.jpg",
    "keywords": [
      "新店",
      "兔籠",
      "籠門"
    ]
  },
  {
    "id": "gal-batch-120",
    "category": "新店日常",
    "image": "assets/images/gallery/新店日常-B-120-IMG20230323200634_01.jpg",
    "keywords": [
      "新店",
      "兔籠旁",
      "木紋地板"
    ]
  },
  {
    "id": "gal-from-site-05",
    "category": "新店日常",
    "image": "assets/images/gallery/from-stories-5.jpg",
    "keywords": [
      "小毛",
      "木紋地板",
      "抬頭"
    ]
  },
  {
    "id": "gal-from-site-13",
    "category": "新店日常",
    "image": "assets/images/gallery/from-timeline-32.jpg",
    "categories": [
      "吃東西"
    ],
    "keywords": [
      "手餵",
      "木紋地板"
    ]
  },
  {
    "id": "gal-album-261218-13",
    "category": "新店日常",
    "image": "assets/images/gallery/LINE_ALBUM_小比_261218_13.jpg",
    "keywords": [
      "兔籠",
      "牧草",
      "遠景"
    ]
  },
  {
    "id": "gal-album-261218-18",
    "category": "新店日常",
    "image": "assets/images/gallery/LINE_ALBUM_小比_261218_7.jpg",
    "categories": [
      "吃東西"
    ],
    "keywords": [
      "兔籠",
      "站起來",
      "站立",
      "吃草"
    ]
  },
  {
    "id": "gal-batch-002",
    "category": "搭車小兔",
    "image": "assets/images/gallery/搭車小兔-A-002-IMG20220903131502.jpg",
    "keywords": [
      "搭車",
      "籠網",
      "便盆"
    ]
  },
  {
    "id": "gal-batch-003",
    "category": "搭車小兔",
    "image": "assets/images/gallery/搭車小兔-A-003-IMG20220903131508.jpg",
    "keywords": [
      "搭車",
      "籠網",
      "便盆"
    ]
  },
  {
    "id": "gal-batch-004",
    "category": "搭車小兔",
    "image": "assets/images/gallery/搭車小兔-A-004-IMG20220903131520.jpg",
    "keywords": [
      "搭車",
      "籠網",
      "便盆"
    ]
  },
  {
    "id": "gal-batch-005",
    "category": "搭車小兔",
    "image": "assets/images/gallery/搭車小兔-A-005-IMG20220903131524.jpg",
    "keywords": [
      "搭車",
      "籠網",
      "便盆"
    ]
  },
  {
    "id": "gal-batch-006",
    "category": "搭車小兔",
    "image": "assets/images/gallery/搭車小兔-A-006-IMG20220903131528.jpg",
    "keywords": [
      "搭車",
      "籠網",
      "便盆"
    ]
  },
  {
    "id": "gal-batch-007",
    "category": "搭車小兔",
    "image": "assets/images/gallery/搭車小兔-A-007-IMG20220903131600.jpg",
    "keywords": [
      "搭車",
      "籠網",
      "便盆"
    ]
  },
  {
    "id": "gal-batch-008",
    "category": "搭車小兔",
    "image": "assets/images/gallery/搭車小兔-A-008-IMG20220903131809.jpg",
    "keywords": [
      "搭車",
      "籠網",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-009",
    "category": "搭車小兔",
    "image": "assets/images/gallery/搭車小兔-A-009-IMG20220903131811.jpg",
    "keywords": [
      "搭車",
      "籠網",
      "格柵"
    ]
  },
  {
    "id": "gal-batch-010",
    "category": "搭車小兔",
    "image": "assets/images/gallery/搭車小兔-A-010-IMG20220903131815.jpg",
    "keywords": [
      "搭車",
      "籠網",
      "便盆"
    ]
  },
  {
    "id": "gal-batch-065",
    "category": "外出籠",
    "image": "assets/images/gallery/外出籠-E-065-IMG20230113080034.jpg",
    "keywords": [
      "外出籠",
      "綠色提籃"
    ]
  },
  {
    "id": "gal-batch-096",
    "category": "外出籠",
    "image": "assets/images/gallery/外出籠-E-096-IMG20230212140257.jpg",
    "keywords": [
      "外出籠",
      "綠色提籃",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-097",
    "category": "外出籠",
    "image": "assets/images/gallery/外出籠-E-097-IMG20230212140526.jpg",
    "keywords": [
      "外出籠",
      "綠色提籃",
      "特寫"
    ]
  },
  {
    "id": "gal-batch-098",
    "category": "外出籠",
    "image": "assets/images/gallery/外出籠-E-098-IMG20230228161236_01.jpg",
    "keywords": [
      "外出籠",
      "綠色提籃",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-001",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113081858.jpg",
    "keywords": [
      "達賢圖書館",
      "石碑",
      "外出籠"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-002",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113082707.jpg",
    "keywords": [
      "達賢圖書館",
      "草地",
      "外出籠"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-003",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113082720.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-004",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113082745_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-005",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113082848_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-006",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113082850_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-007",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113082852_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-008",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113082854_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-009",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113082902_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-010",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113083216.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-011",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084046.jpg",
    "keywords": [
      "達賢圖書館",
      "草地",
      "特寫"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-012",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084507.jpg",
    "keywords": [
      "達賢圖書館",
      "草地",
      "特寫"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-013",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084523.jpg",
    "keywords": [
      "達賢圖書館",
      "草地",
      "特寫"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-014",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084548.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-015",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084622.jpg",
    "keywords": [
      "達賢圖書館",
      "草地",
      "特寫"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-016",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084625.jpg",
    "keywords": [
      "達賢圖書館",
      "草地",
      "特寫"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-017",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084923.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-018",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084925.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-019",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084928.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-020",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084930.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-021",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084931.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-022",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084941.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-023",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084944.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-024",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113084952.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-025",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113085033.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-026",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113085035.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-027",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113085824.jpg",
    "keywords": [
      "達賢圖書館",
      "草地",
      "抱抱"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-028",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113085827.jpg",
    "keywords": [
      "達賢圖書館",
      "草地",
      "抱抱"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-029",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113090055_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-030",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113090056_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-031",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113090058_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-032",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113090101_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-033",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113090116_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-034",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113090119_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-035",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113090122_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-036",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113090125_01.jpg",
    "keywords": [
      "達賢圖書館",
      "草地"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-037",
    "category": "公園遛遛",
    "image": "assets/images/gallery/IMG20230113090937.jpg",
    "keywords": [
      "達賢圖書館",
      "草地",
      "外出籠"
    ],
    "categories": [
      "達賢圖書館"
    ]
  },
  {
    "id": "gal-outing-094",
    "category": "公園遛遛",
    "image": "assets/images/gallery/P_20190530_165652_vHDR_Auto.jpg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "欄杆",
      "植栽"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-outing-095",
    "category": "公園遛遛",
    "image": "assets/images/gallery/P_20190530_165709_vHDR_Auto.jpg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "欄杆",
      "植栽"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-outing-096",
    "category": "公園遛遛",
    "image": "assets/images/gallery/P_20190530_165734_vHDR_Auto.jpg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "欄杆",
      "植栽"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-outing-097",
    "category": "公園遛遛",
    "image": "assets/images/gallery/received_407459333366628.jpeg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "紅磚牆",
      "植栽"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-outing-098",
    "category": "公園遛遛",
    "image": "assets/images/gallery/received_463366371099687.jpeg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "木平台"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-outing-099",
    "category": "公園遛遛",
    "image": "assets/images/gallery/Screenshot_20190526-093348_1.jpg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "木平台"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-outing-100",
    "category": "公園遛遛",
    "image": "assets/images/gallery/Screenshot_20190526-093352_1.jpg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "木平台"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-outing-101",
    "category": "公園遛遛",
    "image": "assets/images/gallery/Screenshot_20190526-093355_1.jpg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "植栽"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-outing-102",
    "category": "公園遛遛",
    "image": "assets/images/gallery/Screenshot_20190526-093405_1.jpg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "植栽"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-outing-103",
    "category": "公園遛遛",
    "image": "assets/images/gallery/Screenshot_20190526-093408_1.jpg",
    "keywords": [
      "友愛兔遛遛",
      "庭院",
      "紅磚牆"
    ],
    "categories": [
      "友愛兔遛遛"
    ]
  },
  {
    "id": "gal-from-site-03",
    "category": "公園遛遛",
    "image": "assets/images/gallery/from-stories-3.jpg",
    "categories": [
      "友愛兔遛遛"
    ],
    "keywords": [
      "阿咪",
      "草地",
      "磚邊"
    ]
  },
  {
    "id": "gal-from-site-04",
    "category": "公園遛遛",
    "image": "assets/images/gallery/from-stories-4.jpg",
    "categories": [
      "達賢圖書館"
    ],
    "keywords": [
      "兔子毛小姐",
      "草地",
      "側臉"
    ]
  },
  {
    "id": "gal-outing-046",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203141829.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-047",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203141830.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-048",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203141832.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-049",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203141834.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-050",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203141846_01.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-051",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203141846.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-052",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203142930.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-053",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203142934.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-054",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203145530.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "人兔合照"
    ]
  },
  {
    "id": "gal-outing-055",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203145533_01.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "人兔合照"
    ]
  },
  {
    "id": "gal-outing-056",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203145533.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "人兔合照"
    ]
  },
  {
    "id": "gal-outing-057",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/IMG20230203145548.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "人兔合照"
    ]
  },
  {
    "id": "gal-outing-058",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_1.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "俯拍"
    ]
  },
  {
    "id": "gal-outing-059",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_2.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "俯拍"
    ]
  },
  {
    "id": "gal-outing-060",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_443.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-061",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_444.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-062",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_445.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-063",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_446.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-064",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_447.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-065",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_453.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-066",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_537.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-067",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_538.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-068",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_539.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-069",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_545.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-070",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_549.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-071",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_550.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-072",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_551.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "特寫"
    ]
  },
  {
    "id": "gal-outing-073",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_552.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "人兔合照"
    ]
  },
  {
    "id": "gal-outing-074",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_553.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "人兔合照"
    ]
  },
  {
    "id": "gal-outing-075",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_560.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "人兔合照"
    ]
  },
  {
    "id": "gal-outing-076",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_564.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "俯拍"
    ]
  },
  {
    "id": "gal-outing-077",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_569.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "俯拍"
    ]
  },
  {
    "id": "gal-outing-078",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_572.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "俯拍"
    ]
  },
  {
    "id": "gal-outing-080",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_584.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-081",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_590.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-082",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比_220724_592.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-083",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_51.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-084",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_83.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-085",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_84.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-086",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_87.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "遠景"
    ]
  },
  {
    "id": "gal-outing-087",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_88.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-088",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_89.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-089",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_90.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-090",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_91.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-091",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_93.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "貝殼"
    ]
  },
  {
    "id": "gal-outing-092",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/LINE_ALBUM_小比兔子_220724_94.jpg",
    "keywords": [
      "漁光島",
      "海邊",
      "沙灘",
      "俯拍"
    ]
  },
  {
    "id": "gal-from-site-06",
    "category": "海邊跑跑",
    "image": "assets/images/gallery/from-stories-6.jpg",
    "keywords": [
      "瑞比",
      "漁光島",
      "沙灘",
      "貝殼",
      "站起來",
      "站立"
    ]
  },
  {
    "id": "gal-from-site-01",
    "category": "台南生活",
    "image": "assets/images/gallery/from-stories-1.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "咪米",
      "桌上",
      "趴著"
    ]
  },
  {
    "id": "gal-from-site-02",
    "category": "台南生活",
    "image": "assets/images/gallery/from-stories-2.jpg",
    "keywords": [
      "小咪",
      "磁磚",
      "坐著"
    ]
  },
  {
    "id": "gal-from-site-08",
    "category": "台南生活",
    "image": "assets/images/gallery/from-timeline-1.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "木盆",
      "幼兔",
      "特寫"
    ]
  },
  {
    "id": "gal-from-site-09",
    "category": "台南生活",
    "image": "assets/images/gallery/from-timeline-12015-arrival.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "紙盒",
      "幼兔",
      "剛到家"
    ]
  },
  {
    "id": "gal-from-site-10",
    "category": "台南生活",
    "image": "assets/images/gallery/from-timeline-2.jpg",
    "categories": [
      "吃東西"
    ],
    "keywords": [
      "手餵",
      "抬頭",
      "木地板"
    ]
  },
  {
    "id": "gal-from-site-11",
    "category": "台南生活",
    "image": "assets/images/gallery/from-timeline-21.jpg",
    "categories": [
      "吃東西"
    ],
    "keywords": [
      "兔籠",
      "站起來"
    ]
  },
  {
    "id": "gal-from-site-12",
    "category": "台南生活",
    "image": "assets/images/gallery/from-timeline-22.jpg",
    "categories": [
      "吃東西"
    ],
    "keywords": [
      "櫻桃",
      "手餵",
      "兔籠"
    ]
  },
  {
    "id": "gal-album-261218-01",
    "category": "台南生活",
    "image": "assets/images/gallery/3C11DBE8-6300-4730-AD28-9CA6F403EE29.jpg",
    "categories": [
      "小時候",
      "吃東西"
    ],
    "keywords": [
      "吃玉米",
      "玉米棒",
      "桌上",
      "特寫"
    ]
  },
  {
    "id": "gal-album-261218-02",
    "category": "台南生活",
    "image": "assets/images/gallery/B2AC9F61-F676-409A-B9D3-0FAD3F05B55B.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "撲克牌",
      "趴著",
      "桌上"
    ]
  },
  {
    "id": "gal-album-261218-04",
    "category": "台南生活",
    "image": "assets/images/gallery/LINE_ALBUM_20170131 _1_261218_1.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "透明圍欄",
      "探頭",
      "正面",
      "沒耳朵"
    ]
  },
  {
    "id": "gal-album-261218-05",
    "category": "台南生活",
    "image": "assets/images/gallery/LINE_ALBUM_20170131 _1_261218_2.jpg",
    "categories": [
      "小時候",
      "吃東西"
    ],
    "keywords": [
      "吃玉米",
      "玉米棒",
      "桌上",
      "側臉"
    ]
  },
  {
    "id": "gal-album-261218-06",
    "category": "台南生活",
    "image": "assets/images/gallery/LINE_ALBUM_20170131 _1_261218_4.jpg",
    "keywords": [
      "兔籠",
      "電風扇",
      "磁磚",
      "躺著"
    ]
  },
  {
    "id": "gal-album-261218-08",
    "category": "台南生活",
    "image": "assets/images/gallery/LINE_ALBUM_20170131_261218_2.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "俯拍",
      "低頭",
      "紙卡",
      "磁磚"
    ]
  },
  {
    "id": "gal-album-261218-09",
    "category": "台南生活",
    "image": "assets/images/gallery/LINE_ALBUM_20170131_261218_3.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "兔籠",
      "正面",
      "藍色底盤",
      "討摸摸"
    ]
  },
  {
    "id": "gal-album-261218-10",
    "category": "台南生活",
    "image": "assets/images/gallery/LINE_ALBUM_20170207_261218_1.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "木盆",
      "坐著",
      "側臉"
    ]
  },
  {
    "id": "gal-album-261218-11",
    "category": "台南生活",
    "image": "assets/images/gallery/LINE_ALBUM_20170207_261218_2.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "兔籠",
      "正面",
      "鼻子",
      "特寫",
      "討摸摸"
    ]
  },
  {
    "id": "gal-album-261218-19",
    "category": "台南生活",
    "image": "assets/images/gallery/LINE_ALBUM_Mimi_261218_1.jpg",
    "categories": [
      "小時候"
    ],
    "keywords": [
      "兔籠",
      "低頭",
      "藍色底盤",
      "討摸摸"
    ]
  },
  {
    "id": "gal-from-site-07",
    "category": "景美日常",
    "image": "assets/images/gallery/from-stories-7.jpg",
    "categories": [
      "生日"
    ],
    "keywords": [
      "小比",
      "生日海報",
      "坐著"
    ]
  },
  {
    "id": "gal-from-site-14",
    "category": "景美日常",
    "image": "assets/images/gallery/from-timeline-4.jpg",
    "keywords": [
      "兔籠",
      "藍色墊子",
      "側身",
      "洗臉"
    ]
  },
  {
    "id": "gal-from-site-15",
    "category": "景美日常",
    "image": "assets/images/gallery/from-timeline-42.jpg",
    "keywords": [
      "兔籠",
      "側臉",
      "抬頭"
    ]
  },
  {
    "id": "gal-tenth-birthday-01",
    "category": "景美日常",
    "categories": [
      "生日"
    ],
    "image": "assets/images/gallery/5021FE99-7236-4365-9819-CF8C1CFBC118.jpg",
    "keywords": [
      "10 歲生日",
      "生日海報",
      "櫻桃",
      "臉部特寫"
    ]
  },
  {
    "id": "gal-tenth-birthday-02",
    "category": "景美日常",
    "categories": [
      "生日"
    ],
    "image": "assets/images/gallery/962846C0-DC63-4C8E-8E6C-1E1F93C2E4CC.jpg",
    "keywords": [
      "10 歲生日",
      "生日海報",
      "櫻桃",
      "正面",
      "伸前腳"
    ]
  },
  {
    "id": "gal-from-site-16",
    "category": "小南門生活",
    "image": "assets/images/gallery/from-timeline-5.jpg",
    "categories": [
      "吃東西"
    ],
    "keywords": [
      "兔籠",
      "紅色墊子",
      "特寫",
      "吃草"
    ]
  },
  {
    "id": "gal-album-261218-03",
    "category": "交朋友",
    "image": "assets/images/gallery/FBEE63BC-86FB-4464-A8DF-232A78EFCEDD.jpg",
    "keywords": [
      "兩隻兔子",
      "外出籠",
      "食盆"
    ]
  },
  {
    "id": "gal-album-261218-07",
    "category": "交朋友",
    "image": "assets/images/gallery/LINE_ALBUM_20170131 _1_261218_6.jpg",
    "keywords": [
      "兩隻兔子",
      "並排",
      "坐著"
    ]
  },
  {
    "id": "gal-album-261218-12",
    "category": "交朋友",
    "image": "assets/images/gallery/LINE_ALBUM_小比_261218_1.jpg",
    "categories": [
      "友愛兔遛遛"
    ],
    "keywords": [
      "兩隻兔子",
      "草地",
      "花圃",
      "遠景"
    ]
  },
  {
    "id": "gal-album-261218-15",
    "category": "交朋友",
    "image": "assets/images/gallery/LINE_ALBUM_小比_261218_2.jpg",
    "categories": [
      "友愛兔遛遛"
    ],
    "keywords": [
      "兩隻兔子",
      "草地",
      "低頭"
    ]
  },
  {
    "id": "gal-album-261218-14",
    "category": "生日",
    "image": "assets/images/gallery/LINE_ALBUM_小比_261218_14.jpg",
    "keywords": [
      "五歲生日",
      "生日海報",
      "正面",
      "前腳張開"
    ]
  },
  {
    "id": "gal-album-261218-16",
    "category": "生日",
    "image": "assets/images/gallery/LINE_ALBUM_小比_261218_4.jpg",
    "keywords": [
      "五歲生日",
      "生日海報",
      "側身",
      "轉頭"
    ]
  },
  {
    "id": "gal-album-261218-17",
    "category": "生日",
    "image": "assets/images/gallery/LINE_ALBUM_小比_261218_5.jpg",
    "keywords": [
      "五歲生日",
      "生日海報",
      "坐著",
      "正面"
    ]
  }
];

const FALLBACK_GAMES = [
  {
    id: "game-01",
    title: "小比的記憶花園",
    subtitle: "Somo’s Memory Garden",
    cover: "assets/images/games/memory-garden-cover.png",
    url: "https://somomi68.github.io/somo-interactive-webpage/",
    controlsHint: "⌨️ 電腦請用方向鍵 ↑ ↓ ← → ｜ 📱 手機可用右下角方向鍵",
    description: "跟著灰白小兔子的腳步漫遊像素花園，踩踏地圖上 10 個記憶物品解鎖專屬故事與照片影片，同時小心避開巡邏的柴犬！"
  },
  {
    id: "game-02",
    title: "接水果大作戰",
    subtitle: "Somo’s Fruit Catcher",
    cover: "assets/images/games/fruit-catcher-cover.png",
    url: "https://somomi68.github.io/somos-fruit-catcher/",
    controlsHint: "🖱️ 滑鼠左右移動（或 ← → / A D）｜ 📱 手機左右滑動拖曳",
    description: "小比背著木籃來到陽光果園！接住蘋果、西瓜與雙倍分數的櫻桃 🍒，避開扣分水果，千萬別碰到葡萄和榴槤喔！"
  }
];

let appState = {
  profile: FALLBACK_PROFILE,
  timeline: FALLBACK_TIMELINE,
  gallery: FALLBACK_GALLERY,
  games: FALLBACK_GAMES,
  currentFilter: 'all',
  starCount: parseInt(localStorage.getItem('bunny_stars') || '88', 10),
  cherryCount: parseInt(localStorage.getItem('bunny_cherries') || '102', 10)
};

// Safe JSON loader with fallback
async function loadData() {
  try {
    const [pRes, tRes, gRes, gameRes] = await Promise.all([
      fetch('data/profile.json'),
      fetch('data/timeline.json'),
      fetch('data/gallery.json'),
      fetch('data/games.json')
    ]);
    if (pRes.ok) appState.profile = await pRes.json();
    if (tRes.ok) appState.timeline = await tRes.json();
    if (gRes.ok) appState.gallery = await gRes.json();
    if (gameRes.ok) appState.games = await gameRes.json();
  } catch (err) {
    console.info('Loaded data via embedded cache (smooth offline / local preview).');
  }
}

// Render Hero & Profile
function renderProfile() {
  const p = appState.profile;
  // Hero Slogan
  const sloganEn = document.getElementById('hero-slogan-en');
  const sloganZh = document.getElementById('hero-slogan-zh');
  if (sloganEn) sloganEn.textContent = p.selectedSlogan.en;
  if (sloganZh) sloganZh.textContent = p.selectedSlogan.zh;

  // Profile Fields
  const gridContainer = document.getElementById('profile-fields-container');
  if (gridContainer) {
    gridContainer.innerHTML = `
      <div class="profile-field-item">
        <span class="field-label">本名</span>
        <span class="field-value">${p.name}</span>
      </div>
      <div class="profile-field-item">
        <span class="field-label">性別</span>
        <span class="field-value">${p.gender}</span>
      </div>
      <div class="profile-field-item">
        <span class="field-label">誕生之日</span>
        <span class="field-value">${p.dates.birthday}</span>
      </div>
      <div class="profile-field-item">
        <span class="field-label">到家紀念</span>
        <span class="field-value">${p.dates.homeArrival}</span>
      </div>
      <div class="profile-field-item">
        <span class="field-label">天使紀念日</span>
        <span class="field-value">${p.dates.rainbowBridge}</span>
      </div>
      <div class="profile-field-item">
        <span class="field-label">愛的守護</span>
        <span class="field-value">${p.dates.yearsOfLove}</span>
      </div>
    `;
  }

  // Trait Badges
  const traitsContainer = document.getElementById('traits-container');
  if (traitsContainer) {
    traitsContainer.innerHTML = `
      <span class="trait-badge">🍒 最愛大口啃櫻桃</span>
      <span class="trait-badge">🥰喜歡摸摸頭</span>
      <span class="trait-badge">🚫 討厭布製品</span>
      <span class="trait-badge">🧣 自備天然白毛圍巾</span>
    `;
  }

  // Counts update
  updateTributeCounts();
}

// Render Timeline
function renderTimeline() {
  const container = document.getElementById('timeline-list');
  if (!container) return;

  container.innerHTML = appState.timeline.map((item, idx) => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <span class="timeline-date">${item.date}</span>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-text">${item.description}</p>
        ${renderTimelinePhotos(item)}
      </div>
    </div>
  `).join('');
}

// Render Gallery
function renderTimelinePhotos(item) {
  const photos = item.images ?? (item.image ? [item.image] : []);
  if (!photos.length) return "";

  return `<div class="timeline-img-wrap ${photos.length > 1 ? 'timeline-collage' : ''}">
    ${photos.map((photo, index) => `
      <button type="button" class="timeline-photo" onclick="openCustomLightbox('${photo}', '${item.title}', '${item.description.replace(/'/g, "\\'")}')" aria-label="${item.title}：放大照片 ${index + 1}">
        <img src="${photo}" alt="${item.title}" loading="lazy" />
      </button>`).join('')}
  </div>`;
}

const galleryTopics = new Map([
  ['吃東西', ['吃水果', '水果', '吃番茄', '吃櫻桃', '吃紅蘿蔔', '櫻桃', '吃草', '吃梨子']],
  ['兔籠日常', ['兔籠', '兔籠旁', '籠內', '籠門', '便盆']],
  ['小比特寫', ['特寫', '大眼', '鬍鬚', '臉頰']],
  ['睡躺日常', ['趴著', '躺著', '縮成一團']],
  ['小時候', ['小時候']]
]);

function renderGallery(filter = 'all') {
  const container = document.getElementById('gallery-grid');
  if (!container) return;

  const search = document.getElementById('gallery-search');
  const terms = (search?.value ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  const items = appState.gallery.filter(item => {
    const topicNames = [...galleryTopics]
      .filter(([, keywords]) => keywords.some(keyword => item.keywords?.includes(keyword)))
      .map(([name]) => name);
    const categories = [item.category, ...(item.categories ?? [])];
    if (filter !== 'all' && !categories.includes(filter) && !topicNames.includes(filter)) return false;
    const searchable = [...categories, ...topicNames, ...(item.keywords ?? [])].join(' ').toLowerCase();
    return terms.every(term => searchable.includes(term));
  });

  if (filter === 'all') {
    const isJingmei = item => item.category === '景美日常' || item.categories?.includes('景美日常');
    items.sort((first, second) => Number(Boolean(isJingmei(second))) - Number(Boolean(isJingmei(first))));
  }

  const cardsHtml = items.map(item => `
    <div class="gallery-card" data-id="${item.id}" onclick="openLightbox('${item.id}')">
      <div class="gallery-card-img-wrap">
        <img src="${item.image}" alt="${item.title ?? item.keywords.join("、")}" loading="lazy" />
        <span class="gallery-card-overlay"># ${item.category}</span>
      </div>
    </div>
  `).join('');

  const placeholderHtml = `
    <div class="gallery-card gallery-card-placeholder">
      <div class="placeholder-inner">
        <div class="placeholder-icon-wrap">
          <span class="placeholder-icon">🐇</span>
          <span class="placeholder-sparkle">✨</span>
        </div>
        <h4 class="placeholder-title">更多回憶・整理中</h4>
        <p class="placeholder-en">More Photos Updating...</p>
        <p class="placeholder-desc">十載春秋的點滴還有好多好多陸續上傳中，敬請期待 🌸</p>
        <div class="placeholder-pill">Coming Soon</div>
      </div>
    </div>
  `;

  container.innerHTML = terms.length
    ? (cardsHtml || '<p class="gallery-search-empty" role="status">找不到符合的回憶。</p>')
    : cardsHtml + placeholderHtml;
}

function setupSiteNavigation() {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.getElementById('site-nav');
  if (!toggle || !links) return;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const close = () => toggle.setAttribute('aria-expanded', 'false');

  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(!isOpen()));
  });
  links.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
  document.addEventListener('click', (event) => {
    if (isOpen() && !toggle.contains(event.target) && !links.contains(event.target)) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      close();
      toggle.focus();
    }
  });
  window.matchMedia('(max-width: 860px)').addEventListener('change', close);
}

// Gallery Filter Buttons Setup
function setupGalleryFilters() {
  const filters = document.querySelector('.gallery-filters');
  if (!filters) return;

  const photoCount = document.getElementById('gallery-photo-count');
  if (photoCount) {
    const total = appState.gallery.filter(item => item.image).length;
    photoCount.textContent = `目前共有 ${total} 張照片`;
  }

  const categories = new Set(appState.gallery.flatMap(item => [item.category, ...(item.categories ?? [])]));
  for (const category of new Set([...categories, ...galleryTopics.keys()])) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-btn';
    button.dataset.filter = category;
    button.textContent = category;
    filters.append(button);
  }
  document.getElementById('gallery-search')?.addEventListener('input', () => {
    renderGallery(appState.currentFilter);
  });
  const buttons = filters.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      appState.currentFilter = cat;
      renderGallery(cat);
    });
  });
}

// Lightbox Logic
function openLightbox(id) {
  const item = appState.gallery.find(i => i.id === id);
  if (!item) return;

  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const title = document.getElementById('lightbox-title');
  const caption = document.getElementById('lightbox-caption');

  img.src = item.image;
  img.alt = item.title ?? item.keywords.join("、");
  title.textContent = item.title ?? "";
  caption.textContent = item.caption ?? "";

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function openCustomLightbox(src, title, caption) {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const captionEl = document.getElementById('lightbox-caption');
  if (!modal || !img) return;

  img.src = src;
  img.alt = title;
  if (titleEl) titleEl.textContent = title;
  if (captionEl) captionEl.textContent = caption;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Tribute Counter & Particle Animation
function updateTributeCounts() {
  const starEl = document.getElementById('star-count');
  const cherryEl = document.getElementById('cherry-count');
  if (starEl) starEl.textContent = appState.starCount;
  if (cherryEl) cherryEl.textContent = appState.cherryCount;
}

function spawnFloatingIcon(symbol, originX) {
  const container = document.getElementById('floating-fx');
  if (!container) return;

  const icon = document.createElement('div');
  icon.className = 'floating-icon';
  icon.textContent = symbol;
  icon.style.left = `${originX || (Math.random() * 80 + 10)}%`;
  icon.style.fontSize = `${Math.random() * 16 + 24}px`;

  container.appendChild(icon);
  setTimeout(() => {
    icon.remove();
  }, 2800);
}

function giveStar(event) {
  appState.starCount += 1;
  localStorage.setItem('bunny_stars', appState.starCount);
  updateTributeCounts();

  const xPercent = event ? (event.clientX / window.innerWidth) * 100 : 50;
  spawnFloatingIcon('⭐️', xPercent);
  spawnFloatingIcon('✨', xPercent + (Math.random() * 6 - 3));
}

function giveCherry(event) {
  appState.cherryCount += 1;
  localStorage.setItem('bunny_cherries', appState.cherryCount);
  updateTributeCounts();

  const xPercent = event ? (event.clientX / window.innerWidth) * 100 : 50;
  spawnFloatingIcon('🍒', xPercent);
  spawnFloatingIcon('🌸', xPercent + (Math.random() * 6 - 3));
}

// Render Games Hub
function renderGames() {
  const container = document.getElementById('games-grid');
  if (!container) return;

  const cardsHtml = appState.games.map(game => `
    <div class="game-card" data-id="${game.id}" onclick="openGameModal('${game.id}')">
      <div class="game-card-cover-wrap">
        <img src="${game.cover}" alt="${game.title}" loading="lazy" />
      </div>
      <div class="game-card-body">
        <h3 class="game-card-title">${game.title}</h3>
        ${game.subtitle ? `<p class="game-card-subtitle">${game.subtitle}</p>` : ''}
        <p class="game-card-desc">${game.description}</p>
        <button class="game-play-btn" type="button">
          <span>🎮 進入遊戲</span>
        </button>
      </div>
    </div>
  `).join('');

  const placeholderHtml = `
    <div class="game-card gallery-card-placeholder game-card-placeholder">
      <div class="placeholder-inner">
        <div class="placeholder-icon-wrap">
          <span class="placeholder-icon">🐇</span>
          <span class="placeholder-sparkle">✨</span>
        </div>
        <h4 class="placeholder-title">更多內容・製作中</h4>
        <p class="placeholder-en">More Games Coming Soon...</p>
        <p class="placeholder-desc">更多屬於小比的趣味小遊戲<br>正在持續構思與開發中，敬請期待 🌸</p>
        <div class="placeholder-pill">Coming Soon</div>
      </div>
    </div>
  `;

  container.innerHTML = cardsHtml + placeholderHtml;
}

function openGameModal(id) {
  const game = appState.games.find(g => g.id === id);
  if (!game) return;

  const modal = document.getElementById('game-fullscreen-modal');
  const titleEl = document.getElementById('game-fullscreen-title');
  const hintEl = document.getElementById('game-fullscreen-hint');
  const iframe = document.getElementById('game-fullscreen-iframe');
  if (!modal || !iframe) return;

  if (titleEl) titleEl.textContent = game.title;
  if (hintEl) {
    hintEl.textContent = game.controlsHint || '⌨️ 請依遊戲內提示操作 ｜ 點擊右側按鈕返回互動專區';
  }
  iframe.src = game.url;

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    try { iframe.focus(); } catch (e) {}
  }, 150);
}

function closeGameModal() {
  const modal = document.getElementById('game-fullscreen-modal');
  const iframe = document.getElementById('game-fullscreen-iframe');
  if (!modal) return;

  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }

  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  if (iframe) iframe.src = '';
  document.body.style.overflow = '';
}

function toggleNativeFullscreen() {
  const modal = document.getElementById('game-fullscreen-modal');
  if (!modal) return;

  if (!document.fullscreenElement) {
    if (modal.requestFullscreen) {
      modal.requestFullscreen().catch(() => {});
    }
  } else if (document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  setupSiteNavigation();
  await loadData();
  renderProfile();
  renderTimeline();
  renderGallery();
  renderGames();
  setupGalleryFilters();

  // Tribute buttons event
  const btnStar = document.getElementById('btn-give-star');
  const btnCherry = document.getElementById('btn-give-cherry');
  if (btnStar) btnStar.addEventListener('click', giveStar);
  if (btnCherry) btnCherry.addEventListener('click', giveCherry);

  // Lightbox close events
  const modal = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
  }

  // Game fullscreen modal events
  const gameCloseBtn = document.getElementById('game-fullscreen-close-btn');
  const gameFsBtn = document.getElementById('game-native-fullscreen-btn');
  if (gameCloseBtn) gameCloseBtn.addEventListener('click', closeGameModal);
  if (gameFsBtn) gameFsBtn.addEventListener('click', toggleNativeFullscreen);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeGameModal();
    }
  });

  // Back to top
  const btnTop = document.getElementById('back-to-top-btn');
  if (btnTop) {
    btnTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
