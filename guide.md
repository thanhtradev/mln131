Tạo React + Vite + Tailwind CSS project tên "investigation-minh".
True crime investigation board game về chủ đề mê tín dị đoan online.

=== SETUP ===
- React 18 + Vite + Tailwind CSS
- Framer Motion cho animation
- @dnd-kit/core + @dnd-kit/sortable cho drag-and-drop
- Web Audio API synthesize âm thanh, không dùng file .mp3
- Client-side only
- Chạy: npm install && npm run dev

=== FOLDER STRUCTURE ===
investigation-minh/
├── src/
│   ├── components/
│   │   ├── Intro.jsx
│   │   ├── Board.jsx           ← layout chính cork board + file panel
│   │   ├── EvidenceCard.jsx    ← mảnh bằng chứng ghim trên board
│   │   ├── FileViewer.jsx      ← panel phải hiện nội dung chi tiết
│   │   ├── ConnectionLine.jsx  ← dây nối SVG giữa các mảnh
│   │   ├── Phase1.jsx
│   │   ├── Phase2.jsx
│   │   ├── Phase3.jsx
│   │   ├── Phase4.jsx
│   │   ├── Ending.jsx
│   │   ├── StampOverlay.jsx    ← animation stamp RESOLVED/CLOSED
│   │   └── Timer.jsx
│   ├── hooks/
│   │   ├── useAudio.js
│   │   └── useGameState.js
│   ├── data/
│   │   └── gameData.js
│   ├── App.jsx
│   └── main.jsx

=== GLOBAL GAME STATE (useGameState.js) ===
useReducer:
{
  currentPhase: 'intro',        // intro | phase1 | phase2 | phase3 | phase4 | ending
  openedCards: [],              // evidence cards đã click mở
  phase1Answer: null,
  phase2Result: {},             // { id: 'tin_nguong' | 'me_tin' }
  phase3Result: {},
  phase4Order: [],
  attempts: { p1:0, p2:0, p3:0, p4:0 },
  stamps: [],                   // ['resolved','analyzed','verified','case_closed']
  timeLeft: 900,
  timerRunning: false,
  activeFile: null,             // file đang mở trong FileViewer
  connections: []               // dây nối đã unlock
}

=== LAYOUT CHÍNH (Board.jsx) ===
Full viewport, nền #0d0d0d

Header bar (height 48px):
  Trái: "🔴 CLASSIFIED — VỤ ÁN: ÁSGTT-2024"
        font Courier New, màu #ff3333, letter-spacing
  Giữa: tên giai đoạn hiện tại
  Phải: Timer + nút mute

Main area chia 2 cột:
  Trái 60%: CORK BOARD
    background: #8B6914 texture (CSS noise pattern)
    border: 8px solid #5c4008
    box-shadow inset
    Các EvidenceCard absolute positioned
    SVG layer overlay cho ConnectionLine

  Phải 40%: FILE VIEWER PANEL
    background: #0a0a0a
    border-left: 1px solid #333
    Khi activeFile = null: hiện placeholder
      "📁 Click vào mảnh bằng chứng để xem chi tiết"
      opacity: 0.4, căn giữa
    Khi có file: hiện FileViewer với nội dung

=== EVIDENCE CARD (EvidenceCard.jsx) ===
Style: polaroid photo / torn paper ghim lên cork board
  background: #f5e6c8 (giấy vàng cũ)
  border: 1px solid #d4b896
  box-shadow: 2px 4px 8px rgba(0,0,0,0.5)
  rotation: random -8deg đến +8deg (seed by id)
  pin: ::before pseudo element, màu đỏ/đen, top center

States:
  locked: opacity 0.4, grayscale filter, cursor not-allowed
  unlocked idle: normal
  hover: scale(1.05), z-index cao, box-shadow lớn hơn, cursor pointer
  active (đang xem): outline 2px solid #ffd700, scale(1.03)
  resolved: thêm mini stamp góc dưới phải

Content của card:
  Icon lớn (emoji) căn giữa
  Label text ngắn bên dưới
  font: Courier New, màu #2a1a00

=== FILE VIEWER (FileViewer.jsx) ===
Render nội dung như classified government document:

Header của mỗi file:
  "── CLASSIFIED ──"
  "MÃ HỒ SƠ: [code]"
  "NGÀY: [date]"
  dashed border phân cách

