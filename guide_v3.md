# Prompt cho Claude Code — Investigation Minh Game

Paste toàn bộ nội dung này vào Claude Code.

---

Tạo React + Vite + Tailwind CSS project tên "investigation-minh".
True crime investigation board game. Người chơi đóng vai ANH/CHỊ của Minh.
Nội dung bám sát môn Chủ nghĩa Mác-Lênin — Tôn giáo trong thời kỳ quá độ.

## SETUP

- React 18 + Vite + Tailwind CSS
- Framer Motion cho animation
- @dnd-kit/core + @dnd-kit/sortable cho drag-and-drop
- Web Audio API synthesize âm thanh, không dùng file .mp3
- Client-side only
- Chạy: npm install && npm run dev

## FOLDER STRUCTURE

```
investigation-minh/
├── src/
│   ├── components/
│   │   ├── Intro.jsx
│   │   ├── Board.jsx
│   │   ├── EvidenceCard.jsx
│   │   ├── FileViewer.jsx
│   │   ├── ConnectionLine.jsx
│   │   ├── StampOverlay.jsx
│   │   ├── Phase1.jsx
│   │   ├── Phase2.jsx
│   │   ├── Phase3.jsx
│   │   ├── Phase4.jsx
│   │   ├── Ending.jsx
│   │   └── Timer.jsx
│   ├── hooks/
│   │   ├── useAudio.js
│   │   └── useGameState.js
│   ├── data/
│   │   └── gameData.js
│   ├── App.jsx
│   └── main.jsx
```

## GLOBAL GAME STATE (useGameState.js)

useReducer:
```js
{
  currentPhase: 'intro',        // intro | phase1 | phase2 | phase3 | phase4 | ending
  openedCards: [],
  phase1Answer: null,
  phase2Result: {},
  phase3Result: {},
  phase4Order: [],
  attempts: { p1:0, p2:0, p3:0, p4:0 },
  stamps: [],                   // ['p1','p2','p3','p4']
  timeLeft: 900,
  timerRunning: false,
  activeFile: null,
  connections: [],
  trustScore: 0                 // 0-100, ẩn khỏi UI
}
```

## LAYOUT CHÍNH (Board.jsx)

Full viewport, nền #0d0d0d, font 'Share Tech Mono' fallback 'Courier New'

Header 48px:
- Trái: "CLASSIFIED — VỤ ÁN: ÁSGTT-2024 — ANH/CHỊ CỦA MINH"
  font Courier New, màu #ff3333
- Giữa: tên phase hiện tại
- Phải: Timer đếm ngược + nút mute

Main layout 2 cột:
- Trái 60%: CORK BOARD
  background: #8B6914 CSS noise texture
  border: 8px solid #5c4008
  EvidenceCards absolute positioned theo %
  SVG layer cho ConnectionLines

- Phải 40%: FILE VIEWER
  background: #0a0a0a
  border-left: 1px solid #333
  Placeholder khi chưa có file: "Nhấp vào bằng chứng để xem"

## EVIDENCE CARD (EvidenceCard.jsx)

Style polaroid/torn paper ghim lên cork board:
- background: #f5e6c8
- rotation: random -8 đến +8deg (seed by id)
- pin ::before màu đỏ top center
- hover: scale(1.05), glow vàng, cursor pointer
- active: outline 2px solid #ffd700
- locked: grayscale + opacity 0.4, cursor not-allowed
- explored: opacity giảm nhẹ, không pulse

## FILE VIEWER (FileViewer.jsx)

Font Courier New. Render như classified document:
- Header: "── CLASSIFIED ──" + mã hồ sơ + ngày
- Render theo type:
  - diary → entries có date prefix, handwriting feel
  - chat → bubble UI messenger giả lập
  - bank → table rows, số tiền màu đỏ đậm
  - law → document format với điều khoản highlight
  - profile → ID card / wanted poster layout
  - browser → giả lập Chrome URL bar + search results
- Footer: "── HẾT HỒ SƠ ──"
- Transition: framer motion fadeIn 0.3s

## CONNECTION LINE (ConnectionLine.jsx)

SVG absolute overlay, pointer-events none
- Bezier curve đỏ #cc0000, strokeWidth 2
- strokeDasharray animate draw khi xuất hiện
- Đầu đường: small circle 3px

