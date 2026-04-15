Tạo React + Vite + Tailwind CSS project tên "investigation-minh".
True crime investigation board — người chơi đóng vai ANH/CHỊ của Minh.

=== SETUP ===
- React 18 + Vite + Tailwind CSS
- Framer Motion cho animation
- @dnd-kit/core + @dnd-kit/sortable
- Web Audio API synthesize âm thanh
- Client-side only
- Chạy: npm install && npm run dev

=== FOLDER STRUCTURE ===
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

=== GLOBAL GAME STATE ===
useReducer:
{
  currentPhase: 'intro',
  openedCards: [],
  phase1Answer: null,
  phase2Result: {},
  phase3Result: {},
  phase4Order: [],
  attempts: { p1:0, p2:0, p3:0, p4:0 },
  stamps: [],
  timeLeft: 900,
  timerRunning: false,
  activeFile: null,
  connections: []
}

=== LAYOUT (Board.jsx) ===
Full viewport, nền #0d0d0d

Header 48px:
  Trái: "🔴 VỤ ÁN: ÁSGTT-2024 — ANH/CHỊ CỦA MINH"
  Giữa: tên giai đoạn
  Phải: Timer + mute

Main layout 2 cột:
  Trái 60%: CORK BOARD
    background: #8B6914 với CSS noise texture
    border: 8px solid #5c4008
    EvidenceCards absolute positioned
    SVG layer cho ConnectionLines

  Phải 40%: FILE VIEWER
    background: #0a0a0a
    border-left: 1px solid #333
    Placeholder khi chưa có file:
      "📁 Click vào bằng chứng để đọc"
      opacity 0.4

=== EVIDENCE CARD ===
Style polaroid/torn paper:
  background: #f5e6c8
  rotation: random -8 đến +8deg (seed by id)
  pin ::before màu đỏ top center
  hover: scale(1.05), glow vàng
  active: outline gold
  locked: grayscale + opacity 0.4

=== FILE VIEWER ===
Font: Courier New
Header mỗi file: "── CLASSIFIED ──" + mã hồ sơ + ngày
Render theo type:
  diary → entries có date prefix
  chat → bubble UI messenger giả
  bank → table rows, số tiền màu đỏ
  law → document format điều khoản
  profile → ID card / wanted poster
  browser → giả lập Chrome URL bar + search results

=== CONNECTION LINE ===
SVG overlay, pointer-events none
Bezier curve đỏ #cc0000, strokeWidth 2
Animate draw (strokeDasharray) khi xuất hiện

=== STAMP OVERLAY ===
Fullscreen overlay semi-transparent
Stamp giữa màn hình, rotation -15deg
scale animation: 0 → 1.3 → 1.0 bounce
Stamps:
  "ĐÃ HIỂU" → #00cc44
  "BẪY ĐÃ LỘ" → #ff6600
  "ĐÃ HIỂU LUẬT" → #ffaa00
  "CASE CLOSED" → #cc0000
Duration 1.8s rồi fade out

=== AUDIO ===
Lazy init AudioContext sau user gesture.

ambient: pink noise gain 0.04 loop
paperRustle: white noise 0.15s highpass 2000Hz → khi click card
typewriter: square 1200Hz 0.03s × 3 lần cách 80ms → khi file render
correct: C5→E5→G5 sine 0.25s/nốt
wrong: G3→C3 sawtooth 0.4s
stamp: thud 80Hz + click 2000Hz cùng lúc
caseClose: chord C3+G3+C4 sine 2s fadeout

=== SCENE INTRO ===
Full black, font Courier New màu #ff3333
Typewriter từng dòng, delay 1.8s:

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

Sau dòng cuối → 1 nút duy nhất:
  "[ CÓ — ĐI VÀO PHÒNG MINH ]"
  border #ff3333, hover bg #ff3333 text đen
  Click → start timer + fade → Phase 1

=== PHASE 1 — "HIỂU EM" ===
Header: "GIAI ĐOẠN 1/4 — HIỂU EM: VÌ SAO MINH SA VÀO?"
Subtitle nhỏ: "Click vào các vật thể trong phòng Minh để hiểu chuyện gì đã xảy ra"

