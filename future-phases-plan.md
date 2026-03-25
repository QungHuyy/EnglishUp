# EnglishUp - Kế Hoạch Phát Triển Các Phase Tiếp Theo (Phase 6 - 10)

Sau khi hoàn thiện nền tảng cơ bản, CMS quản trị, trải nghiệm học tương tác (Text, Video, Quiz, Flashcard), và Tích hợp Gia sư AI, dưới đây là kế hoạch đề xuất cho các giai đoạn tiếp theo để biến EnglishUp thành một nền tảng EdTech toàn diện và gây nghiện.

## Phase 6: Gamification & Giữ Chân Người Dùng (Retention & Engagement)
*Mục tiêu: Áp dụng các kỹ thuật thiết kế trò chơi để tăng động lực học tập mỗi ngày.*
- **EXP & Coin System (Hệ thống Điểm / Tiền ảo)**: Thưởng điểm kinh nghiệm (EXP) hoặc Coins khi hoàn thành bài học, trả lời đúng 100% Quiz, hoặc đạt cột mốc mới.
- **Daily Streaks (Chuỗi ngày học)**: Đếm chuỗi ngày vào học liên tiếp. Có cơ chế "Đóng băng chuỗi" (Streak Freeze) mua bằng Coins.
- **Leaderboard (Bảng xếp hạng)**: Xếp hạng học viên theo Tuần/Tháng dựa trên số EXP kiếm được, phân rạch năng lực (Đồng, Bạc, Vàng).
- **Achievements & Badges (Danh hiệu/Huy hiệu)**: Mở khoá thành tựu động viên người dùng (VD: "Cú đêm" - học sau 10h tối, "Master Từ vựng" - đúng 100 câu Flashcard).

## Phase 7: Luyện Nói & Đánh Giá Phát Âm Nâng Cao (Speaking & Pronunciation)
*Mục tiêu: Đưa ứng dụng vượt xa việc chỉ dạy kiến thức thụ động bằng cách luyện giao tiếp thực tế.*
- **Audio Recording (Khối ghi âm)**: Tích hợp ghi âm microphone viền trình duyệt / PWA.
- **Pronunciation Assessment (Chấm điểm phát âm)**: Gửi file audio lên AI (Gemini Audio API / Whisper / Speech API) để phân tích độ chính xác, trọng âm, và chỉ ra từ phát âm sai.
- **AI Voice Roleplay (Đóng vai giao tiếp)**: Nâng cấp `AiChatSession` thành dạng đàm thoại giọng nói. AI sẽ tự động "đọc" câu trả lời (Text-to-Speech) và chấm điểm nói người dùng.

## Phase 8: Tính Năng Cộng Đồng & Mạng Xã Hội Học Tập (Social & Community)
*Mục tiêu: Xây dựng một không gian học tập có tính tương tác giữa con người với con người.*
- **Discussion Board (Khu vực thảo luận)**: Ở cuối mỗi bài học (`LessonPlayer`), có phần "Hỏi đáp" để học viên bình luận, chia sẻ cách học và giảng viên có thể giải đáp cộng đồng.
- **Public Profile & Avatar**: Trang cá nhân công khai hiển thị tiến độ và danh hiệu. Cửa hàng dùng Coins mua Avatar/Khung viền.
- **Friend System & Thách đấu**: Kết bạn, theo dõi tiến độ của bạn bè và tạo các "Thử thách nhóm" (Group Challenges).

## Phase 9: Phân Tích Dữ Liệu & Báo Cáo Chuyên Sâu (Analytics & Reporting)
*Mục tiêu: Cung cấp insight mạnh mẽ cho Admin để cải thiện chất lượng khoá học và kinh doanh.*
- **Advanced Admin Dashboard**: Biểu đồ thống kê MAU/DAU (Monthly/Daily Active Users), số lượng đăng ký mới theo thời gian.
- **Course Drop-off Analytics**: Phân tích biểu đồ "rơi rụng" - học viên thường bỏ dở (churn) nhiều nhất ở bài học nào, Module nào quá khó?
- **AI Insights**: Dùng AI phân tích toàn bộ lịch sử lỗi sai của học sinh trong Quiz/Chat để tự động nhắc nhở và đề xuất nội dung ôn tập (Review sessions).

## Phase 10: Thương Mại Hoá Cơ Bản (Monetization & Subscriptions)
*Mục tiêu: Bắt đầu sinh doanh thu từ ứng dụng.*
- **Freemium & Premium Tiers**: Khoá chức năng cao cấp (Ví dụ: Chấm điểm phát âm AI, Chat AI Tutor chỉ cho 5 tin nhắn/ngày đối với tài khoản Free).
- **Payment Gateway (Cổng thanh toán)**: Tích hợp Stripe / PayPal (Quốc tế) hoặc MoMo/VNPay (Nội địa) để mua các gói PRO (Tháng/Năm).
- **Promo Codes**: Mã giảm giá, Affiliate link để triển khai các chiến dịch Marketing.

---
**Ghi chú**: Tùy theo nhu cầu thực tế và định hướng ưu tiên kinh doanh, chúng ta có thể chọn đẩy nhanh Phase 7 (Luyện nói AI) lên làm trước nếu muốn ứng dụng có lợi thế cạnh tranh về công nghệ, hoặc làm Phase 6 (Gamification) để ứng dụng trông "Vui" hơn trước đoạn Launching.