## STAMP OVERLAY (StampOverlay.jsx)

Khi unlock phase:
- Overlay semi-transparent đè lên board
- Stamp giữa màn hình, rotation -15deg
- scale animation: 0 → 1.3 → 1.0 bounce (framer motion)
- Stamps và màu:
  - "ĐÃ HIỂU" → #00cc44
  - "BẪY ĐÃ LỘ" → #ff6600
  - "ĐÃ HIỂU LUẬT" → #ffaa00
  - "CASE CLOSED" → #cc0000
- Duration 1.8s rồi fade out
- Sound: thud + click cùng lúc

## AUDIO (useAudio.js)

Lazy init AudioContext sau user gesture đầu tiên.

Synthesize:
- ambient: pink noise gain 0.04 loop liên tục
- paperRustle: white noise 0.15s highpass 2000Hz → khi click card
- typewriter: square 1200Hz 0.03s × 3 lần cách 80ms → khi file render
- correct: C5→E5→G5 sine 0.25s/nốt gain 0.35
- wrong: G3→C3 sawtooth 0.4s gain 0.3
- stamp: thud sine 80Hz→40Hz 0.2s + click 2000Hz 0.05s cùng lúc
- caseClose: chord C3+G3+C4 sine 2s fadeout gain 0.4
- knock: 3 tiếng gõ ngắn sine 200Hz 0.1s cách nhau 200ms

---

## SCENE INTRO (Intro.jsx)

Nội dung bài: Giới thiệu tình huống

Full black, font Courier New màu #ff3333
Typewriter effect từng dòng, delay 1.8s:

```
"12:47 SA."
""
"Em trai bạn — Minh, 21 tuổi —"
"vừa chuyển 3.200.000đ cho một người lạ trên mạng."
""
"Em nói đó là 'tín ngưỡng truyền thống'."
"Em nói không ai có quyền can thiệp."
""
"━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
""
"Bạn có đến gặp em không?"
```

Sau dòng cuối → 1 nút duy nhất:
- "[ CÓ — ĐI VÀO PHÒNG MINH ]"
- border #ff3333, hover bg #ff3333 text đen
- Click → start timer + fade black → Phase 1

---

## PHASE 1 — "HIỂU EM" (Phase1.jsx)

**Nội dung bài: Mục 1a — Bản chất, nguồn gốc, tính chất tôn giáo**
**Câu hỏi trọng tâm: Vì sao người trẻ có học thức vẫn dễ sa vào?**

Header: "PHASE 1/4 — HIỂU EM: VÌ SAO MINH SA VÀO?"

### 5 EvidenceCards (vị trí % trên cork board)

[📔 NHẬT KÝ] top:15% left:8% — unlocked ngay
[📱 ĐIỆN THOẠI] top:12% left:42% — unlocked ngay
[💊 LỌ THUỐC] top:52% left:22% — unlock sau khi đọc NHẬT KÝ
[🧠 GHI CHÚ TÂM LÝ] top:48% left:58% — unlock sau khi đọc ĐIỆN THOẠI
[💰 VÍ TIỀN] top:18% left:72% — unlock sau khi đọc cả 2 trên

### File contents

**[📔 NHẬT KÝ]** — code: NK-001, type: diary
```
"── NHẬT KÝ CÁ NHÂN — MINH ──"

📅 14/10: Thi sắp tới rồi...
Ôn mãi mà không vào đầu.
Sợ quá. Không biết có qua không.

📅 16/10: Có người trong group
giới thiệu Thầy Thanh.
Thầy nói chỉ cần thành tâm
là sẽ được phù hộ. Thử xem...

📅 18/10: Khoa học cũng chưa
giải thích được hết mọi thứ mà.
Mua lộc cũng không sao, 500k thôi.
```

**MINI PUZZLE mở khóa nhật ký — Mật khẩu 4 số:**
- Nhật ký bị khóa, cần nhập đúng mật khẩu mới đọc được
- Gợi ý rải rác trong các vật thể khác:
  - Lọ thuốc: "Kê đơn ngày 14/10" → lấy "14"
  - Điện thoại: "Tin nhắn đầu tiên 16/10" → lấy "16"  
