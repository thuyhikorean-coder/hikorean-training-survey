const questions = [
    {
        question: "Trong Quy tắc 1-3-1, con số \"3\" yêu cầu nhân sự phải làm gì khi có vấn đề phát sinh?",
        options: [
            "Đưa ra 3 nguyên nhân dẫn đến vấn đề.",
            "Hỏi ý kiến của 3 người liên quan trước khi báo cáo.",
            "Đưa ra ít nhất 3 phương án xử lý (phân loại từ rẻ đến đắt hoặc từ nhanh đến chậm).",
            "Trình bày 3 lựa chọn mà sếp bắt buộc phải làm."
        ],
        answer: 2,
        difficulty: "Trung bình",
        explanation: "Số 3 nghĩa là phải tự suy nghĩ và đưa ra ít nhất 3 phương án xử lý, phân loại rõ ràng (từ rẻ đến đắt, nhanh đến chậm) để sếp lựa chọn."
    },
    {
        question: "Trong \"Check-list chủ động 5 phút cuối ngày\", câu hỏi nào KHÔNG nằm trong danh sách nhân viên cần tự hỏi bản thân trước khi ra về?",
        options: [
            "Ngày mai có việc gì quan trọng nhất cần ưu tiên không?",
            "Có ai đang đợi thông tin từ mình không?",
            "Hôm nay mình đã hoàn thành được bao nhiêu phần trăm KPI?",
            "Cần chủ động gửi trước thông tin gì để người khác không phải hỏi?"
        ],
        answer: 2,
        difficulty: "Trung bình",
        explanation: "Check-list 5 phút cuối ngày tập trung vào việc chuẩn bị cho ngày mai và phối hợp đồng đội (thông tin chờ), không phải lúc để tính toán % KPI."
    },
    {
        question: "Khi khách hàng chê học phí năm 2026 cao, thay vì báo cáo \"không chốt được\", nhân viên Sale nên chủ động thực hiện giải pháp nào sau đây?",
        options: [
            "Tự ý đề xuất giảm giá trực tiếp cho khách để giữ chân.",
            "Lập bảng so sánh USP để chứng minh việc giá cao đi kèm cam kết đầu ra và học lại miễn phí. Sale sẽ vận dụng các phương án để chốt đơn thay vì bỏ cuộc.",
            "Lờ đi và tìm kiếm data khách hàng mới tiềm năng hơn.",
            "Xin ý kiến Marketing để đổi tệp khách hàng."
        ],
        answer: 1,
        difficulty: "Khó",
        explanation: "Chủ động là dùng bảng so sánh USP để chứng minh giá trị của trung tâm (cam kết đầu ra, học lại miễn phí) giúp khách thấy giá trị xứng đáng với giá tiền."
    },
    {
        question: "Trong bộ phận Sale, khi tỷ lệ sĩ số lớp thấp sát ngày khai giảng, phương án nào sau đây KHÔNG phải là một đề xuất chủ động hợp lý?",
        options: [
            "Gom lớp.",
            "Tăng ngân sách chạy quảng cáo (Ads) khẩn cấp.",
            "Tự ý lùi lịch khai giảng và thông báo sau cho sếp.",
            "Gọi lại cho tập khách hàng cũ."
        ],
        answer: 2,
        difficulty: "Khó",
        explanation: "Chủ động không phải là tự ý làm mà không báo cáo. Việc lùi lịch khai giảng ảnh hưởng lớn đến vận hành, phải báo sếp kèm phương án đề xuất."
    },
    {
        question: "Để tăng năng suất làm Content gấp 3 lần, bộ phận Marketing nên ứng dụng AI (ChatGPT/Claude) vào việc gì?",
        options: [
            "Tự động hóa việc đối soát ngân sách quảng cáo.",
            "Phân tích ghi âm của khách hàng.",
            "Tạo 50 tiêu đề \"thôi miên\" mỗi tuần và đề xuất quy trình làm Content.",
            "Thiết kế Mockup không gian check-in."
        ],
        answer: 2,
        difficulty: "Trung bình",
        explanation: "Dùng AI để tạo nhanh tiêu đề và nội dung thô giúp Marketing giải phóng sức lao động, tăng năng suất gấp nhiều lần."
    },
    {
        question: "Khi Sale báo \"data sai tệp\", nhân viên Marketing chủ động sẽ xử lý như thế nào?",
        options: [
            "Yêu cầu Sale tự tìm kiếm khách hàng thay thế.",
            "Cãi lại Sale vì cho rằng đã chạy đúng target.",
            "Chủ động dùng AI phân tích đoạn chat/ghi âm để tìm từ khóa khách hay hỏi, từ đó chỉnh lại mục tiêu quảng cáo.",
            "Tạm dừng ngay lập tức mọi chiến dịch quảng cáo."
        ],
        answer: 2,
        difficulty: "Khó",
        explanation: "Marketing chủ động sẽ phối hợp với Sale, dùng AI phân tích dữ liệu thực tế từ khách hàng để tối ưu hóa quảng cáo thay vì đổ lỗi."
    },
    {
        question: "Để khắc phục tình trạng học viên thiếu môi trường luyện nói, giáo viên nên hướng dẫn học viên sử dụng công cụ nào?",
        options: [
            "Google Sheets và Notion.",
            "Trello.",
            "Công cụ AI Voice như TalkPal, Character.ai để luyện tập 24/7 tại nhà.",
            "ChatGPT để viết luận tiếng Hàn."
        ],
        answer: 2,
        difficulty: "Trung bình",
        explanation: "Các công cụ AI Voice là giải pháp tối ưu năm 2026 giúp học viên có môi trường luyện tập mọi lúc mọi nơi."
    },
    {
        question: "Phân tích Case Study về giải quyết vấn đề, hành động \"Ém chuyện\" (chỉ xử lý phần ngọn để sếp không biết lỗi) sẽ dẫn đến hệ lụy nghiêm trọng nào?",
        options: [
            "Sếp đưa ra quyết định sai lầm, rủi ro bùng phát thành khủng hoảng truyền thông hoặc mất tiền đầu tư vào phần mềm lỗi.",
            "Khách hàng bị mất lòng ngay lập tức.",
            "Nhân viên bị sa thải vì vượt mặt cấp trên.",
            "Quy trình được sửa đổi nhưng tốn nhiều thời gian hơn."
        ],
        answer: 0,
        difficulty: "Khó",
        explanation: "Ém chuyện là 'chủ động độc hại'. Sếp cần thông tin trung thực để điều chỉnh chiến lược, nếu thiếu thông tin sẽ dẫn đến những quyết định sai lầm tiền tỷ."
    },
    {
        question: "Theo tài liệu, rào cản tâm lý lớn nhất khiến nhân viên chọn giải pháp an toàn \"đợi lệnh\" thay vì chủ động là gì?",
        options: [
            "Sự mơ hồ về quyền hạn.",
            "Nỗi sợ bị \"Sai\" và bị \"Phạt\".",
            "Kỹ năng thấp dẫn đến sự tự ti.",
            "Tư duy \"Việc này không có trong JD\"."
        ],
        answer: 1,
        difficulty: "Trung bình",
        explanation: "Nỗi sợ bị phạt khiến nhân sự co cụm lại. Hikorean cam kết không mắng khi nhân viên chủ động thử nghiệm thất bại để phá bỏ rào cản này."
    },
    {
        question: "Lộ trình thăng tiến \"Fast-track\" dành cho những nhân viên chủ động tại công ty được áp dụng theo tiêu chí nào?",
        options: [
            "Dựa trên số năm cống hiến, cần ít nhất 3 năm thâm niên và không vi phạm kỷ luật.",
            "Dựa trên doanh số, phải hoàn thành vượt mức 150% KPI trong 6 tháng liên tục.",
            "Không tính thâm niên, chỉ tính sáng kiến; nhân viên có thể lên Project Leader ngay lập tức nếu đề xuất và vận hành thành công dự án mới.",
            "Dựa trên việc tham gia và đạt điểm tuyệt đối trong tất cả các khóa đào tạo nội bộ."
        ],
        answer: 2,
        difficulty: "Khó",
        explanation: "Tại Hikorean, sự chủ động và sáng kiến là 'vé thông hành' nhanh nhất. Chỉ cần bạn giỏi và có giải pháp, bạn sẽ được trao quyền dẫn dắt dự án ngay."
    },
    {
        question: "Đối với bộ phận Admin/Trợ lý, khi sếp chuẩn bị đi công tác, hành động nào sau đây thể hiện sự chủ động làm việc hiệu quả nhất?",
        options: [
            "Đợi sếp gửi danh sách yêu cầu rồi mới bắt đầu đặt vé máy bay và phòng khách sạn.",
            "Chủ động lên kịch bản công tác (vé, xe, dự báo thời tiết) và đề xuất phương án đi lại tối ưu trước khi sếp yêu cầu.",
            "Hỏi sếp xem sếp thích đi hãng nào rồi chờ sếp phản hồi mới thực hiện.",
            "Tự ý đặt phương án rẻ nhất mà không cần quan tâm đến lịch trình làm việc của sếp."
        ],
        answer: 1,
        difficulty: "Khó",
        explanation: "Trợ lý giỏi là người 'đi trước sếp một bước', chuẩn bị sẵn mọi thông tin từ vé xe đến thời tiết để sếp chỉ việc lựa chọn phương án tốt nhất."
    },
    {
        question: "Theo tài liệu, hiểu nhầm nào sau đây về sự chủ động có thể dẫn đến khủng hoảng nếu nhân viên thực hiện sai cách?",
        options: [
            "Nghĩ chủ động là ôm đồm, làm thêm nhiều việc.",
            "Nghĩ chủ động là \"tự ý\" làm theo ý mình mà không báo cáo, xin ý kiến.",
            "Nghĩ chủ động là phải tự thân vận động một mình.",
            "Nghĩ chủ động là tìm lỗi sai của người khác để báo sếp."
        ],
        answer: 1,
        difficulty: "Khó",
        explanation: "Chủ động thực sự là tự giác trong khuôn khổ, phải luôn đề xuất xin ý kiến với những việc ngoài thẩm quyền để tránh khủng hoảng."
    }
];

