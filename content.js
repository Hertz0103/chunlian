/* =====================================================================
   春聯許願池：表單設定檔
   ---------------------------------------------------------------------
   網站上所有的字、題目、選項、分頁都在這個檔案。
   在 GitHub 打開這個檔案 → 點右上角鉛筆 ✏️ → 修改 → 按「Commit changes」，
   大約 30 秒後網站自動更新。

   修改規則：
   1. 只改引號 " " 裡面的字，引號本身不要刪。
   2. 每一行最後的逗號 , 不要刪。
   3. 想換行就打 <br>
   4. {名字} 會自動換成填表人的名字。
   5. 改壞了不用怕，GitHub 有歷史紀錄，可以還原。

   題目類型 type：
     "text"     短文字
     "textarea" 長文字
     "single"   單選
     "multi"    複選
   required: true 代表必填，拿掉或改成 false 就是選填。
   圖示 icon 可用：couplet（對聯）doufang（斗方）custom（毛筆）
                  yes（禮物）no（信封）fun（搞怪）
   ===================================================================== */

const CONTENT = {

  /* Google 試算表網址：把結尾是 /exec 的網址貼在引號裡 */
  sheetUrl: "https://script.google.com/macros/s/AKfycbwbnNqsL6W3z6pXYz5UqRrGknP09Y3woXu_yE6WBViM6dT2FJsCY-US0JMVBrMEV1kJ/exec",

  /* ── 封面 ── */
  form: {
    title: "春聯許願池｜2027",
    intro: "今年想自己動手寫春聯！<br>也想趁這個機會，謝謝平常互相 Cover、互相幫忙、一起度過各種日常的你。<br><br>想送你一份手寫的新年小禮物，想要什麼樣的春聯，都可以在這裡許願。<br>免費、免回禮，沒有需要也完全 OK！",
    startButton: "開始許願",
    footer: "一筆一畫，寫給你",
    brand: "春聯許願池",          /* 左上角的標題 */
  },

  /* ── 互動小功能 1：點封面的小羊，牠會說一句話 ── */
  sheepLines: [
    "咩～新年快樂！",
    "今年也要好好吃飯喔",
    "偷偷說，毛筆已經在熱身了",
    "許個願吧，我幫你記下來",
    "準時下班，咩！",
    "多點幾下也沒關係，我不會累",
  ],

  /* ── 互動小功能 2：送出後可以抽一支新年籤 ──
     想加籤就複製一整行 { level: "...", title: "...", text: "..." }, 貼在下面 */
  fortune: {
    button: "抽一支新年籤",
    again: "再抽一次",
    shaking: "搖啊搖…",
    sticks: [
      { level: "上上籤", title: "準時下班籤", text: "今年每天都能準點打卡，晚餐熱騰騰。" },
      { level: "上上籤", title: "荷包滿滿籤", text: "發票會中、紅包變厚，錢包不再瘦巴巴。" },
      { level: "大吉",   title: "好眠籤",     text: "一覺到天亮，鬧鐘響之前就自然醒。" },
      { level: "大吉",   title: "貴人籤",     text: "身邊的人都很罩，需要幫忙時總有人 Cover 你。" },
      { level: "中吉",   title: "情緒穩定籤", text: "遇到鳥事也能深呼吸，三秒後繼續美美的。" },
      { level: "大吉",   title: "桃花籤",     text: "好感度上升中，記得多出門走走。" },
      { level: "上上籤", title: "健康籤",     text: "感冒不上身，體力滿格，爬樓梯不喘。" },
      { level: "小吉",   title: "小確幸籤",   text: "每週都會遇到一件讓你偷笑的小事。" },
      { level: "大吉",   title: "美食籤",     text: "今年吃到的都好吃，排隊名店不用排。" },
      { level: "上上籤", title: "全都要籤",   text: "小孩子才做選擇，2027 你全都會有。" },
    ],
  },

  /* ── 分頁與題目 ──
     選項裡的 next 決定選了之後要去哪一頁：
       寫分頁的 id（例如 "wish"）→ 跳到那一頁
       寫 "submit"               → 直接送出
     thanks 決定最後顯示哪一個感謝頁（A、B、C，對應最下面的 thanks） */
  pages: [
    {
      id: "hello",
      title: "打個招呼",
      questions: [
        {
          id: "name",
          type: "text",
          label: "你的名字是？",
          placeholder: "綽號也可以",
          required: true,
        },
        {
          id: "choice",
          type: "single",
          label: "今年想來點手寫春聯嗎？",
          required: true,
          options: [
            { text: "當然要！",               icon: "couplet", next: "pick",   thanks: "A" },
            { text: "給我一個驚喜", sub: "（交給我的靈感來決定）", icon: "yes", next: "wish", thanks: "B" },
            { text: "今年先不用，心意收到啦", icon: "no",      next: "submit", thanks: "C" },
          ],
        },
      ],
    },
    {
      id: "pick",
      title: "挑選你的春聯",
      questions: [
        {
          id: "style",
          type: "single",
          label: "想要哪一款？",
          required: true,
          options: [
            { text: "經典全套款", sub: "上聯、下聯、橫批", icon: "couplet" },
            { text: "單字極簡款", sub: "單字或複合字",     icon: "doufang" },
            { text: "單條春聯款", sub: "七字吉祥話",       icon: "custom" },
            { text: "搞怪創意款", sub: "準時下班、拒絕內耗", icon: "fun" },
          ],
        },
        {
          id: "wishText",
          type: "textarea",
          label: "有什麼想寫的嗎？大膽許願！",
          placeholder: "想要的字、句子都可以",
        },
        {
          id: "place",
          type: "textarea",
          label: "想貼在哪裡？",
          placeholder: "例如：家門口、辦公桌、房間門",
        },
      ],
    },
    {
      id: "wish",
      title: "新年願望",
      questions: [
        {
          id: "goals",
          type: "multi",
          label: "新的一年，最想解鎖什麼成就？",
          hint: "可複選",
          options: [
            { text: "財富自由" },
            { text: "身體健康、睡眠充足" },
            { text: "工作順利、準時下班" },
            { text: "情緒穩定、拒絕內耗" },
            { text: "感情順利、桃花盛開" },
            { text: "平安快樂、生活自在" },
            { text: "小孩子才做選擇，我全都要" },
            { text: "其他", other: true },   /* other: true → 選了會出現輸入框 */
          ],
          otherPlaceholder: "說說看是什麼成就",
        },
        {
          id: "message",
          type: "textarea",
          label: "還有什麼想跟我說的？",
          placeholder: "新年快樂！",
        },
      ],
    },
  ],

  /* ── 感謝頁 ── */
  thanks: {
    A: {
      title: "許願成功！",
      name: "{名字}",
      text: "謝謝你許下這個願望，我收到了！<br>接下來我會一筆一畫，慢慢寫給你，<br>寫好了再跟你說一聲。<br><br>願 2027 的你，平安順心，好事都來。",
    },
    B: {
      title: "神秘春聯盲盒，準備中！",
      name: "",
      text: "既然你選擇相信我的靈感，那就保留一點驚喜吧。<br>期待開箱！",
    },
    C: {
      title: "祝福已送達！",
      name: "",
      text: "春聯可以先不用，祝福照樣送給你。<br>謝謝你出現在我的日常裡，新的一年也要好好過生活。",
    },
  },

  /* ── 按鈕和提示 ── */
  buttons: {
    next: "下一頁 →",
    back: "← 上一頁",
    submit: "送出",
    sending: "送出中…",
    required: "這題要填喔",
    error: "送出失敗了，請再試一次",
    retry: "再試一次",
  },
};