- Mật khẩu đúng: 1416 (ngày kê đơn + ngày gặp Thầy Thanh)
- Sai 3 lần → hint: "Ngày nào quan trọng nhất với Minh tuần này?"

**[📱 ĐIỆN THOẠI]** — code: GC-002, type: chat
Render chat bubble UI:
```
🔮 Thầy Thanh: "Minh ơi em có duyên với Thầy lắm 🙏"
🔮 Thầy Thanh: "Thầy thấy vận em tháng này k tốt 😔"
🔮 Thầy Thanh: "Cần lộc bảo hộ ngay kẻo thi rớt ⚠️"
👤 Minh: "Dạ con lo quá Thầy ơi..."
🔮 Thầy Thanh: "Mua lộc 500k thầy niệm cho đậu 100% ✨"
👤 Minh: "Dạ con mua ạ 🙏"
[System]: "Minh đã chuyển 500,000đ • 16/10 23:14"
🔮 Thầy Thanh: "Tháng sau nhớ gia hạn lộc nha con 😊"
```

**[💊 LỌ THUỐC]** — code: TH-003, type: diary
```
── NHÃN THUỐC ──
Clonazepam 0.5mg
Kê đơn: BS. Nguyễn Văn A — 14/10
Hướng dẫn: Uống 1 viên trước ngủ khi lo âu.

── GHI CHÚ TAY CỦA MINH ──
uống mỗi đêm từ tuần trước thi 😔
ko ngủ được nếu ko uống
```

**[🧠 GHI CHÚ TÂM LÝ]** — code: TL-004, type: diary
```
── PHÂN TÍCH — GÓC NHÌN MÁC-LÊNIN ──

Tôn giáo/tín ngưỡng nảy sinh từ 3 nguồn:

① KINH TẾ-XÃ HỘI
   Bất lực trước tự nhiên/xã hội

② NHẬN THỨC
   Khoảng cách "biết" và "chưa biết"

③ TÂM LÝ  ← TRƯỜNG HỢP CỦA MINH
   Sợ hãi, bất an trước biến cố
   Áp lực thi → lo âu cực độ
   → tìm chỗ dựa siêu nhiên
   → kiểm soát giả tạo

→ Học thức ≠ miễn dịch với nỗi sợ
```

**[💰 VÍ TIỀN]** — code: CK-005, type: bank
```
── LỊCH SỬ GIAO DỊCH ──
TK: ****3421 — NGUYỄN VĂN MINH
────────────────────────────────
15/10  Ánh Sáng TL    -500,000đ
       "Lộc bảo hộ thi cử"
18/10  Ánh Sáng TL  -1,200,000đ
       "Bùa may mắn cao cấp"
22/10  Ánh Sáng TL  -1,500,000đ
       "Lộc đặc biệt Thầy niệm"
────────────────────────────────
TỔNG:            -3,200,000đ  ← màu đỏ đậm
Số dư còn lại:      847,500đ
```

### PUZZLE CHÍNH Phase 1

Sau khi mở đủ 3+ cards → puzzle slide up từ dưới:

**CROSS-REFERENCE PUZZLE:**
Title: "Nối đúng manh mối — Điều gì dẫn Minh đến nhóm tâm linh?"

Người chơi kéo nối 3 cặp đúng:
```
[Nhật ký 14/10: "sợ quá, không biết có qua không"]
    ↕ nối với
[GHI CHÚ TÂM LÝ: "Nguồn gốc tâm lý — sợ hãi, bất an"]

[Lọ thuốc: "uống mỗi đêm, không ngủ được"]
    ↕ nối với
[Nhật ký 16/10: "tìm Thầy Thanh khi lo âu cực độ"]

[Ví tiền: "3 lần chuyển tiền tăng dần"]
    ↕ nối với
[Điện thoại: "Thầy Thanh không thuộc tổ chức nào"]
```

Sau khi nối đúng → câu hỏi chốt:
"Theo Mác-Lênin, nguồn gốc CHÍNH khiến Minh sa vào là gì?"

4 radio cards lớn:
- A. Kinh tế-xã hội (áp bức, thiếu tiền)
- B. Tâm lý (lo âu, bất lực trước áp lực thi) ← ĐÚNG
- C. Nhận thức (khoa học chưa giải thích hết)
- D. Chính trị (bị kẻ xấu có chủ đích lợi dụng)