Body: font Courier New, line-height 1.8
  Render theo type:
    diary → entries có date prefix, handwriting feel
    chat → bubble UI giả lập messenger
    bank → table rows với số tiền màu đỏ
    law → document format với điều khoản
    profile → dạng ID card / mugshot layout
    newspaper → headline lớn + body nhỏ

Footer: "── HẾT HỒ SƠ ──"

Transition: framer motion fadeIn 0.3s khi file thay đổi

=== CONNECTION LINE (ConnectionLine.jsx) ===
SVG absolute overlay trên cork board, pointer-events none
Mỗi connection: đường cong bezier màu đỏ #cc0000
  strokeWidth: 2, opacity 0.8
  strokeDasharray khi mới xuất hiện → animate draw effect
  Đầu đường: small circle
Connections unlock dần theo progress

=== STAMP OVERLAY (StampOverlay.jsx) ===
Khi unlock mỗi giai đoạn:
  Overlay semi-transparent đè lên board
  Stamp xuất hiện giữa màn hình:
    border: 4px solid [color]
    font: Impact/Arial Black, uppercase
    rotation: -15deg
    scale animation: 0 → 1.3 → 1.0 (bounce)
    color theo giai đoạn:
      RESOLVED → xanh lá #00cc44
      ANALYZED → xanh dương #0088ff
      VERIFIED → vàng #ffaa00
      CASE CLOSED → đỏ #cc0000
  Duration: 1.5s rồi tự fade out
  Sound: stamp sound từ Web Audio

=== AUDIO (useAudio.js) ===
AudioContext lazy init sau user gesture.

sounds:
  ambient: pink noise nhẹ, gain 0.04, loop (tạo bằng AudioBuffer random)
  
  paperRustle: white noise burst 0.15s, gain 0.3, highpass 2000Hz
    → play khi click mở evidence card
  
  typewriter: series click nhanh
    oscillator square 1200Hz, duration 0.03s, gain 0.2
    repeat 3 lần cách nhau 80ms
    → play khi FileViewer render text
  
  correct: ascending C5→G5, sine, 0.3s mỗi nốt, gain 0.35
  
  wrong: descending G3→C3, sawtooth, 0.4s, gain 0.3
  
  stamp: 
    thud: oscillator sine 80Hz → 40Hz, 0.2s, gain 0.6
    + high click: sine 2000Hz, 0.05s, gain 0.3
    → cả 2 cùng lúc
  
  caseClose:
    dramatic chord: C3+G3+C4 sine, 2s, gain 0.4, fadeout

=== SCENE INTRO (Intro.jsx) ===
Full black background
Typewriter effect từng dòng, font Courier New màu #ff3333:

  "PHÒNG ĐIỀU TRA — MÃ VỤ ÁN: ÁSGTT-2024"
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  ""
  "NẠN NHÂN: NGUYỄN VĂN MINH, 21 tuổi, sinh viên năm 3"
  "TÌNH TRẠNG: Bị lôi kéo vào nhóm tâm linh 'Ánh Sáng Tâm Linh'"
  "THIỆT HẠI: 3.200.000đ và tiếp tục tăng"
  ""
  "NHIỆM VỤ: Phân tích 4 hồ sơ bằng chứng."
  "Xác định nguồn gốc, ranh giới pháp lý,"
  "và phương án giải cứu."
  ""
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

Sau dòng cuối → hiện nút:
  "[ MỞ HỒ SƠ ĐIỀU TRA ]"
  style: border 1px solid #ff3333, hover bg #ff3333 text đen
  click → start timer + fade to Board Phase 1

=== PHASE 1 — "Thu thập bằng chứng" ===
Nội dung MLN: Nguồn gốc tâm lý/nhận thức của tôn giáo

Header board: "GIAI ĐOẠN 1/4 — THU THẬP BẰNG CHỨNG"

5 EvidenceCards trên cork board (vị trí absolute % để responsive):
  [📔 NHẬT KÝ]        top:15% left:10%   → unlocked ngay
  [💬 GROUP CHAT]     top:10% left:45%   → unlocked ngay
  [💰 CHUYỂN KHOẢN]  top:50% left:25%   → unlock sau khi đọc NHẬT KÝ
  [🧠 HỒ SƠ TÂM LÝ] top:55% left:60%   → unlock sau khi đọc GROUP CHAT
  [👤 THẦY THANH]    top:20% left:72%   → unlock sau khi đọc cả 2 trên

