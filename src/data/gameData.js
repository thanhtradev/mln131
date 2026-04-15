export const PHASE1_CARDS = [
  {
    id: 'nhat_ky',
    icon: '📔',
    label: 'NHẬT KÝ',
    position: { top: '15%', left: '10%' },
    rotation: -5,
    unlockedBy: null,
    code: 'NK-001',
    type: 'diary',
    content: {
      title: 'NHẬT KÝ CÁ NHÂN',
      entries: [
        {
          date: '📅 14/10',
          text: 'Thi sắp tới rồi... mình sợ quá. Ôn mãi mà không vào. Không biết có qua không.',
        },
        {
          date: '📅 16/10',
          text: 'Có người trong group giới thiệu Thầy Thanh. Thầy Thanh nói chỉ cần thành tâm là sẽ được phù hộ. Mình thử xem sao...',
        },
        {
          date: '📅 18/10',
          text: 'Khoa học chưa giải thích được hết mọi thứ mà. Mua lộc cũng không sao, chỉ 500k thôi.',
        },
      ],
    },
  },
  {
    id: 'group_chat',
    icon: '💬',
    label: 'GROUP CHAT',
    position: { top: '10%', left: '45%' },
    rotation: 3,
    unlockedBy: null,
    code: 'GC-002',
    type: 'chat',
    content: {
      messages: [
        { sender: 'Thầy Thanh 🔮', text: 'Minh ơi em có duyên với Thầy lắm 🙏', isTeacher: true },
        { sender: 'Thầy Thanh 🔮', text: 'Thầy thấy vận em tháng này không tốt 😔', isTeacher: true },
        { sender: 'Thầy Thanh 🔮', text: 'Cần lộc bảo hộ ngay kẻo thi rớt ⚠️', isTeacher: true },
        { sender: 'Minh', text: 'Dạ con lo quá Thầy ơi...', isTeacher: false },
        { sender: 'Thầy Thanh 🔮', text: 'Mua lộc 500k, Thầy niệm chú cho đậu 100% ✨', isTeacher: true },
        { sender: 'Minh', text: 'Dạ con mua ạ 🙏', isTeacher: false },
        { sender: '[System]', text: 'Minh đã chuyển 500,000đ', isSystem: true },
      ],
    },
  },
  {
    id: 'chuyen_khoan',
    icon: '💰',
    label: 'CHUYỂN KHOẢN',
    position: { top: '50%', left: '25%' },
    rotation: -3,
    unlockedBy: 'nhat_ky',
    code: 'CK-003',
    type: 'bank',
    content: {
      account: 'TK: ****3421',
      transactions: [
        { date: '15/10', to: 'Ánh Sáng TL', amount: '-500,000đ', note: 'Lộc bảo hộ thi' },
        { date: '18/10', to: 'Ánh Sáng TL', amount: '-1,200,000đ', note: 'Bùa may mắn cao cấp' },
        { date: '22/10', to: 'Ánh Sáng TL', amount: '-1,500,000đ', note: 'Lộc đặc biệt Thầy niệm' },
      ],
      total: '-3,200,000đ',
    },
  },
  {
    id: 'ho_so_tam_ly',
    icon: '🧠',
    label: 'HỒ SƠ TÂM LÝ',
    position: { top: '55%', left: '60%' },
    rotation: 6,
    unlockedBy: 'group_chat',
    code: 'TL-004',
    type: 'diary',
    content: {
      title: 'PHÂN TÍCH TÂM LÝ',
      entries: [
        { date: '', text: 'Đối tượng: SV năm 3, áp lực thi cử cao' },
        { date: '', text: 'Biểu hiện: lo âu, mất ngủ, thiếu tự tin' },
        { date: '', text: '' },
        { date: 'THEO MÁC-LÊNIN:', text: 'Tôn giáo nảy sinh từ 3 nguồn gốc:' },
        { date: '①', text: 'Kinh tế-xã hội: bất lực trước tự nhiên/xã hội' },
        { date: '②', text: 'Nhận thức: khoảng cách "biết" và "chưa biết"' },
        { date: '③', text: 'Tâm lý: sợ hãi, bất an trước biến cố' },
        { date: '', text: '' },
        { date: '→', text: 'Trường hợp Minh: nguồn gốc TÂM LÝ là chủ đạo' },
        { date: '', text: 'Áp lực thi → lo âu → tìm chỗ dựa siêu nhiên' },
      ],
    },
  },
  {
    id: 'thay_thanh',
    icon: '👤',
    label: 'THẦY THANH',
    position: { top: '20%', left: '72%' },
    rotation: -7,
    unlockedBy: ['chuyen_khoan', 'ho_so_tam_ly'],
    code: 'TT-005',
    type: 'profile',
    content: {
      name: "Nguyễn Văn T. (alias 'Thầy Thanh')",
      age: 34,
      declared: 'Thầy tâm linh, người dẫn đường',
      actual: 'Không có bằng cấp, không thuộc tổ chức tôn giáo nào',
      activity: 'Lập group online 247 thành viên',
      income: '> 500 triệu/năm',
      status: '🔴 ĐANG ĐIỀU TRA',
    },
  },
]

