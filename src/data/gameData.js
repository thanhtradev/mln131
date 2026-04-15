export const PHASE1_CARDS = [
  {
    id: 'nhat_ky',
    icon: '📔',
    label: 'NHẬT KÝ',
    position: { top: '15%', left: '8%' },
    rotation: -5,
    unlockedBy: null,
    code: 'NK-001',
    type: 'diary',
    content: {
      title: 'NHẬT KÝ CÁ NHÂN — MINH',
      entries: [
        {
          date: '📅 14/10',
          text: 'Thi sắp tới rồi...\nÔn mãi mà không vào đầu.\nSợ quá. Không biết có qua không.',
        },
        {
          date: '📅 16/10',
          text: 'Có người trong group giới thiệu Thầy Thanh.\nThầy nói chỉ cần thành tâm là sẽ được phù hộ.\nThử xem...',
        },
        {
          date: '📅 18/10',
          text: 'Khoa học cũng chưa giải thích được hết mọi thứ mà.\nMua lộc cũng không sao, 500k thôi.',
        },
      ],
    },
  },
  {
    id: 'dien_thoai',
    icon: '📱',
    label: 'ĐIỆN THOẠI',
    position: { top: '12%', left: '42%' },
    rotation: 3,
    unlockedBy: null,
    code: 'GC-002',
    type: 'chat',
    content: {
      messages: [
        { sender: 'Thầy Thanh 🔮', text: 'Minh ơi em có duyên với Thầy lắm 🙏', isTeacher: true },
        { sender: 'Thầy Thanh 🔮', text: 'Thầy thấy vận em tháng này k tốt 😔', isTeacher: true },
        { sender: 'Thầy Thanh 🔮', text: 'Cần lộc bảo hộ ngay kẻo thi rớt ⚠️', isTeacher: true },
        { sender: 'Minh', text: 'Dạ con lo quá Thầy ơi...', isTeacher: false },
        { sender: 'Thầy Thanh 🔮', text: 'Mua lộc 500k thầy niệm cho đậu 100% ✨', isTeacher: true },
        { sender: 'Minh', text: 'Dạ con mua ạ 🙏', isTeacher: false },
        { sender: '[System]', text: 'Minh đã chuyển 500,000đ • 16/10 23:14', isSystem: true },
        { sender: 'Thầy Thanh 🔮', text: 'Tháng sau nhớ gia hạn lộc nha con 😊', isTeacher: true },
      ],
    },
  },
  {
    id: 'lo_thuoc',
    icon: '💊',
    label: 'LỌ THUỐC',
    position: { top: '52%', left: '22%' },
    rotation: -3,
    unlockedBy: 'nhat_ky',
    code: 'TH-003',
    type: 'diary',
    content: {
      title: 'NHÃN THUỐC',
      entries: [
        { date: '', text: 'Clonazepam 0.5mg' },
        { date: '', text: 'Kê đơn: BS. Nguyễn Văn A' },
        { date: '', text: 'Hướng dẫn: Uống 1 viên trước khi ngủ khi có triệu chứng lo âu.' },
        { date: '', text: '' },
        { date: '── GHI CHÚ TAY CỦA MINH ──', text: '' },
        { date: '', text: 'uống mỗi đêm từ tuần trước thi 😔' },
        { date: '', text: 'ko ngủ được nếu ko uống' },
      ],
    },
  },
  {
    id: 'ghi_chu_tam_ly',
    icon: '🧠',
    label: 'GHI CHÚ TÂM LÝ',
    position: { top: '48%', left: '58%' },
    rotation: 6,
    unlockedBy: 'dien_thoai',
    code: 'TL-004',
    type: 'diary',
    content: {
      title: 'PHÂN TÍCH (góc nhìn Mác-Lênin)',
      entries: [
        { date: '', text: 'Tôn giáo/tín ngưỡng nảy sinh từ 3 nguồn:' },
        { date: '', text: '' },
        { date: '① KINH TẾ-XÃ HỘI', text: 'Bất lực trước tự nhiên/xã hội' },
        { date: '', text: '' },
        { date: '② NHẬN THỨC', text: "Khoảng cách 'biết' và 'chưa biết'" },
        { date: '', text: '' },
        { date: '③ TÂM LÝ  ← TRƯỜNG HỢP CỦA MINH', text: 'Sợ hãi, bất an trước biến cố\nÁp lực thi → lo âu → tìm chỗ dựa\nsiêu nhiên để kiểm soát giả tạo' },
        { date: '', text: '' },
        { date: '→', text: 'Học thức ≠ miễn dịch với nỗi sợ' },
      ],
    },
  },
  {
    id: 'vi_tien',
    icon: '💰',
    label: 'VÍ TIỀN',
    position: { top: '18%', left: '72%' },
    rotation: -7,
    unlockedBy: ['lo_thuoc', 'ghi_chu_tam_ly'],
    code: 'CK-005',
    type: 'bank',
    content: {
      account: 'TK: ****3421 — NGUYỄN VĂN MINH',
      transactions: [
        { date: '15/10', to: 'Ánh Sáng TL', amount: '-500,000đ', note: 'Lộc bảo hộ thi cử' },
        { date: '18/10', to: 'Ánh Sáng TL', amount: '-1,200,000đ', note: 'Bùa may mắn cao cấp' },
        { date: '22/10', to: 'Ánh Sáng TL', amount: '-1,500,000đ', note: 'Lộc đặc biệt Thầy niệm' },
      ],
      total: '-3,200,000đ',
      balance: 'Số dư còn lại: 847,500đ',
    },
  },
]