Sai → shake + wrong sound + attempts++
Feedback sai KHÔNG nói "Sai" mà nói lý do:
- Nếu chọn A: "Minh không thiếu tiền — em vẫn có 847k. Nhật ký nói về điều gì?"
- Nếu chọn C: "Nhận thức là yếu tố phụ. Điều gì xảy ra TRƯỚC khi Minh tìm hiểu tâm linh?"
- Nếu chọn D: "Tính chính trị là hậu quả, không phải nguyên nhân. Đọc lại TL-004."

3 lần sai → hint amber:
"Đọc lại Nhật ký 14/10 và GHI CHÚ TÂM LÝ (TL-004).
Minh đang trong trạng thái nào TRƯỚC khi gặp Thầy Thanh?"

Đúng → correct sound
→ ConnectionLines animate: NHẬT KÝ ── LỌ THUỐC ── "NGUỒN GỐC TÂM LÝ"
→ Insight box xuất hiện (không phải stamp ngay):
  "Học thức không miễn dịch với nỗi sợ.
  Khi bất lực, não tìm kiểm soát nhanh nhất — dù là ảo."
→ 2s → StampOverlay: "ĐÃ HIỂU" xanh lá → Phase 2

---

## PHASE 2 — "NHẬN DIỆN BẪY" (Phase2.jsx)

**Nội dung bài: Mục 1a (tính chính trị bị lợi dụng) + Mục 2b (chính sách)**
**Câu hỏi trọng tâm: Tín ngưỡng vs mê tín dị đoan — ranh giới ở đâu?**

Header: "PHASE 2/4 — NHẬN DIỆN BẪY"

THÊM: mini countdown 90 giây riêng cho phase này
- Hiện góc trên board: "Thầy Thanh đang gọi vào... [1:30]"
- Hết 90s: cảnh báo đỏ nhấp nháy nhưng KHÔNG game over
- Chỉ tạo áp lực tâm lý

### 2 EvidenceCards

[📱 ĐIỆN THOẠI ĐANG RUNG] top:30% left:20%
  - Rung animation liên tục
  - Click → LỰA CHỌN cuộc gọi (xem bên dưới)

[💵 PHONG BÌ TIỀN] top:55% left:60%
  - type: bank
  - Nội dung: lịch sử chuyển khoản đầy đủ

### LỰA CHỌN CÓ HẬU QUẢ — Trả lời cuộc gọi

Khi click điện thoại → overlay giả lập incoming call:
"Thầy Thanh đang gọi..."

4 lựa chọn:
- A. Cúp máy ngay
  → Thầy nhắn tin: "Con né Thầy à? Lộc tháng này chưa gia hạn đó con 😢"
  → Unlock thêm card [🔴 TIN NHẮN ĐE DỌA] → bằng chứng vi phạm pháp luật
  
- B. "Anh đây, không phải Minh" ← TỐT NHẤT
  → Thầy im lặng 3s rồi cúp máy
  → Unlock card [📋 SỐ TÀI KHOẢN THẬT] → bằng chứng trục lợi
  → trustScore += 10
  
- C. "Thầy lừa đảo à?"
  → Thầy: "Con hiểu nhầm Thầy rồi, Thầy thương Minh lắm..."
  → Minh tin Thầy hơn vì thấy "Thầy bị oan"
  → trustScore -= 5
  
- D. Không nghe máy
  → Miss thông tin → hint xuất hiện sau 30s

### PUZZLE CHÍNH Phase 2 — Drag-and-drop

Sau khi xử lý cuộc gọi → board thay đổi:
- Trái: 6 chat bubble draggable (dùng @dnd-kit/core)
- Phải (thay FileViewer): 2 drop zones

Drop zones:
- Zone trên: "TÍN NGƯỠNG HỢP PHÁP" border #00cc44
- Zone dưới: "MÊ TÍN DỊ ĐOAN" border #cc0000

