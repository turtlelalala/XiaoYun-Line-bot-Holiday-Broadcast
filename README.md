# 小雲的校曆與假日預覽

列出台北時間**今天和未來 31 天**的台灣假日與台大校務日程。只讀公開資料，不需要個人日期、收件名單或金鑰，也不會傳送 LINE 訊息。

[小雲主程式](https://github.com/turtlelalala/XiaoYun-Line-bot) · [天氣預覽](https://github.com/turtlelalala/XiaoYun-Line-bot-Daily-Broadcast) · **校曆與假日預覽** · [早報備援](https://github.com/turtlelalala/XiaoYun-Line-bot-Pusher)

## 跨日活動怎麼列

假設今天是 2026 年 12 月 22 日，則 [preview.mjs](preview.mjs) 會輸出以下內容。

```text
2026-12-22 期末考週
2026-12-25 行憲紀念日
2026-12-28 彈性週，可能有補課或考試、寒假
2027-01-01 元旦
```

- **今天**一定顯示。期末考週已經開始，今天仍在進行，所以第一行看得到它。
- **未來 31 天**只列假日與活動起始日。跨年照常計算，寒假不會每天重複出現。
- **同一天有多筆**就合成一行。12 月 28 日同時開始彈性週和寒假，仍可能有補課或考試。

## 如何執行

[GitHub Actions](.github/workflows/holiday_broadcast.yml) 在推送或手動執行時，取用主程式的[固定版 calendar.mjs][calendar]。在 Actions 的 `Preview public content only` 步驟可見結果。

若要在本機確認，先進入本庫根目錄並備妥 Git 和 Node.js 24。首次下載需要網路和一個沒有 `core/` 的工作副本。下列指令會讀取 workflow 指定的版本。

```sh
ref=$(awk '$1 == "ref:" {print $2}' .github/workflows/holiday_broadcast.yml) &&
git clone --no-checkout https://github.com/turtlelalala/XiaoYun-Line-bot.git core &&
git -C core checkout --detach "$ref" &&
node preview.mjs
```

之後可離線執行 `node preview.mjs`。想檢查日期邊界可執行 `node --test core/test/calendar.test.mjs`。不需要安裝 npm 套件，請勿提交本機的 `core/`。

## 資料從哪裡來

```mermaid
flowchart TD
    A["台北日期"] --> B["day · 今天的假日和進行中活動"]
    A --> C["upcoming · 明天至第 31 天"]
    C --> D["只留下假日和活動起始日"]
    B --> E["按日期輸出，同日合成一行"]
    D --> E
```

目前收錄[台大 115 學年度](https://m.ntu.edu.tw/service/calendar/v30/calendar.html)教學重點與[政府辦公日曆](https://www.dgpa.gov.tw/information?pid=12983&uid=41)的 2026、2027 年假日。各科安排請以授課老師公告為準。資料隨程式版本更新，超出收錄範圍時請回原始公告確認。

若缺少一筆活動，先看是否在 31 天內、是否已開始，再核對[核心資料][calendar]。主程式更新校曆後，需同步調整本庫 workflow 的 `ref` 與本文的核心資料連結。節日提醒由 Worker 和早報備援併入主收件人的早報。

[calendar]: https://github.com/turtlelalala/XiaoYun-Line-bot/blob/61d81798f0e04626d33ddc97a3ed55b766ae41bb/src/calendar.mjs
