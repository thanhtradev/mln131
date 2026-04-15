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

// Phase 1 cross-reference puzzle
export const PHASE1_CROSS_REF = {
  left: [
    { id: 'cl1', text: 'Nhật ký 14/10:\n"sợ quá, không biết có qua không"' },
    { id: 'cl2', text: 'Lọ thuốc:\n"uống mỗi đêm, không ngủ được"' },
    { id: 'cl3', text: 'Ví tiền:\n"3 lần chuyển tiền tăng dần"' },
  ],
  right: [
    { id: 'cr1', text: 'GHI CHÚ TÂM LÝ:\n"nguồn gốc tâm lý — sợ hãi, bất an"' },
    { id: 'cr2', text: 'Nhật ký 16/10:\n"tìm Thầy Thanh khi lo âu"' },
    { id: 'cr3', text: 'Điện thoại:\n"Thầy Thanh không đăng ký chính thức"' },
  ],
  pairs: [['cl1', 'cr1'], ['cl2', 'cr2'], ['cl3', 'cr3']],
}

// Phase 3 new evidence files
export const PHASE3_BLHS_FILE = {
  id: 'blhs_174',
  icon: '📜',
  label: 'ĐIỀU 174 BLHS',
  position: { top: '50%', left: '5%' },
  rotation: -2,
  code: 'HS-007',
  type: 'law',
  unlockedBy: 'luat_2016',
  content: {
    title: 'BỘ LUẬT HÌNH SỰ 2015',
    articles: [
      'Điều 174. Tội lừa đảo chiếm đoạt tài sản:',
      '',
      'Người nào bằng thủ đoạn gian dối',
      'chiếm đoạt tài sản của người khác',
      'trị giá từ 2.000.000đ trở lên...',
      '',
      'thì bị phạt cải tạo không giam giữ',
      'đến 03 năm hoặc phạt tù từ 06 tháng',
      'đến 03 năm.',
    ],
  },
}

export const PHASE3_SEARCH_FILE = {
  id: 'search_results',
  icon: '🖥️',
  label: 'KẾT QUẢ SEARCH',
  position: { top: '20%', left: '65%' },
  rotation: 2,
  code: 'WB-008',
  type: 'browser',
  unlockedBy: null,
  content: {
    url: 'google.com/search?q=bán+bùa+online+lừa+đảo',
    summary: 'Khoảng 1,240,000 kết quả (0.42 giây)',
    results: [
      {
        title: 'Công an TP.HCM khởi tố nhóm bán "lộc tâm linh" online',
        snippet: 'Chiếm đoạt hơn 500 triệu đồng từ hàng trăm nạn nhân qua mạng xã hội...',
      },
      {
        title: 'Cảnh báo: Hàng trăm sinh viên bị lừa qua group Facebook tâm linh mùa thi',
        snippet: 'Các nhóm online lợi dụng áp lực thi cử để dụ dỗ sinh viên nộp tiền mua "lộc"...',
      },
      {
        title: 'Thầy phong thủy online lĩnh 7 năm tù vì lừa đảo dưới danh nghĩa tâm linh',
        snippet: 'Bị cáo đã thu tiền từ hàng trăm nạn nhân trong 2 năm với chiêu "bùa đặc biệt"...',
      },
    ],
  },
}

// Phase 3 law drag puzzle data
export const PHASE3_LAW_TAGS = [
  {
    id: 'tag_dieu24',
    label: '📜 Điều 24 HP 2013',
    desc: 'Quyền tự do tín ngưỡng',
    color: '#0d1a0d',
    border: '#00cc44',
  },
  {
    id: 'tag_dieu5',
    label: '📜 Điều 5 Luật TN 2016',
    desc: 'Nghiêm cấm trục lợi tâm linh',
    color: '#1a1a00',
    border: '#ffaa00',
  },
  {
    id: 'tag_dieu174',
    label: '📜 Điều 174 BLHS',
    desc: 'Lừa đảo chiếm đoạt tài sản',
    color: '#1a0000',
    border: '#cc0000',
  },
]

export const PHASE3_LAW_SITUATIONS = [
  {
    id: 'lsit1',
    text: 'Minh thắp hương\nthờ cúng tổ tiên tại nhà',
    correctTag: 'tag_dieu24',
    hint: 'Tín ngưỡng truyền thống\n→ được hiến pháp bảo hộ',
  },
  {
    id: 'lsit2',
    text: "Thầy Thanh:\n'Không nộp tiền sẽ bị trừng phạt'",
    correctTag: 'tag_dieu5',
    hint: 'Đe dọa, ép buộc\n→ hành vi bị nghiêm cấm',
  },
  {
    id: 'lsit3',
    text: 'Thầy Thanh thu 3.2 triệu\ntừ Minh qua bán lộc/bùa',
    correctTag: 'tag_dieu174',
    hint: 'Chiếm đoạt tài sản\n→ dấu hiệu lừa đảo',
  },
]