6 tin nhắn (shuffle random, chat bubble style):
```
1. 👤 "Thắp hương tưởng nhớ tổ tiên ngày giỗ 🙏"
   → TÍN NGƯỠNG (lòng biết ơn, hướng thiện)

2. 🔮 "Mua lộc 500k để được phù hộ thi đậu ✨"
   → MÊ TÍN (trục lợi kinh tế)

3. 👤 "Thờ cúng Hùng Vương — nhớ về cội nguồn 🇻🇳"
   → TÍN NGƯỠNG (văn hóa dân tộc)

4. 🔮 "Tháng này ai chưa nộp tiền coi chừng ⚠️⚠️"
   → MÊ TÍN (đe dọa, ép buộc)

5. 👤 "Cầu nguyện bình an cho gia đình trước chuyến đi"
   → TÍN NGƯỠNG (tình cảm tích cực)

6. 🔮 "Bùa đặc biệt 2tr, đảm bảo điểm 10 cuối kỳ 💯"
   → MÊ TÍN (lừa đảo trục lợi)
```

Nút "KIỂM TRA" khi drag đủ 6:
- Đúng ≥ 5/6: highlight xanh đúng, đỏ sai
- Feedback sai không nói "Sai" mà giải thích:
  "Tín ngưỡng = lòng biết ơn, hướng thiện, KHÔNG đòi tiền.
  Mê tín = đe dọa, ép buộc, trục lợi kinh tế."
- 3 lần sai → hint: "Đọc lại định nghĩa trong GHI CHÚ TÂM LÝ (TL-004).
  Mục đích và hậu quả là tiêu chí phân biệt."

Đúng → correct sound
→ Insight box: "Ranh giới không nằm ở hình thức — mà ở mục đích và hậu quả."
→ StampOverlay: "BẪY ĐÃ LỘ" cam → Phase 3

---

## PHASE 3 — "BIẾT LUẬT" (Phase3.jsx)

**Nội dung bài: Mục 1b (nguyên tắc) + Phân định ranh giới quyền tự do tín ngưỡng**
**Câu hỏi trọng tâm: Quyền tự do tín ngưỡng có bảo vệ hành vi của Minh không?**

Header: "PHASE 3/4 — BIẾT LUẬT"
Subtitle: "Bạn search Google để hiểu quyền lợi của Minh..."

### 3 EvidenceCards

[📚 LUẬT TN 2016] top:20% left:10% — unlocked ngay
  type: law, code: PL-006
  ```
  ── LUẬT TÍN NGƯỠNG, TÔN GIÁO 2016 ──
  Số: 02/2016/QH14

  Điều 5. Hành vi bị nghiêm cấm:
  Lợi dụng tín ngưỡng, tôn giáo để:
  • Xâm phạm an ninh, trật tự xã hội
  • Gây tổn hại sức khỏe, tài sản cá nhân
  • Hoạt động mê tín dị đoan
  • Trục lợi cá nhân
  ```

[📜 ĐIỀU 174 BLHS] top:50% left:5% — unlock sau khi đọc LUẬT TN 2016
  type: law, code: HS-007
  ```
  ── BỘ LUẬT HÌNH SỰ 2015 ──
  
  Điều 174. Tội lừa đảo chiếm đoạt tài sản:
  Người nào bằng thủ đoạn gian dối
  chiếm đoạt tài sản của người khác
  trị giá từ 2.000.000đ trở lên...
  thì bị phạt cải tạo không giam giữ
  đến 03 năm hoặc phạt tù...
  ```

[🖥️ KẾT QUẢ SEARCH] top:20% left:65% — unlocked ngay
  type: browser, code: WB-008
  Render giả lập Chrome:
  ```
  URL: google.com/search?q=bán+bùa+online+lừa+đảo
  "Khoảng 1,240,000 kết quả (0.42 giây)"
  
  Kết quả 1: "Công an TP.HCM khởi tố nhóm bán 
  'lộc tâm linh' online, chiếm đoạt 500 triệu"
  
  Kết quả 2: "Cảnh báo: Hàng trăm sinh viên bị 
  lừa qua group Facebook tâm linh mùa thi"
  
  Kết quả 3: "Thầy phong thủy online lĩnh 7 năm 
  tù vì lừa đảo dưới danh nghĩa tâm linh"
  ```

### PUZZLE CHÍNH Phase 3 — Kéo điều luật + Phán quyết

**Bước 1 — Kéo điều luật vào tình huống:**

