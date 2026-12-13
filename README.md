# 栩安的程式練習簿

使用 React 和 Vite 製作的繁體中文個人部落格，程式練習分為迴圈、vector 和 APCS 三個分類。

## 開始使用

```bash
npm install
npm run dev
```

建立正式版：

```bash
npm run build
npm run preview
```

## 新增練習題

每一道題目使用一個獨立的 `.js` 檔案，依分類放在對應的資料夾：

- 迴圈：`src/data/practice/loops/`
- vector：`src/data/practice/vector/`
- APCS：`src/data/practice/apcs/`

新增題目的步驟：

1. 複製 `src/data/practice/loops/001-sum.js` 到對應分類的資料夾。
2. 為新檔案取一個不重複的名稱，例如 `002-example.js`；請保留 `.js` 副檔名。
3. 開啟新檔案，修改題目名稱、題目敘述、範例輸入、範例輸出和完整程式碼。
4. 存檔後，網站會根據資料夾自動分類，不需要修改其他檔案。

檔案格式如下：

```js
export default {
  title: "題目名稱",
  statement: `在這裡寫題目敘述。
可以換行。`,
  sampleInput: `在這裡寫範例輸入`,
  sampleOutput: `在這裡寫範例輸出`,
  code: `在這裡貼上完整程式碼`,
};
```

- `title`、`statement`、`sampleInput`、`sampleOutput` 和 `code` 分別填入題目名稱、題目敘述、範例輸入、範例輸出與完整程式碼。
- 題目依分類順序，再依檔名排序；可使用 `001`、`002` 等編號控制順序。
- 反引號（`` ` ``）、反斜線（`\`）或 `${` 出現在內容中時，請在前面加上反斜線，例如 `` \` ``、`\\`、`\${`。
- 存檔後，開發伺服器會自動更新；已發布的網站則需要重新建置並發布。

## 自訂其他內容

- 在 `src/pages/HomePage.jsx`、`src/pages/AboutPage.jsx` 更新首頁與自我介紹。
- 在 `src/components/ProfilePhoto.jsx` 將照片網址換成自己的照片。
- 在 `src/styles.css` 調整版面、顏色與字體。

目前照片使用 Unsplash 範例圖片；正式發布前請換成自己的照片，並確認圖片的使用授權。
