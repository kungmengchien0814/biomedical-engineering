# 人體規格書：醫學工程互動教材

把人體當成一台機器來讀的自學網站，寫給工程背景、準備念醫工所的人。有可以旋轉、點選的 3D 人體，還有心臟、神經、肌肉、呼吸、腎臟、關節受力、植入物材料和血流的互動模型，數字都在瀏覽器裡現場計算。手機優先、純靜態，不需要建置工具或後端。

網址：<https://kungmengchien.uk/biomedical-engineering/>

> 這是自學用的整理，不是系上的官方教材，也不能當醫療建議。

## 內容

| 章 | 科目 | 可以操作的東西 |
|---|---|---|
| 構造 | 解剖學 | 3D 骨骼、肌肉、內臟：點一下看中英文名稱和作用，按「考我」練習認骨頭或肌肉；三個切面、六種關節 |
| 心臟 | 生理學 | 調心率、收縮力、周邊阻力、回心血量，看壓力容積圖怎麼變 |
| 神經 | 生理學 | 調刺激電流和兩次刺激的間隔，找出閾值和不反應期 |
| 肌肉 | 生理學 | 拉長、縮短肌節，看粗細肌絲的重疊和出力；力和縮短速度的曲線，和直流馬達比較 |
| 呼吸 | 生理學 | 把肺當成 RC 電路的呼吸器模型：正常、ARDS、COPD；血氧飽和度曲線 |
| 腎臟 | 生理學 | 腎絲球三個壓力相減的過濾率；洗腎機的逆流和順流 |
| 回授 | 生理學 | 血壓、血糖、體溫的控制方塊圖 |
| 受力 | 生物力學 | 手肘的靜力平衡；做不同動作時髖關節承受的力 |
| 材料 | 生醫材料 | 換人工髖關節柄的材料和直徑，看骨頭分到多少力；生物相容性要評估的項目 |
| 血流 | 生物流體 | 血管變窄時的流量、各段血管的雷諾數 |
| 上市 | 醫工概論 | 設計管制流程、台灣的醫療器材分級、常見標準 |
| 字根 | 醫學英文 | 36 張字卡、各章詞彙表 |
| 自測 | 全部 | 73 題選擇題（可以混合，也可以選一章）、15 種數字隨機的計算題 |

## 模型的依據

| 模型 | 依據 |
|---|---|
| 心臟 | 左心循環的集總參數模型，方程式和參數取自 arXiv 2403.00177 附錄 A |
| 神經 | Hodgkin–Huxley 模型，方程式取自 Neuronal Dynamics 第 2 章 |
| 肌肉 | 肌節長度和力照 Gordon 等 1966 的青蛙肌纖維實驗；速度和力用希爾方程式，曲率常數 0.25 |
| 呼吸器 | 單一 RC 模型的穩態解，阻力和順應性用 Arnal 等 2018 的量測中位數 |
| 血氧曲線 | Severinghaus 1979 的公式 |
| 腎絲球 | 過濾係數乘淨過濾壓，壓力取 OpenStax 25.5 的數字 |
| 透析器 | 一維質傳，逆流和順流的解析解，K₀A 取 800 mL/min |
| 手肘 | OpenStax《College Physics 2e》9.6 節的例題 |
| 髖關節 | Bergmann 等人的體內量測，以體重的百分比表示 |
| 人工髖關節柄 | 柄和骨頭當成並聯彈簧，只算軸向 |
| 血管變窄 | 泊肅葉定律 |

都做了簡化，適合看趨勢，不能拿來判讀真人的數據。其他數字的出處寫在網頁每一章的最後。

## 檔案

| 位置 | 內容 |
|---|---|
| `index.html` | 課文、版面、樣式 |
| `js/data.js` | 部位說明、字卡、詞彙、選擇題、計算題 |
| `js/app.js` | 各章的互動、計算、讀書進度 |
| `js/viewer.js` | 3D 顯示（直接寫 WebGL，沒有用函式庫） |
| `model/` | 壓縮過的 3D 模型：`bones.json` 骨骼，`soft.json` 肌肉和心臟，`organs.json` 肺、橫膈、腎臟 |
| `css/font.css` | 標題字型，只收進標題用到的字 |
| `img/` | 課文裡的 3D 圖 |
| `tools/make-font.py` | 重做標題字型 |
| `og.png`、`favicon.svg`、`apple-touch-icon.png` | 分享預覽圖、分頁圖示、加到主畫面的圖示 |

## 改內容

- 改了標題或章名，要重做標題字型，不然新的字會變成一般黑體：

  ```
  pip install fonttools brotli
  python tools/make-font.py
  ```

- 改了 `css/`、`js/` 或 `model/`，把 `index.html` 裡的 `?v=20261225-4` 全部換成新的日期，瀏覽器才會抓新檔。推上去、等 GitHub Pages 部署完，再打開網站：太早打開新版本號的網址，Cloudflare 會把舊檔存成新的，要再換一次號碼。
- 讀書進度存在瀏覽器（localStorage key `biomedical-engineering-v1`），用章節代號和英文單字記錄。改這兩樣會讓讀者的舊紀錄對不上。

## 本機預覽

在這個 repo 的資料夾裡執行：

```
python -m http.server 8970 --bind 127.0.0.1
```

再打開 <http://127.0.0.1:8970/>。直接點兩下 `index.html` 也看得到課文，但瀏覽器不讓本機檔案載入 3D 模型，只會顯示靜態圖。

## 來源與授權

- **3D 模型**（`model/`、`img/`、`og.png`）：BodyParts3D, © The Database Center for Life Science licensed under [CC Attribution 4.0 International](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)。檔案取自 [Kevin-Mattheus-Moerman/BodyParts3D](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D)，那裡標示 [CC BY-SA 2.1 日本](https://creativecommons.org/licenses/by-sa/2.1/jp/)，所以這裡改過的模型和圖也用 CC BY-SA 2.1 日本分享。改動：簡化網格、合併部位、依厚度上肌腱的顏色、移除腹外斜肌前方的腱膜；手臂彎曲和人工髖關節是另外擺的示意圖。
- **標題字型**（`css/font.css`）：WDXL Lubrifont TC 和 Barlow Condensed，都是 SIL Open Font License 1.1，全文在 `licenses/`。