File contents:

[📔 NHẬT KÝ] — type: diary, code: NK-001
  "── NHẬT KÝ CÁ NHÂN ──"
  "📅 14/10: Thi sắp tới rồi... mình sợ quá.
  Ôn mãi mà không vào. Không biết có qua không."
  
  "📅 16/10: Có người trong group giới thiệu Thầy Thanh.
  Thầy Thanh nói chỉ cần thành tâm là sẽ được phù hộ.
  Mình thử xem sao..."
  
  "📅 18/10: Khoa học chưa giải thích được hết mọi thứ mà.
  Mua lộc cũng không sao, chỉ 500k thôi."

[💬 GROUP CHAT] — type: chat, code: GC-002
  render chat bubbles:
  Thầy Thanh 🔮: "Minh ơi em có duyên với Thầy lắm 🙏"
  Thầy Thanh 🔮: "Thầy thấy vận em tháng này không tốt 😔"
  Thầy Thanh 🔮: "Cần lộc bảo hộ ngay kẻo thi rớt ⚠️"
  Minh: "Dạ con lo quá Thầy ơi..."
  Thầy Thanh 🔮: "Mua lộc 500k, Thầy niệm chú cho đậu 100% ✨"
  Minh: "Dạ con mua ạ 🙏"
  [System] Minh đã chuyển 500,000đ

[💰 CHUYỂN KHOẢN] — type: bank, code: CK-003
  render table:
  "LỊCH SỬ GIAO DỊCH — TK: ****3421"
  ─────────────────────────────────
  15/10 │ Ánh Sáng TL  │ -500,000đ  │ "Lộc bảo hộ thi"
  18/10 │ Ánh Sáng TL  │ -1,200,000đ│ "Bùa may mắn cao cấp"
  22/10 │ Ánh Sáng TL  │ -1,500,000đ│ "Lộc đặc biệt Thầy niệm"
  ─────────────────────────────────
  TỔNG THIỆT HẠI: -3,200,000đ (màu đỏ đậm)

[🧠 HỒ SƠ TÂM LÝ] — type: diary, code: TL-004
  "── PHÂN TÍCH TÂM LÝ ──"
  "Đối tượng: SV năm 3, áp lực thi cử cao"
  "Biểu hiện: lo âu, mất ngủ, thiếu tự tin"
  ""
  "THEO MÁC-LÊNIN:"
  "Tôn giáo nảy sinh từ 3 nguồn gốc:"
  "① Kinh tế-xã hội: bất lực trước tự nhiên/xã hội"
  "② Nhận thức: khoảng cách 'biết' và 'chưa biết'"
  "③ Tâm lý: sợ hãi, bất an trước biến cố"
  ""
  "→ Trường hợp Minh: nguồn gốc TÂM LÝ là chủ đạo"
  "Áp lực thi → lo âu → tìm chỗ dựa siêu nhiên"

[👤 THẦY THANH] — type: profile, code: TT-005
  render dạng ID card / wanted poster:
  "── HỒ SƠ ĐỐI TƯỢNG ──"
  Tên: Nguyễn Văn T. (alias 'Thầy Thanh')
  Tuổi: 34
  Nghề nghiệp tự khai: "Thầy tâm linh, người dẫn đường"
  Thực tế: Không có bằng cấp, không thuộc tổ chức tôn giáo nào
  Hoạt động: Lập group online 247 thành viên
  Thu nhập ước tính từ 'lộc': > 500 triệu/năm
  Trạng thái: 🔴 ĐANG ĐIỀU TRA

Sau khi mở đủ 3+ cards → hiện PUZZLE panel (slide up từ dưới board):
  "📋 BÁO CÁO ĐIỀU TRA — Điền kết luận:"
  "Nguồn gốc CHÍNH khiến Minh dễ bị lôi kéo là gì?"
  
  4 radio cards lớn:
    A. 🏭 Nguồn gốc kinh tế-xã hội
    B. 💭 Nguồn gốc tâm lý ← ĐÚNG
    C. 🔍 Nguồn gốc nhận thức
    D. ⚔️ Tính chính trị tôn giáo
  
  Sai: shake + wrong sound + attempts++
  3 lần sai → hint amber box:
    "💡 Đọc lại Hồ sơ Tâm lý (TL-004).
    Minh đang trong trạng thái nào trước khi gặp Thầy Thanh?"
  
  Đúng: correct sound
    → ConnectionLines animate xuất hiện nối: NHẬT KÝ — TÂM LÝ — GROUP CHAT
    → StampOverlay: "RESOLVED" xanh lá
    → 1.5s → Phase 2

