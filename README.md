# 小雲的校曆與假日預覽

推送程式碼或手動執行 GitHub Actions 時，列出今天和未來 31 天收錄的台灣假日及台大校務日程。日期按台北時間，跨日活動只列起始日。當天另列進行中的活動。

資料取自主程式的 [calendar.mjs](https://github.com/turtlelalala/XiaoYun-Line-bot/tree/e7b2ce507aad3ae950db9812f752b40918387e4b/src)。收錄[台大 115 學年度](https://m.ntu.edu.tw/service/calendar/v30/calendar.html)的教學重點及[政府辦公日曆](https://www.dgpa.gov.tw/information?pid=12983&uid=41)的 2026、2027 年假日。個別課程以老師公告為準。

這個預覽不讀個人日期、名單或金鑰，也沒有發送權限。節日提醒只由 Worker 和[早報備援庫](https://github.com/turtlelalala/XiaoYun-Line-bot-Pusher)併入主收件人的早報。主程式校曆更新後，同步更新 workflow 版本與上方連結。將固定版本放在 core 目錄，使用 Node 24 執行 `node preview.mjs`。