3 điều luật cards (draggable):
- 📜 Điều 24 Hiến pháp 2013 — Quyền tự do tín ngưỡng
- 📜 Điều 5 Luật TN 2016 — Nghiêm cấm trục lợi tâm linh
- 📜 Điều 174 BLHS — Lừa đảo chiếm đoạt tài sản

3 tình huống (drop zones):
```
Tình huống 1: "Minh thắp hương thờ cúng tổ tiên tại nhà"
→ Kéo đúng: Điều 24 Hiến pháp (được bảo hộ)

Tình huống 2: "Thầy Thanh đe dọa 'không nộp tiền sẽ bị trừng phạt'"
→ Kéo đúng: Điều 5 Luật TN 2016 (nghiêm cấm)

Tình huống 3: "Thầy Thanh thu 3.2 triệu từ Minh qua bán lộc/bùa"
→ Kéo đúng: Điều 174 BLHS (lừa đảo)
```

Kéo sai → card bounce trở về, wrong sound, hint nhỏ bên cạnh tình huống

**Bước 2 — Phán quyết nhanh (sau khi kéo đúng cả 3):**

4 tình huống xuất hiện tuần tự (slide in từ phải):
2 nút lớn luôn visible: [HỢP PHÁP] [VI PHẠM PHÁP LUẬT]

```
TH1: "Minh thắp hương thờ cúng tổ tiên tại nhà"
→ HỢP PHÁP
Feedback: "Tín ngưỡng truyền thống — được Điều 24 Hiến pháp bảo hộ."

TH2: "Thầy Thanh nhắn: 'Không nộp tiền tháng này sẽ bị trừng phạt'"
→ VI PHẠM
Feedback: "Đe dọa, ép buộc — vi phạm Điều 5 Luật TN 2016."

TH3: "Minh đi chùa cầu bình an trước kỳ thi"
→ HỢP PHÁP
Feedback: "Thực hành tín ngưỡng bình thường, không vụ lợi."

TH4: "Thầy Thanh bán bùa 2 triệu, tự xưng có phép thuật"
→ VI PHẠM
Feedback: "Trục lợi tâm linh — dấu hiệu Điều 174 BLHS."
```

Phán quyết sai → shake + wrong sound + giải thích lý do
3 lần sai tổng → hint:
"Quyền tự do tín ngưỡng bảo vệ NIỀM TIN cá nhân.
Không bảo vệ HÀNH VI gây tổn hại tài sản hoặc trục lợi."

Đúng cả 4 → correct sound
→ ConnectionLine nối LUẬT TN 2016 + BLHS với 2 tình huống vi phạm
→ Insight box: "Niềm tin của Minh là quyền cá nhân được bảo hộ.
  Hành vi của nhóm online là vi phạm pháp luật."
→ StampOverlay: "ĐÃ HIỂU LUẬT" vàng → Phase 4

---

## PHASE 4 — "GIẢI CỨU MINH" (Phase4.jsx)

**Nội dung bài: Mục 3 — Đề xuất xử lý, nguyên tắc phân biệt tư tưởng vs chính trị**
**Câu hỏi trọng tâm: Gia đình xử lý thế nào không vi phạm quyền cá nhân?**

### INTRO DRAMATIQUE (trước khi hiện board)

Overlay tối, typewriter text:
```
"5:00 SA."
"Minh dậy sớm ôn bài."
""
"[tiếng gõ cửa — 3 tiếng]"
""
"Đây là lúc quyết định."
```
→ 3s → board xuất hiện (amber theme — CONTRAST hoàn toàn)

Header: "PHASE 4/4 — GIẢI CỨU MINH"
Theme: warm amber #140800 — không còn tối tăm

### DIALOGUE TREE — Cuộc trò chuyện với Minh

**TRUST METER ẨN** (không hiện số lên UI):
- Bắt đầu = trustScore từ Phase 2-3
- Mỗi lựa chọn empathetic → +10
- Mỗi lựa chọn phán xét → -15