export const PHASE1_CONNECTIONS = [
  { from: 'nhat_ky', to: 'lo_thuoc' },
  { from: 'lo_thuoc', to: 'ghi_chu_tam_ly' },
]

export const PHASE2_MESSAGES = [
  { id: 'msg1', sender: '👤', text: 'Thắp hương tưởng nhớ tổ tiên ngày giỗ 🙏', correct: 'tin_nguong' },
  { id: 'msg2', sender: '🔮', text: 'Mua lộc 500k để được phù hộ thi đậu ✨', correct: 'me_tin' },
  { id: 'msg3', sender: '👤', text: 'Thờ cúng Hùng Vương — nhớ về cội nguồn 🇻🇳', correct: 'tin_nguong' },
  { id: 'msg4', sender: '🔮', text: 'Tháng này ai chưa nộp tiền coi chừng ⚠️⚠️', correct: 'me_tin' },
  { id: 'msg5', sender: '👤', text: 'Cầu nguyện bình an cho gia đình trước chuyến đi', correct: 'tin_nguong' },
  { id: 'msg6', sender: '🔮', text: 'Bùa đặc biệt 2tr, đảm bảo điểm 10 cuối kỳ 💯', correct: 'me_tin' },
]

export const PHASE3_LAW_FILE = {
  id: 'luat_2016',
  icon: '📚',
  label: 'LUẬT TN 2016',
  position: { top: '8%', left: '4%' },
  rotation: -2,
  code: 'PL-006',
  type: 'law',
  content: {
    title: 'LUẬT TÍN NGƯỠNG, TÔN GIÁO 2016',
    articles: [
      'Số: 02/2016/QH14',
      '',
      'Điều 5. Hành vi bị nghiêm cấm:',
      'Lợi dụng tín ngưỡng, tôn giáo để:',
      '• Xâm phạm an ninh, trật tự xã hội',
      '• Gây tổn hại sức khỏe, tài sản',
      '• Hoạt động mê tín dị đoan',
      '• Trục lợi cá nhân',
    ],
  },
}