5 EvidenceCards trên cork board:
  [📔 NHẬT KÝ]       top:15% left:8%    unlocked ngay
  [📱 ĐIỆN THOẠI]    top:12% left:42%   unlocked ngay
  [💊 LỌ THUỐC]      top:52% left:22%   unlock sau khi đọc NHẬT KÝ
  [🧠 GHI CHÚ TÂM LÝ] top:48% left:58%  unlock sau khi đọc ĐIỆN THOẠI
  [💰 VÍ TIỀN]       top:18% left:72%   unlock sau khi đọc cả 2 trên

File contents:

[📔 NHẬT KÝ] code: NK-001, type: diary
  "── NHẬT KÝ CÁ NHÂN — MINH ──"
  ""
  "📅 14/10: Thi sắp tới rồi...
  Ôn mãi mà không vào đầu.
  Sợ quá. Không biết có qua không."
  ""
  "📅 16/10: Có người trong group
  giới thiệu Thầy Thanh.
  Thầy nói chỉ cần thành tâm
  là sẽ được phù hộ. Thử xem..."
  ""
  "📅 18/10: Khoa học cũng chưa
  giải thích được hết mọi thứ mà.
  Mua lộc cũng không sao, 500k thôi."

[📱 ĐIỆN THOẠI] code: GC-002, type: chat
  render chat bubble UI, có avatar emoji:
  
  🔮 Thầy Thanh: "Minh ơi em có duyên với Thầy lắm 🙏"
  🔮 Thầy Thanh: "Thầy thấy vận em tháng này k tốt 😔"
  🔮 Thầy Thanh: "Cần lộc bảo hộ ngay kẻo thi rớt ⚠️"
  👤 Minh: "Dạ con lo quá Thầy ơi..."
  🔮 Thầy Thanh: "Mua lộc 500k thầy niệm cho đậu 100% ✨"
  👤 Minh: "Dạ con mua ạ 🙏"
  [System msg]: "Minh đã chuyển 500,000đ • 16/10 23:14"
  🔮 Thầy Thanh: "Tháng sau nhớ gia hạn lộc nha con 😊"

[💊 LỌ THUỐC] code: TH-003, type: diary
  "── NHÃN THUỐC ──"
  ""
  "Clonazepam 0.5mg"
  "Kê đơn: BS. Nguyễn Văn A"
  "Hướng dẫn: Uống 1 viên trước khi ngủ"
  "khi có triệu chứng lo âu."
  ""
  "── GHI CHÚ TAY CỦA MINH ──"
  "uống mỗi đêm từ tuần trước thi 😔"
  "ko ngủ được nếu ko uống"

[🧠 GHI CHÚ TÂM LÝ] code: TL-004, type: diary
  "── PHÂN TÍCH (góc nhìn Mác-Lênin) ──"
  ""
  "Tôn giáo/tín ngưỡng nảy sinh từ 3 nguồn:"
  ""
  "① KINH TẾ-XÃ HỘI"
  "   Bất lực trước tự nhiên/xã hội"
  ""
  "② NHẬN THỨC"  
  "   Khoảng cách 'biết' và 'chưa biết'"
  ""
  "③ TÂM LÝ  ← TRƯỜNG HỢP CỦA MINH"
  "   Sợ hãi, bất an trước biến cố"
  "   Áp lực thi → lo âu → tìm chỗ dựa"
  "   siêu nhiên để kiểm soát giả tạo"
  ""
  "→ Học thức ≠ miễn dịch với nỗi sợ"

[💰 VÍ TIỀN] code: CK-005, type: bank
  "── LỊCH SỬ GIAO DỊCH ──"
  "TK: ****3421 — NGUYỄN VĂN MINH"
  "────────────────────────────────"
  "15/10  Ánh Sáng TL    -500,000đ"
  "       'Lộc bảo hộ thi cử'"
  "18/10  Ánh Sáng TL  -1,200,000đ"
  "       'Bùa may mắn cao cấp'"
  "22/10  Ánh Sáng TL  -1,500,000đ"
  "       'Lộc đặc biệt Thầy niệm'"
  "────────────────────────────────"
  "TỔNG:            -3,200,000đ" ← màu đỏ đậm
  ""
  "Số dư còn lại: 847,500đ"