**Lượt 1 — Câu mở đầu:**
```
Minh mở cửa, mặt mệt mỏi.
Minh: "Anh/chị... có chuyện gì vậy?"

A. "Em biết em đang bị lừa không?"
   Minh: "Anh/chị không hiểu gì hết!" [đóng cửa]
   → trust -15, phải thử lại lượt 1
   
B. "Em có ổn không? Trông em mệt lắm."  ← TỐT
   Minh: "Em... lo thi quá anh/chị ơi"
   → trust +10, mở lượt 2
   
C. "Anh/chị cần nói chuyện về chuyện tài chính."
   Minh: "Tiền của em, em có quyền tiêu mà."
   → trust -5, mở lượt 2 (harder path)
```

**Lượt 2 (từ path B):**
```
Minh: "Mà Thầy Thanh nói em có duyên,
       sẽ được phù hộ thi đậu..."

A. "Thầy đó lừa đảo, em ngu quá!"
   Minh: tức giận, đóng lòng lại
   → trust -20, lượt 2 reset
   
B. "Nhà mình thờ cúng tổ tiên lâu đời,
    tổ tiên mình phù hộ mình thôi em."  ← TỐT
   Minh: "Ừ... em cũng nghĩ vậy..."
   → trust +10, mở lượt 3
   
C. "Em đã kiểm tra thông tin Thầy chưa?"
   Minh: "Chưa... nhưng mọi người đều tin..."
   → trust +5, mở lượt 3 (harder path)
```

**Lượt 3 — Key moment:**
```
Minh: "Nhưng khoa học cũng không giải thích
       được hết mọi thứ mà. Sao biết chắc
       Thầy Thanh là lừa đảo?"

A. "Vì Thầy lấy tiền và đe dọa em.
    Đó là lừa đảo dù có phép thuật hay không."
   → trust +15, thực tế nhất ✅✅
   
B. "Em có thể kiểm tra: Thầy có đăng ký
    hoạt động tôn giáo chính thức không?"
   → trust +20, cho Minh tự khám phá ✅✅✅
   
C. "Khoa học không giải thích được không có
    nghĩa là Thầy Thanh giải thích được đúng."
   → trust +10, triết học ✅
```

**Lượt 4 — Minh hỏi ngược (nếu trust >= 40):**
```
Minh: "Vậy... em phải làm gì bây giờ?
       Em đã chuyển tiền rồi..."

Nếu đã làm đúng Phase 3 (biết luật):
  Bạn có thể trả lời:
  "Đây là dấu hiệu lừa đảo theo Điều 174 BLHS.
   Em có thể trình báo công an để lấy lại tiền."
  Minh: "Thật không? Em không biết..."
  → trust +15, BEST OUTCOME path
  
Nếu làm sai nhiều ở Phase 3:
  Chỉ có thể nói:
  "Anh/chị không chắc, nhưng mình tìm hiểu cùng."
  Minh: "Thôi... để em nghĩ thêm."
  → NEUTRAL path
```

### PUZZLE CHÍNH Phase 4 — Sắp xếp 5 bước (dùng @dnd-kit/sortable)

Sau dialogue tree → board hiện puzzle:
Title: "Sắp xếp đúng thứ tự ưu tiên của gia đình"
Subtitle: "Nguyên tắc MLN: Tư tưởng → Nhận thức → Pháp lý"

5 sticky notes màu khác nhau, shuffle random:

```
🟡 "Lắng nghe, thừa nhận áp lực thi của Minh"    → pos 1
🟠 "Phân tích: học thức mà tin bùa chú — mâu thuẫn?" → pos 2
🟣 "Nhắc lại truyền thống thờ cúng tổ tiên gia đình" → pos 3
🔵 "Tư vấn tài chính — ngừng chuyển tiền cho nhóm"  → pos 4
🔴 "Báo cơ quan chức năng nếu lừa đảo quy mô lớn"  → pos 5
```

**PREVIEW PANEL bên phải — realtime khi kéo:**

Khi kéo card lên pos 1:
- "Lắng nghe...": ✅ Minh cảm thấy được tôn trọng → mở lòng
  border xanh lá
- "Báo cơ quan...": ⚠️ Minh đóng cửa, càng tin Thầy hơn
  border đỏ, giải thích: "Cưỡng bức tư tưởng = phản tác dụng"
- "Phân tích mâu thuẫn...": ⚠️ Em chưa sẵn sàng khi chưa được lắng nghe
  border vàng
- "Tư vấn tài chính...": ⚠️ Em nghĩ bạn chỉ quan tâm tiền
  border cam