=== PHASE 2 — "Phân loại bằng chứng" ===
Nội dung: Tín ngưỡng vs Mê tín dị đoan

Header: "GIAI ĐOẠN 2/4 — PHÂN LOẠI BẰNG CHỨNG"

Board layout:
  Trái: 6 tin nhắn dạng draggable cards (chat bubble style)
        xếp chồng nhẹ, có thể drag
  
  Phải (thay FileViewer): 2 drop zones dọc
    Zone trên: "📁 TÍN NGƯỠNG HỢP PHÁP" — border #00cc44
    Zone dưới: "📁 MÊ TÍN DỊ ĐOAN" — border #cc0000

6 tin nhắn draggable (dùng @dnd-kit/core):
  Chat bubble style, có avatar Thầy Thanh 🔮 hoặc member 👤

  1. 👤 "Thắp hương tưởng nhớ tổ tiên ngày giỗ 🙏" → TÍN NGƯỠNG
  2. 🔮 "Mua lộc 500k để được phù hộ thi đậu ✨" → MÊ TÍN
  3. 👤 "Thờ cúng Hùng Vương — nhớ về cội nguồn 🇻🇳" → TÍN NGƯỠNG
  4. 🔮 "Tháng này ai chưa nộp tiền sẽ gặp vận xui ⚠️" → MÊ TÍN
  5. 👤 "Cầu nguyện bình an cho gia đình trước chuyến đi" → TÍN NGƯỠNG
  6. 🔮 "Bùa đặc biệt 2 triệu, bảo đảm điểm 10 cuối kỳ 💯" → MÊ TÍN

Nút "KIỂM TRA PHÂN LOẠI" xuất hiện khi drag đủ 6 cards
  Đúng ≥ 5/6: highlight xanh cards đúng, đỏ cards sai
  → correct sound → StampOverlay: "ANALYZED" xanh dương
  Sai: wrong sound + attempts++
  3 lần sai → hint:
    "💡 Tín ngưỡng = lòng biết ơn, hướng thiện, KHÔNG đòi tiền.
    Mê tín = đe dọa, trục lợi, ép nộp tiền."

=== PHASE 3 — "Đối chiếu pháp lý" ===
Nội dung: Giới hạn quyền tự do tín ngưỡng

Header: "GIAI ĐOẠN 3/4 — ĐỐI CHIẾU PHÁP LÝ"

Board:
  Góc trên trái: Evidence card [📚 LUẬT 2016] — clickable
    File content — type: law, code: PL-006:
    "── LUẬT TÍN NGƯỠNG, TÔN GIÁO 2016 ──"
    "Điều 5. Các hành vi bị nghiêm cấm:"
    "Lợi dụng tín ngưỡng, tôn giáo để:"
    "• Xâm phạm an ninh quốc gia, trật tự xã hội"
    "• Gây tổn hại sức khỏe, tài sản của người khác"
    "• Hoạt động mê tín dị đoan"
    "• Trục lợi cá nhân"
    "Nguồn: Luật số 02/2016/QH14"

4 tình huống dạng draggable cards (sticky note style, màu vàng nhạt):
  "Ông A thờ cúng tổ tiên mỗi tuần tại nhà"
  "Nhóm X ép tín đồ nộp tiền, đe dọa trừng phạt" ← VI PHẠM
  "Chị B đi chùa cầu bình an mỗi rằm"
  "'Thầy Thanh' bán bùa online tự xưng có phép thuật" ← VI PHẠM

2 drop zones:
  "⚖️ TRONG GIỚI HẠN PHÁP LUẬT" — border vàng
  "🚫 VI PHẠM PHÁP LUẬT" — border đỏ

Validate khi bấm "XÁC NHẬN":
  Đúng cả 4 → correct sound → ConnectionLine nối LUẬT 2016 với 2 tình huống vi phạm
  → StampOverlay: "VERIFIED" vàng
  Sai → wrong sound + attempts++
  3 lần sai → hint:
    "💡 Xem lại Điều 5 Luật 2016.
    Quyền dừng khi: gây tổn hại TÀI SẢN hoặc TRỤC LỢI."

