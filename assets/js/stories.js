const stories = [
  {
    "title": "大自然中尋找比",
    "published": "2026-12-19",
    "paragraphs": [
      "小比離開後，我看了一本叫做《與兔子雲：忍不住想你的時候》的書，這本書在描述失去後的想念，把生活中所有事物都加上了兔子的身影，有兔子雲、水滴兔、花花兔……當我想兔的時候，每個東西都是兔。於是我們也試著找找看，然後我在韓國的天空找到了小比雲；在花蓮七星潭，拼出了小比石。"
    ],
    "photos": [
      {
        "src": "assets/images/stories/2-1.webp",
        "caption": "《與兔子雲：忍不住想你的時候》"
      },
      {
        "src": "assets/images/stories/2-2.jpg",
        "caption": "韓國天空的小比雲"
      },
      {
        "src": "assets/images/stories/2-3.jpg",
        "caption": "花蓮七星潭的小比石"
      }
    ]
  },
  {
    "title": "好多好多名字",
    "published": "2026-12-18",
    "paragraphs": [
      "每次跟別人介紹我的兔子的時候，都好害怕對方問我「牠叫什麼名字？」因為我總是亂叫，牠有好幾個名字。小比則是最後一個，也是使用最久的一個。當初一開始，其實我想叫牠「灰澄」，但媽媽說像「灰塵」感覺髒髒的不好，所以就放棄這個名字。然後莫名地開始叫牠「咪米」，正名「王小咪」。「小咪」也叫了一段時間(媽媽到現在還是叫牠王小咪)，後來開始變成「阿咪」，再然後是「兔子毛小姐」因為我高中的時候熱衷於幫東西加上先生小姐，鉛筆先生、手機小姐之類的。後來變成了「小毛」，也是韓文名「소모(somo)」的來源。叫著叫著變成「兔子」、「小兔子」，然後英文「Rabbit」然後「瑞比」，接著「比」，一直到現在的「小比」。就是這樣很多名字，所以在跟別人介紹時，我都說我的兔子。呵"
    ],
    "photos": [
      {
        "src": "assets/images/stories/1.jpg",
        "caption": "咪米"
      },
      {
        "src": "assets/images/stories/2.jpg",
        "caption": "小咪"
      },
      {
        "src": "assets/images/stories/3.jpg",
        "caption": "阿咪"
      },
      {
        "src": "assets/images/stories/4.jpg",
        "caption": "兔子毛小姐"
      },
      {
        "src": "assets/images/stories/5.jpg",
        "caption": "小毛"
      },
      {
        "src": "assets/images/stories/6.jpg",
        "caption": "瑞比"
      },
      {
        "src": "assets/images/stories/7.jpg",
        "caption": "小比"
      }
    ]
  }
];

const storyList = document.getElementById("story-list");
stories.sort((first, second) => first.published.localeCompare(second.published));

for (const [position, story] of stories.entries()) {
  const card = document.createElement("article");
  card.className = "story-postcard";

  const photos = document.createElement("div");
  photos.className = "story-photos";
  if (story.photos.length <= 2) photos.classList.add("story-photos-fit");
  if (story.photos.length > 2) {
    photos.tabIndex = 0;
    photos.setAttribute("role", "region");
    photos.setAttribute("aria-label", story.title + "的照片");
  }
  for (const photo of story.photos) {
    const figure = document.createElement("figure");
    figure.className = "story-photo";
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.caption || "小比";
    image.loading = "lazy";
    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;
    figure.append(image, caption);
    photos.append(figure);
  }
  const content = document.createElement("div");
  content.className = "story-copy";
  const title = document.createElement("h2");
  title.textContent = story.title;
  content.append(title);

  const body = document.createElement("div");
  body.className = "story-text";
  body.tabIndex = 0;
  body.setAttribute("aria-label", story.title + "正文");
  body.id = "story-text-" + position;
  appendParagraphs(body, story.paragraphs);
  content.append(body);

  card.append(photos, content);
  storyList.append(card);
}

function appendParagraphs(container, paragraphs) {
  for (const paragraph of paragraphs) {
    const text = document.createElement("p");
    text.textContent = paragraph;
    container.append(text);
  }
}