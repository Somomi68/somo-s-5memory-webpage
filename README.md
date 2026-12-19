# 灰白兔子 ｜ The Grey & White Bunny 🐰

> **"Small paws, endless love, forever home."**  
> *「小小的腳爪，無盡的愛，永恆的家。」*

---

## 📖 專案簡介 (About The Project)

這是一座專門為毛孩「**小比**」打造的線上回憶紀念網站。

自 2015 年初夏裝在小紙盒裡踏進家門，到 2025 年冬日化作夜空中的繁星，整整 **10 年又 6 個月（3,800 多個日子）** 的時光裡，她用安靜的眼神、柔軟的白圍巾、最愛的櫻桃，以及隨時融化在地板上的放鬆姿態，填滿了我們生命中最溫柔的角落。

本專案的核心願景是打造一個**永恆、純粹且溫暖的線上星空花園**，不隨時間褪色，讓家人與親友無論身在何處，都能隨時走進這個空間，重溫與灰白兔子共度的每個珍貴瞬間。

---

## 🌟 網站特色 (Key Features)

- 🌾 **溫暖治癒美學**：以燕麥米白、柔和大自然與大地色調為主軸，拋棄冰冷的純黑白與繁瑣介面，營造如同午後暖陽灑在地板般的安心氛圍。
- 🏛️ **清爽多分頁架構**：
  - **首頁（關於這隻兔）**：精選頭像光環、十載紀念年份、經典英文金句、基本檔案室，以及「點亮星光 ⭐️」與「獻上一顆櫻桃 🍒」的互動計數動效。
  - **時光軌跡 (`timeline.html`)**：記錄從初夏相遇、十年朝夕相伴到彩虹橋約定的大事記時間軸，照片框經專屬比例校正，完整呈現主體。
  - **回憶寫真館 (`gallery.html`)**：支援分類篩選（日常寫真、放鬆萌態、撒嬌搞笑、生活點滴）與全螢幕大圖燈箱 (Lightbox)，並設有「更多回憶整理中 🐇」的預告卡片。
  - **互動專區 (`game.html`)**：收錄《小比的記憶花園》與《接水果大作戰》，可查看封面、簡介及操作提示，並在站內遊戲視窗遊玩。遊戲由各自的 GitHub Pages 網站提供。
- 📦 **資料與視圖分離 (Data-Driven)**：小比檔案、時間軸、相簿及遊戲卡片由 `data/*.json` 集中管理。瀏覽器阻擋本機 JSON 載入時，網站會使用 `assets/js/main.js` 內的備援資料。
- 🌐 **零成本永久託管**：100% 純原生靜態網頁（HTML5/CSS3/Vanilla JS），免伺服器後端，完全相容 GitHub Pages 免費全球託管。

---

## 📂 目錄結構

```text
寵物回憶網站/
├── index.html                 # 網站首頁（開場 + 小兔檔案室）
├── timeline.html              # 時光軌跡獨立分頁
├── gallery.html               # 回憶寫真館獨立分頁
├── game.html                  # 互動專區
├── README.md                  # 專案操作說明（本文件）
├── .gitignore                 # Git 忽略檔案清單
├── data/                      # 內容資料庫
│   ├── profile.json           # 小比基本資料與封面標語
│   ├── timeline.json          # 時間軸重要里程碑
│   ├── gallery.json           # 相簿照片、分類與短評
│   └── games.json             # 遊戲封面、網址與操作提示
├── assets/                    # 靜態資源
│   ├── css/style.css          # 全域樣式表
│   ├── js/main.js             # 動態渲染與互動邏輯
│   └── images/                # 優化後的網站圖片
│       ├── profile/           # 頭像與橫幅照片
│       ├── gallery/           # 寫真館相片
│       ├── timeline/          # 時間軸相片
│       └── games/             # 遊戲封面
```

---

## 🚀 如何在電腦上預覽

本專案支援**開箱即用**：
- **方式一（最簡單）**：直接在檔案總管中雙擊 `index.html`，即可預覽。若瀏覽器使用備援資料，請以方式二確認 JSON 的最新內容。
- **方式二（靜態伺服器，可獲取最佳動態載入效果）**：
  如果你電腦有安裝 Python 或 Node.js，可以在本資料夾開啟終端機執行：
  ```bash
  # 使用 Python
  python -m http.server 8000
  # 或使用 npx
  npx serve .
  ```
  接著在瀏覽器打開 `http://localhost:8000` 即可。

---

## 🌐 如何發布至 GitHub Pages 供所有人線上瀏覽

### 第一步：初始化並提交 Git
在專案根目錄開啟 PowerShell 或終端機，執行：
```bash
git init
git add .
git commit -m "feat: initial release of grey and white bunny memorial website"
```

### 第二步：建立 GitHub 儲存庫並推播
1. 前往 [GitHub.com](https://github.com) 登入您的帳號，點選右上角 **New repository**。
2. Repository name 可以填寫 `grey-white-bunny` 或 `pet-memorial`，建議設定為 **Public（公開）**。
3. 建立後，在終端機中執行 GitHub 提示的推播指令（將 `<your-username>` 替換為您的 GitHub 帳號）：
   ```bash
   git remote add origin https://github.com/<your-username>/grey-white-bunny.git
   git branch -M main
   git push -u origin main
   ```

### 第三步：啟用 GitHub Pages（免費上線）
1. 進入您剛建立的 GitHub 倉庫頁面，點選上方的 **Settings**（設定）。
2. 在左側側邊欄點選 **Pages**。
3. 在 **Build and deployment** > **Branch** 下拉選單中：
   - 分支選擇 `main`
   - 資料夾選擇 `/(root)`
   - 點選 **Save** 儲存。
4. 稍等約 1～2 分鐘重新整理頁面，頂部就會出現綠色標籤與您專屬的公開網址：
   `https://<your-username>.github.io/grey-white-bunny/`
5. 現在您可以將這個網址分享給任何家人朋友，隨時隨地開啟回顧小比的美好時光！

---

## ✍️ 日後如何新增更多照片與回憶

1. **新增照片**：將新照片轉換為英文命名（例如 `gallery-12.jpg`），放進 `assets/images/gallery/`。
2. **登錄相簿**：打開 `data/gallery.json`，在陣列中加入一筆新資料，儲存後重新推播至 GitHub 即可：
   ```json
   {
     "id": "gal-12",
     "title": "新相片標題",
     "date": "2023-05-20",
     "category": "日常寫真",
     "image": "assets/images/gallery/gallery-12.jpg",
     "caption": "記錄當時的心情與小比的可愛模樣。"
   }
   ```

## 內容維護

| 想更新的內容 | 資料檔 | 素材位置 |
| --- | --- | --- |
| 小比檔案、日期、喜好與雙語標語 | `data/profile.json` | `assets/images/profile/` |
| 時光軌跡的年份、日期、故事與標籤 | `data/timeline.json` | `assets/images/timeline/` |
| 寫真館的分類、照片與短評 | `data/gallery.json` | `assets/images/gallery/` |
| 互動專區的標題、遊戲網址、簡介與操作提示 | `data/games.json` | `assets/images/games/` |

更新資料後，同步整理 `assets/js/main.js` 的對應備援內容，以便直接開啟本機 HTML 時也能看到最新版本。首頁的星光與櫻桃計數由各瀏覽器的本機儲存空間個別記錄。互動專區需連線才能載入外部遊戲。