=== PHASE 4 — "Lập phương án" ===
Nội dung: Cách xử lý theo nguyên tắc MLN

Header: "GIAI ĐOẠN 4/4 — LẬP PHƯƠNG ÁN GIẢI CỨU"

Board:
  5 sticky notes màu sắc khác nhau, xáo trộn random
  Dùng @dnd-kit/sortable để kéo sắp xếp thứ tự

  5 hành động (màu note khác nhau):
  🟡 "Lắng nghe, thừa nhận áp lực thi cử của Minh" → pos 1
  🟠 "Phân tích: học thức mà tin bùa chú — mâu thuẫn?" → pos 2
  🟣 "Nhắc lại truyền thống thờ cúng tổ tiên gia đình" → pos 3
  🔵 "Tư vấn quản lý tài chính, ngừng nộp tiền" → pos 4
  🔴 "Báo cơ quan chức năng nếu có lừa đảo quy mô" → pos 5

  Label góc: "① ② ③ ④ ⑤" tự động theo vị trí hiện tại

  Instruction text: 
  "Kéo để sắp xếp đúng thứ tự ưu tiên.
  Nguyên tắc MLN: Tư tưởng → Nhận thức → Pháp lý"

Nút "NỘP PHƯƠNG ÁN":
  Validate: pos 1 và 5 phải đúng chính xác
             pos 2-4 sai lệch ±1 chấp nhận
  Đúng: correct sound
    → ConnectionLines nối tất cả 5 nodes thành chuỗi
    → StampOverlay: "CASE CLOSED 🔴" màu đỏ, to nhất
    → caseClose sound
    → 2s → Ending
  Sai → wrong sound + attempts++
  3 lần sai → hint:
    "💡 TƯ TƯỞNG trước (lắng nghe → phân tích → truyền thống)
    SAU MỚI đến pháp lý (tài chính → báo cáo)."

=== ENDING (Ending.jsx) ===
Full screen, nền #0d0d0d

Render dạng official report document (white paper trên nền tối):

╔═══════════════════════════════════════╗
║  PHÒNG ĐIỀU TRA — BÁO CÁO CUỐI       ║
║  MÃ VỤ ÁN: ÁSGTT-2024                ║
║  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   ║
║                                       ║
║  KẾT LUẬN ĐIỀU TRA:                  ║
║                                       ║
║  ① Nguồn gốc: Tâm lý (sợ hãi,       ║
║     bất lực trước áp lực thi cử)     ║
║                                       ║
║  ② Bản chất: Mê tín dị đoan —        ║
║     không phải tín ngưỡng hợp pháp   ║
║                                       ║
║  ③ Pháp lý: Vi phạm Luật TN 2016,   ║
║     dấu hiệu lừa đảo Điều 174 BLHS  ║
║                                       ║
║  ④ Xử lý: Tư tưởng trước,            ║
║     pháp lý khi cần thiết            ║
║                                       ║
║  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   ║
║                                       ║
║  "Quyền tự do tín ngưỡng là để       ║
║   con người hướng thiện và an yên,   ║
║   không phải tấm khiên che chắn      ║
║   cho hành vi mê tín và trục lợi."  ║
║                                       ║
║  Thời gian hoàn thành: [MM:SS]       ║
║                                       ║
║  [STAMP: CASE CLOSED 🔴]             ║
╚═══════════════════════════════════════╝

4 stamps nhỏ góc dưới: RESOLVED ✓ ANALYZED ✓ VERIFIED ✓ CASE CLOSED ✓

Nút "[ ĐIỀU TRA LẠI ]" → reset toàn bộ state

=== KỸ THUẬT QUAN TRỌNG ===
- Tất cả text tiếng Việt có dấu đầy đủ
- Font chính: 'Courier New', Courier, monospace — toàn bộ game
- EvidenceCard positions dùng % để responsive
- AudioContext lazy init sau user click đầu tiên
- @dnd-kit/core cho Phase 2+3, @dnd-kit/sortable cho Phase 4
- framer motion AnimatePresence cho phase transitions (fade)
- StampOverlay dùng framer motion scale bounce
- ConnectionLine dùng SVG pathLength animation để vẽ dần
- Mobile: puzzle stack dọc khi < 768px
- Google Fonts: import 'Share Tech Mono' trong index.html
  (monospace đẹp hơn Courier, fallback về Courier New)