export const PHASE3_SITUATIONS = [
  {
    id: 'sit1',
    text: 'Minh thắp hương thờ cúng tổ tiên tại nhà mỗi tuần.',
    correct: 'hop_phap',
    feedbackCorrect: '✅ Tín ngưỡng truyền thống\nđược pháp luật bảo hộ.',
    feedbackWrong: 'Đây là quyền tự do tín ngưỡng\nhợp pháp — không đòi tiền, không gây hại.',
  },
  {
    id: 'sit2',
    text: "Thầy Thanh nhắn: 'Không nộp tiền tháng này sẽ bị trừng phạt.'",
    correct: 'vi_pham',
    feedbackCorrect: '🚫 Đe dọa, ép nộp tiền —\nvi phạm Điều 5 Luật TN 2016.',
    feedbackWrong: 'Đây là hành vi đe dọa, ép buộc\nkinh tế — vi phạm Điều 5.',
  },
  {
    id: 'sit3',
    text: 'Minh đi chùa cầu bình an trước kỳ thi cuối kỳ.',
    correct: 'hop_phap',
    feedbackCorrect: '✅ Thực hành tín ngưỡng\nbình thường, không vụ lợi.',
    feedbackWrong: 'Đi chùa cầu bình an là tín ngưỡng\nbình thường, không vi phạm.',
  },
  {
    id: 'sit4',
    text: "Thầy Thanh bán 'bùa đặc biệt' 2 triệu,\ntự xưng có phép thuật.",
    correct: 'vi_pham',
    feedbackCorrect: '🚫 Trục lợi tâm linh —\ndấu hiệu lừa đảo Điều 174 BLHS.',
    feedbackWrong: 'Tự xưng có phép thuật để bán hàng thu\ntiền — trục lợi tâm linh, vi phạm luật.',
  },
]

export const PHASE4_ACTIONS = [
  {
    id: 'action1',
    text: 'Lắng nghe — thừa nhận áp lực thi của Minh',
    correctPos: 1,
    color: '#fbbf24',
    previewFeedback: {
      type: 'good',
      text: '✅ Minh cảm thấy được tôn trọng.\nEm bắt đầu mở lòng chia sẻ.\n→ Đúng nguyên tắc MLN:\ngiải quyết mặt TƯ TƯỞNG trước',
      border: '#00cc44',
    },
  },
  {
    id: 'action2',
    text: 'Phân tích — học thức mà tin bùa chú, mâu thuẫn?',
    correctPos: 2,
    color: '#fb923c',
    previewFeedback: {
      type: 'warn',
      text: '⚠️ Minh cảm thấy bị công kích.\nEm chưa sẵn sàng nghe lý lẽ khi\nchưa được lắng nghe cảm xúc trước.',
      border: '#ffd700',
    },
  },
  {
    id: 'action3',
    text: 'Nhắc lại truyền thống thờ cúng tổ tiên gia đình',
    correctPos: 3,
    color: '#a78bfa',
    previewFeedback: {
      type: 'neutral',
      text: '🟡 Minh lắng nghe một chút.\nNhưng chưa đủ — em cần được\nthừa nhận cảm xúc trước tiên.',
      border: '#ffdd88',
    },
  },
  {
    id: 'action4',
    text: 'Tư vấn tài chính — ngừng chuyển tiền cho nhóm',
    correctPos: 4,
    color: '#60a5fa',
    previewFeedback: {
      type: 'warn',
      text: '⚠️ Minh phòng thủ ngay lập tức.\nEm nghĩ bạn chỉ quan tâm đến tiền.\n→ Sai: chưa xây dựng được lòng tin',
      border: '#ff6600',
    },
  },
  {
    id: 'action5',
    text: 'Báo cơ quan chức năng nếu lừa đảo quy mô lớn',
    correctPos: 5,
    color: '#f87171',
    previewFeedback: {
      type: 'bad',
      text: '⚠️ Minh đóng cửa, không nghe.\nCảm thấy bị phản bội, càng tin Thầy hơn.\n→ Sai: cưỡng bức tư tưởng\nphản tác dụng tâm lý',
      border: '#cc0000',
    },
  },
]