Sau khi mở đủ 3+ cards → PUZZLE slide up từ dưới:
  Title: "📋 Điền vào báo cáo:"
  "Nguồn gốc CHÍNH khiến Minh sa vào là gì?"
  
  4 radio cards lớn có icon + mô tả ngắn:
    A. 🏭 Kinh tế-xã hội — em bị áp bức, thiếu tiền
    B. 💭 Tâm lý — lo âu, bất lực trước áp lực thi ← ĐÚNG
    C. 🔍 Nhận thức — khoa học chưa giải thích hết
    D. ⚔️ Chính trị — bị kẻ xấu lợi dụng có chủ đích

  Sai: shake animation + wrong sound + attempts++
  3 lần sai → hint amber:
    "💡 Đọc lại Nhật ký (NK-001) và Ghi chú Tâm lý (TL-004).
    Minh đang trong trạng thái nào TRƯỚC khi gặp Thầy Thanh?"

  Đúng: correct sound
    → ConnectionLines animate: NHẬT KÝ ── LỌ THUỐC ── "NGUỒN GỐC TÂM LÝ"
    → StampOverlay: "ĐÃ HIỂU" xanh lá
    → 2s → Phase 2

=== PHASE 2 — "NHẬN DIỆN BẪY" ===
Header: "GIAI ĐOẠN 2/4 — NHẬN DIỆN BẪY"
Subtitle: "Scroll điện thoại Minh — phân loại nhanh trước khi Thầy Thanh gọi đến..."

THÊM: mini countdown timer phụ 90 giây riêng cho phase này
  Hiện góc trên board: "⚠️ Thầy Thanh đang gọi vào... [0:90]"
  Nếu hết 90s chưa xong: cảnh báo đỏ nhấp nháy nhưng KHÔNG game over
  (chỉ tạo áp lực tâm lý, không phạt)

Board layout thay đổi:
  Trái: 6 chat bubble draggable cards (style tin nhắn messenger)
  Phải: 2 drop zones dọc thay FileViewer:
    Zone trên: "📁 TÍN NGƯỠNG HỢP PHÁP" border #00cc44
    Zone dưới: "🪤 BẪY — MÊ TÍN DỊ ĐOAN" border #cc0000

6 tin nhắn draggable, chat bubble style có avatar:
  1. 👤 "Thắp hương tưởng nhớ tổ tiên ngày giỗ 🙏"
     → TÍN NGƯỠNG
  2. 🔮 "Mua lộc 500k để được phù hộ thi đậu ✨"
     → MÊ TÍN
  3. 👤 "Thờ cúng Hùng Vương — nhớ về cội nguồn 🇻🇳"
     → TÍN NGƯỠNG
  4. 🔮 "Tháng này ai chưa nộp tiền coi chừng ⚠️⚠️"
     → MÊ TÍN
  5. 👤 "Cầu nguyện bình an cho gia đình trước chuyến đi"
     → TÍN NGƯỠNG
  6. 🔮 "Bùa đặc biệt 2tr, đảm bảo điểm 10 cuối kỳ 💯"
     → MÊ TÍN

Nút "KIỂM TRA" khi drag đủ 6:
  Đúng ≥ 5/6: highlight đúng xanh, sai đỏ
  → correct sound → StampOverlay: "BẪY ĐÃ LỘ" cam
  Sai: wrong sound + attempts++
  3 lần sai → hint:
    "💡 Tín ngưỡng = lòng biết ơn, hướng thiện, KHÔNG đòi tiền.
    Mê tín = đe dọa, ép buộc, trục lợi kinh tế."

=== PHASE 3 — "BIẾT LUẬT" ===
Header: "GIAI ĐOẠN 3/4 — BIẾT LUẬT"
Subtitle: "Bạn search Google để hiểu quyền lợi của Minh..."