export const PHASE1_CONNECTIONS = [
  { from: 'nhat_ky', to: 'ho_so_tam_ly' },
  { from: 'ho_so_tam_ly', to: 'group_chat' },
]

export const PHASE2_MESSAGES = [
  {
    id: 'msg1',
    sender: '👤',
    text: 'Thắp hương tưởng nhớ tổ tiên ngày giỗ 🙏',
    correct: 'tin_nguong',
  },
  {
    id: 'msg2',
    sender: '🔮',
    text: 'Mua lộc 500k để được phù hộ thi đậu ✨',
    correct: 'me_tin',
  },
  {
    id: 'msg3',
    sender: '👤',
    text: 'Thờ cúng Hùng Vương — nhớ về cội nguồn 🇻🇳',
    correct: 'tin_nguong',
  },
  {
    id: 'msg4',
    sender: '🔮',
    text: 'Tháng này ai chưa nộp tiền sẽ gặp vận xui ⚠️',
    correct: 'me_tin',
  },
  {
    id: 'msg5',
    sender: '👤',
    text: 'Cầu nguyện bình an cho gia đình trước chuyến đi',
    correct: 'tin_nguong',
  },
  {
    id: 'msg6',
    sender: '🔮',
    text: 'Bùa đặc biệt 2 triệu, bảo đảm điểm 10 cuối kỳ 💯',
    correct: 'me_tin',
  },
]

export const PHASE3_LAW_FILE = {
  id: 'luat_2016',
  icon: '📚',
  label: 'LUẬT 2016',
  position: { top: '10%', left: '5%' },
  rotation: -2,
  code: 'PL-006',
  type: 'law',
  content: {
    title: 'LUẬT TÍN NGƯỠNG, TÔN GIÁO 2016',
    articles: [
      'Điều 5. Các hành vi bị nghiêm cấm:',
      'Lợi dụng tín ngưỡng, tôn giáo để:',
      '• Xâm phạm an ninh quốc gia, trật tự xã hội',
      '• Gây tổn hại sức khỏe, tài sản của người khác',
      '• Hoạt động mê tín dị đoan',
      '• Trục lợi cá nhân',
      'Nguồn: Luật số 02/2016/QH14',
    ],
  },
}

export const PHASE3_SITUATIONS = [
  {
    id: 'sit1',
    text: 'Ông A thờ cúng tổ tiên mỗi tuần tại nhà',
    correct: 'hop_phap',
    color: '#fef3c7',
  },
  {
    id: 'sit2',
    text: 'Nhóm X ép tín đồ nộp tiền, đe dọa trừng phạt',
    correct: 'vi_pham',
    color: '#fef3c7',
  },
  {
    id: 'sit3',
    text: 'Chị B đi chùa cầu bình an mỗi rằm',
    correct: 'hop_phap',
    color: '#fef3c7',
  },
  {
    id: 'sit4',
    text: "'Thầy Thanh' bán bùa online tự xưng có phép thuật",
    correct: 'vi_pham',
    color: '#fef3c7',
  },
]

export const PHASE4_ACTIONS = [
  {
    id: 'action1',
    text: 'Lắng nghe, thừa nhận áp lực thi cử của Minh',
    correctPos: 1,
    color: '#fbbf24',
  },
  {
    id: 'action2',
    text: 'Phân tích: học thức mà tin bùa chú — mâu thuẫn?',
    correctPos: 2,
    color: '#fb923c',
  },
  {
    id: 'action3',
    text: 'Nhắc lại truyền thống thờ cúng tổ tiên gia đình',
    correctPos: 3,
    color: '#a78bfa',
  },
  {
    id: 'action4',
    text: 'Tư vấn quản lý tài chính, ngừng nộp tiền',
    correctPos: 4,
    color: '#60a5fa',
  },
  {
    id: 'action5',
    text: 'Báo cơ quan chức năng nếu có lừa đảo quy mô',
    correctPos: 5,
    color: '#f87171',
  },
]