// Phase 4 dialogue tree
export const PHASE4_DIALOGUE_ROUNDS = [
  {
    id: 'r1',
    situation: 'Minh mở cửa, mặt mệt mỏi.\nMinh: "Anh/chị... có chuyện gì vậy?"',
    choices: [
      {
        id: 'r1a',
        text: '"Em biết em đang bị lừa không?"',
        response: 'Minh: "Anh/chị không hiểu gì hết!" [đóng cửa]',
        trustDelta: -15,
        nextRound: 'r1',
        type: 'bad',
        explanation: 'Phán xét trực tiếp khiến Minh phòng thủ. Em cảm thấy bị tấn công.',
      },
      {
        id: 'r1b',
        text: '"Em có ổn không? Trông em mệt lắm."',
        response: 'Minh: "Em... lo thi quá anh/chị ơi..."',
        trustDelta: 10,
        nextRound: 'r2',
        type: 'best',
      },
      {
        id: 'r1c',
        text: '"Anh/chị cần nói chuyện về tài chính của em."',
        response: 'Minh: "Tiền của em, em có quyền tiêu mà."',
        trustDelta: -5,
        nextRound: 'r2',
        type: 'okay',
        explanation: 'Bắt đầu bằng tiền khiến Minh cảm thấy bị kiểm soát.',
      },
    ],
  },
  {
    id: 'r2',
    situation: 'Minh: "Mà Thầy Thanh nói em có duyên,\nsẽ được phù hộ thi đậu..."',
    choices: [
      {
        id: 'r2a',
        text: '"Thầy đó lừa đảo, em ngu quá!"',
        response: 'Minh tức giận, đóng lòng lại.',
        trustDelta: -20,
        nextRound: 'r2',
        type: 'bad',
        explanation: 'Xúc phạm trực tiếp → Minh càng bảo vệ niềm tin của mình.',
      },
      {
        id: 'r2b',
        text: '"Nhà mình thờ cúng tổ tiên lâu đời,\ntổ tiên mình phù hộ mình thôi em."',
        response: 'Minh: "Ừ... em cũng nghĩ vậy..."',
        trustDelta: 10,
        nextRound: 'r3',
        type: 'best',
      },
      {
        id: 'r2c',
        text: '"Em đã kiểm tra thông tin Thầy chưa?"',
        response: 'Minh: "Chưa... nhưng mọi người đều tin mà..."',
        trustDelta: 5,
        nextRound: 'r3',
        type: 'okay',
      },
    ],
  },
  {
    id: 'r3',
    situation: 'Minh: "Nhưng khoa học cũng không giải thích\nđược hết mọi thứ mà.\nSao biết chắc Thầy Thanh là lừa đảo?"',
    choices: [
      {
        id: 'r3a',
        text: '"Vì Thầy lấy tiền và đe dọa em.\nĐó là lừa đảo dù có phép thuật hay không."',
        response: 'Minh lặng im, suy nghĩ...',
        trustDelta: 15,
        nextRound: 'r4',
        type: 'good',
      },
      {
        id: 'r3b',
        text: '"Em có thể kiểm tra:\nThầy có đăng ký hoạt động tôn giáo\nchính thức không?"',
        response: 'Minh: "Ừ... em chưa nghĩ đến điều đó..."',
        trustDelta: 20,
        nextRound: 'r4',
        type: 'best',
      },
      {
        id: 'r3c',
        text: '"Khoa học không giải thích được\nkhông có nghĩa là Thầy Thanh\ngiải thích được đúng."',
        response: 'Minh: "Hmm... nghe cũng có lý..."',
        trustDelta: 10,
        nextRound: 'r4',
        type: 'good',
      },
    ],
  },
  {
    id: 'r4',
    situation: 'Minh: "Vậy... em phải làm gì bây giờ?\nEm đã chuyển tiền rồi..."',
    trustGated: true,
    choicesHigh: [
      {
        id: 'r4_high',
        text: '"Đây là dấu hiệu lừa đảo theo Điều 174 BLHS.\nEm có thể trình báo công an để lấy lại tiền."',
        response: 'Minh: "Thật không? Em không biết điều đó..."',
        trustDelta: 15,
        type: 'best',
      },
    ],
    choicesLow: [
      {
        id: 'r4_low',
        text: '"Anh/chị không chắc, nhưng mình tìm hiểu cùng nhé."',
        response: 'Minh: "Thôi... để em nghĩ thêm."',
        trustDelta: 5,
        type: 'okay',
      },
    ],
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