Board trái: 1 card lớn [📚 LUẬT TN 2016] + 4 tình huống card nhỏ hơn

[📚 LUẬT TN 2016] type: law, code: PL-006
  Render dạng official document:
  "── LUẬT TÍN NGƯỠNG, TÔN GIÁO 2016 ──"
  "Số: 02/2016/QH14"
  ""
  "Điều 5. Hành vi bị nghiêm cấm:"
  "Lợi dụng tín ngưỡng, tôn giáo để:"
  "• Xâm phạm an ninh, trật tự xã hội"
  "• Gây tổn hại sức khỏe, tài sản"
  "• Hoạt động mê tín dị đoan"
  "• Trục lợi cá nhân"

Phải (thay FileViewer): PUZZLE format mới "Phán quyết nhanh"
  Instruction: "Từng tình huống sẽ hiện ra. Bạn phán quyết:"
  
  2 nút lớn luôn visible:
    [⚖️ HỢP PHÁP]     [🚫 VI PHẠM PHÁP LUẬT]
  
  4 tình huống xuất hiện tuần tự (framer motion slide in từ phải):
  
  Tình huống 1:
    "Minh thắp hương thờ cúng
    tổ tiên tại nhà mỗi tuần."
    → HỢP PHÁP ✓
    Feedback đúng: "✅ Tín ngưỡng truyền thống
    được pháp luật bảo hộ."
  
  Tình huống 2:
    "Thầy Thanh nhắn: 'Không nộp
    tiền tháng này sẽ bị trừng phạt.'"
    → VI PHẠM ✓
    Feedback đúng: "🚫 Đe dọa, ép nộp tiền —
    vi phạm Điều 5 Luật TN 2016."
  
  Tình huống 3:
    "Minh đi chùa cầu bình an
    trước kỳ thi cuối kỳ."
    → HỢP PHÁP ✓
    Feedback đúng: "✅ Thực hành tín ngưỡng
    bình thường, không vụ lợi."
  
  Tình huống 4:
    "Thầy Thanh bán 'bùa đặc biệt'
    2 triệu, tự xưng có phép thuật."
    → VI PHẠM ✓
    Feedback đúng: "🚫 Trục lợi tâm linh —
    dấu hiệu lừa đảo Điều 174 BLHS."

  Feedback sai: shake + wrong sound
  Đúng cả 4 → correct sound
    → ConnectionLine nối LUẬT với 2 tình huống vi phạm
    → StampOverlay: "ĐÃ HIỂU LUẬT" vàng
    → Phase 4

=== PHASE 4 — "GIẢI CỨU MINH" ===
Header: "GIAI ĐOẠN 4/4 — GIẢI CỨU MINH"

INTRO DRAMATIQUE trước khi hiện board:
  Overlay tối, text xuất hiện:
  "12:00 SA."
  "Bạn đứng trước cửa phòng Minh."
  "Gõ cửa."
  "[tiếng gõ cửa — Web Audio]"
  "Đây là lúc quyết định."
  → 3s → board xuất hiện

Board: 5 sticky notes màu khác nhau xáo trộn random
  Dùng @dnd-kit/sortable để kéo sắp xếp

5 hành động (màu note riêng):
  🟡 "Lắng nghe — thừa nhận áp lực thi của Minh"    → pos 1
  🟠 "Phân tích — học thức mà tin bùa chú, mâu thuẫn?" → pos 2
  🟣 "Nhắc lại truyền thống thờ cúng tổ tiên gia đình" → pos 3
  🔵 "Tư vấn tài chính — ngừng chuyển tiền cho nhóm"  → pos 4
  🔴 "Báo cơ quan chức năng nếu lừa đảo quy mô lớn"  → pos 5