let currentQuestionIndex = 0;
let score = 0;
let canAnswer = true;
let userName = "";
let userDept = "";

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const copyBtn = document.getElementById('copy-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionNum = document.getElementById('current-question-num');
const progressBar = document.getElementById('progress-bar');
const difficultyBadge = document.getElementById('difficulty');
const feedbackContainer = document.getElementById('feedback-container');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackTitle = document.getElementById('feedback-title');
const explanationText = document.getElementById('explanation-text');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const resultNameLabel = document.getElementById('result-user-name');
const resultDeptLabel = document.getElementById('result-user-dept');

// Start Quiz
startBtn.addEventListener('click', () => {
    userName = document.getElementById('user-name').value.trim();
    userDept = document.getElementById('user-dept').value;

    if (!userName || !userDept) {
        alert("Vui lòng điền đủ Tên và chọn Phòng ban nhé!");
        return;
    }

    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    loadQuestion();
});

function loadQuestion() {
    canAnswer = true;
    const currentQuestion = questions[currentQuestionIndex];

    currentQuestionNum.textContent = currentQuestionIndex + 1;
    progressBar.style.width = `${((currentQuestionIndex) / questions.length) * 100}%`;
    difficultyBadge.textContent = currentQuestion.difficulty;
    questionText.textContent = currentQuestion.question;

    optionsContainer.innerHTML = '';
    feedbackContainer.classList.add('hidden');

    currentQuestion.options.forEach((option, index) => {
        const optionCard = document.createElement('div');
        optionCard.className = 'option-card';
        optionCard.innerHTML = `
            <div class="option-label">${String.fromCharCode(65 + index)}</div>
            <div class="option-text">${option}</div>
        `;
        optionCard.addEventListener('click', () => selectOption(index, optionCard));
        optionsContainer.appendChild(optionCard);
    });
}

function selectOption(selectedIndex, selectedCard) {
    if (!canAnswer) return;
    canAnswer = false;

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuestion.answer;

    document.querySelectorAll('.option-card').forEach(card => card.classList.add('disabled'));

    if (isCorrect) {
        score++;
        selectedCard.classList.add('correct');
        showFeedback(true, currentQuestion.explanation);
    } else {
        selectedCard.classList.add('wrong');
        document.querySelectorAll('.option-card')[currentQuestion.answer].classList.add('correct');
        showFeedback(false, currentQuestion.explanation);
    }
}

function showFeedback(isCorrect, explanation) {
    feedbackContainer.classList.remove('hidden');
    if (isCorrect) {
        feedbackIcon.className = 'fas fa-check-circle';
        feedbackIcon.style.color = 'var(--success)';
        feedbackTitle.textContent = 'Câu trả lời chính xác!';
        feedbackTitle.style.color = 'var(--success)';
    } else {
        feedbackIcon.className = 'fas fa-times-circle';
        feedbackIcon.style.color = 'var(--danger)';
        feedbackTitle.textContent = 'Tiếc quá, chưa chính xác!';
        feedbackTitle.style.color = 'var(--danger)';
    }
    explanationText.textContent = explanation;
    progressBar.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');

    resultNameLabel.textContent = userName;
    resultDeptLabel.textContent = userDept;
    finalScore.textContent = score;

    if (score === questions.length) {
        resultMessage.textContent = "NGOẠI HẠNG! Bạn hoàn toàn thấu hiểu tư duy Hikorean 2026. Hãy trở thành Leader dẫn dắt tinh thần này nhé!";
    } else if (score >= 8) {
        resultMessage.textContent = "XUẤT SẮC! Bạn nắm rất vững định hướng chủ động. Hãy áp dụng 1-3-1 vào công việc ngay hôm nay.";
    } else {
        resultMessage.textContent = "CỐ GẮNG LÊN! Có vẻ bạn cần ôn lại tài liệu đào tạo để thấu hiểu hơn về tinh thần 'Chủ động - Vũ khí tối thượng'.";
    }
}

copyBtn.addEventListener('click', () => {
    const text = `KẾT QUẢ KHẢO SÁT HIKOREAN 2026\n👤 Nhân viên: ${userName}\n🏢 Phòng ban: ${userDept}\n🎯 Điểm số: ${score}/${questions.length}\nChúc mừng bạn đã hoàn thành khóa đào tạo!`;
    navigator.clipboard.writeText(text).then(() => {
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = 'Đã sao chép! <i class="fas fa-check"></i>';
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
        }, 2000);
    });
});

restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
});