- "Nhắc truyền thống...": 🟡 Lắng nghe một chút nhưng chưa đủ
  border vàng nhạt

Validate khi bấm "THỰC HIỆN":
- pos 1 = "Lắng nghe..." → BẮT BUỘC đúng
- pos 5 = "Báo cơ quan..." → BẮT BUỘC đúng
- pos 2-4 sai lệch ±1 chấp nhận

Sai → wrong sound + attempts++
Feedback sai: KHÔNG nói "Sai" mà nói:
"Mặt TƯ TƯỞNG (lắng nghe → phân tích → truyền thống) phải đi trước.
Mặt PHÁP LÝ (tài chính → báo cáo) chỉ dùng khi có vi phạm rõ ràng."

Đúng → correct sound
→ ConnectionLines nối 5 nodes thành chuỗi
→ caseClose sound
→ 2s → Ending

---

## ENDING (Ending.jsx)

**Nội dung bài: Thông điệp kết luận**

Full screen #0d0d0d

Sequence animation:
```
[0s]   Màn hình tối hoàn toàn
[0.5s] "Bạn ngồi nói chuyện với Minh đến 2 giờ sáng."
[2s]   "Minh không trả lời ngay."
[4s]   "Nhưng sáng hôm sau —"
[5.5s] [màu vàng, lớn hơn]
       "em nhắn tin: 'Anh/chị ơi... em nghĩ lại rồi.'"
[7s]   Fade in official report document
```

Report document (white paper trên nền tối):
```
╔═══════════════════════════════════════╗
║  BÁO CÁO ĐIỀU TRA — KHÉP HỒ SƠ      ║
║  MÃ VỤ ÁN: ÁSGTT-2024               ║
║  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  ║
║                                       ║
║  KẾT LUẬN:                           ║
║                                       ║
║  ① Nguồn gốc: Tâm lý — lo âu,       ║
║     bất lực trước áp lực thi cử      ║
║                                       ║
║  ② Bản chất: Mê tín dị đoan —        ║
║     không phải tín ngưỡng hợp pháp   ║
║                                       ║
║  ③ Pháp lý: Vi phạm Luật TN 2016,   ║
║     dấu hiệu lừa đảo Điều 174 BLHS  ║
║                                       ║
║  ④ Xử lý: Tư tưởng trước,           ║
║     pháp lý khi cần thiết            ║
║                                       ║
║  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  ║
║                                       ║
║  "Quyền tự do tín ngưỡng là để       ║
║   con người hướng thiện và an yên,   ║
║   không phải tấm khiên che chắn      ║
║   cho hành vi mê tín và trục lợi."  ║
║                                       ║
║  Thời gian hoàn thành: [MM:SS]       ║
║                                       ║
╚═══════════════════════════════════════╝
```

4 stamps nhỏ hàng dưới:
ĐÃ HIỂU ✓  BẪY LỘ ✓  BIẾT LUẬT ✓  CASE CLOSED ✓

Nút "[ ĐIỀU TRA LẠI ]" → reset toàn bộ state

---

## KỸ THUẬT QUAN TRỌNG

- Font: 'Share Tech Mono' (Google Fonts) fallback 'Courier New' — import trong index.html
- useReducer cho toàn bộ state, không dùng useState rời
- AudioContext lazy init sau user click đầu tiên (browser autoplay policy)
- @dnd-kit/core cho Phase 2 drag-drop
- @dnd-kit/sortable cho Phase 4 rank
- framer motion AnimatePresence cho tất cả phase transitions (fade black)
- StampOverlay: framer motion scale bounce + auto dismiss 1.8s
- ConnectionLine: SVG pathLength animation draw effect
- EvidenceCard positions dùng % để responsive
- Preview panel Phase 4: update realtime khi onDragEnd event
- Mini timer Phase 2: useState local, chỉ visual pressure không game over
- Trust score: useReducer global state, ẩn khỏi UI hoàn toàn
- Feedback lỗi: KHÔNG bao giờ nói "Sai" — luôn giải thích lý do cụ thể
- Mobile < 768px: puzzle stack dọc, board full width
- Tất cả text tiếng Việt có dấu đầy đủ

---

## CHẠY PROJECT

```bash
cd investigation-minh
npm install
npm run dev
```