PREVIEW PANEL bên phải (đây là feature mới quan trọng):
  Khi kéo 1 card lên vị trí số 1, preview panel hiện ngay:
  
  Nếu pos 1 = "Lắng nghe...":
    "✅ Minh cảm thấy được tôn trọng.
    Em bắt đầu mở lòng chia sẻ.
    → Đúng nguyên tắc MLN:
    giải quyết mặt TƯ TƯỞNG trước"
    border xanh lá
  
  Nếu pos 1 = "Báo cơ quan...":
    "⚠️ Minh đóng cửa, không nghe.
    Cảm thấy bị phản bội, càng tin Thầy hơn.
    → Sai: cưỡng bức tư tưởng
    phản tác dụng tâm lý"
    border đỏ
  
  Nếu pos 1 = "Tư vấn tài chính...":
    "⚠️ Minh phòng thủ ngay lập tức.
    Em nghĩ bạn chỉ quan tâm đến tiền.
    → Sai: chưa xây dựng được lòng tin"
    border cam
  
  Nếu pos 1 = "Phân tích mâu thuẫn...":
    "⚠️ Minh cảm thấy bị công kích.
    Em chưa sẵn sàng nghe lý lẽ khi
    chưa được lắng nghe cảm xúc trước."
    border vàng
  
  Nếu pos 1 = "Nhắc truyền thống...":
    "🟡 Minh lắng nghe một chút.
    Nhưng chưa đủ — em cần được
    thừa nhận cảm xúc trước tiên."
    border vàng nhạt

Label thứ tự tự động: ① ② ③ ④ ⑤ theo vị trí hiện tại

Instruction text dưới board:
  "Kéo để sắp xếp đúng thứ tự ưu tiên.
  Nguyên tắc MLN: Tư tưởng → Nhận thức → Pháp lý"

Nút "THỰC HIỆN KẾ HOẠCH":
  Validate:
    pos 1 = "Lắng nghe..." → BẮT BUỘC đúng
    pos 5 = "Báo cơ quan..." → BẮT BUỘC đúng
    pos 2-4 sai lệch ±1 chấp nhận
  
  Sai: wrong sound + attempts++
  3 lần sai → hint:
    "💡 Nguyên tắc MLN: TƯ TƯỞNG trước
    (lắng nghe → phân tích → truyền thống)
    PHÁP LÝ sau khi có vi phạm rõ ràng."
  
  Đúng: correct sound
    → ConnectionLines nối 5 nodes thành chuỗi
    → StampOverlay: "CASE CLOSED 🔴" to nhất, màu đỏ
    → caseClose sound
    → 2.5s → Ending

=== ENDING ===
Full screen #0d0d0d

Sequence animation:
  [0s] Màn hình tối
  [0.5s] Text fade in dòng 1:
    "Bạn ngồi nói chuyện với Minh đến 2 giờ sáng."
  [2s] Dòng 2:
    "Minh không trả lời ngay."
  [4s] Dòng 3:
    "Nhưng sáng hôm sau —"
  [5.5s] Dòng 4 — màu vàng, lớn hơn:
    "em nhắn tin: 'Anh/chị ơi... em nghĩ lại rồi.'"
  [7s] Fade in document:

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
║  ② Bản chất: Mê tín dị đoan,         ║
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
║  Thời gian: [MM:SS]                  ║
║                                       ║
╚═══════════════════════════════════════╝

4 stamps nhỏ hàng dưới:
  ĐÃ HIỂU ✓  BẪY LỘ ✓  BIẾT LUẬT ✓  CASE CLOSED ✓

Nút "[ ĐIỀU TRA LẠI ]" → reset state

=== KỸ THUẬT ===
- useReducer cho toàn bộ state, không dùng useState rời
- AudioContext lazy init sau user click đầu tiên
- @dnd-kit/core cho Phase 2, @dnd-kit/sortable cho Phase 4
- framer motion AnimatePresence cho phase transitions
- StampOverlay: framer motion scale bounce + auto dismiss
- ConnectionLine: SVG pathLength animation draw effect
- EvidenceCard positions dùng % để responsive
- Preview panel Phase 4: update realtime khi kéo (onDragEnd event)
- Mini timer Phase 2: useState local, chỉ visual pressure không game over
- Mobile < 768px: puzzle stack dọc, board full width
- Tất cả text tiếng Việt có dấu đầy đủ
