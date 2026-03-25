---
title: "NỀN TẢNG HỌC TIẾNG ANH (WEB + MOBILE)
Bộ tài liệu BRD + SRS + FRS + Detailed System Design"
lang: vi-VN
---

# Thông tin tài liệu

**Mục đích**: Đây là bộ tài liệu đặc tả nghiệp vụ, đặc tả hệ thống và đặc tả chức năng đủ chi tiết để dùng làm nguồn sự thật duy nhất cho việc lập trình hệ thống bằng AI trong IDE như Cursor/Windsurf.  
**Phạm vi phiên bản**: V1 có đầy đủ core learning platform, AI chatbot hỗ trợ học và AI speaking room.  
**Nguyên tắc thiết kế**:
- Hệ thống dùng nội bộ cho cá nhân và người quen, ưu tiên đơn giản nhưng logic phải chuẩn.
- Không hardcode nội dung bài học trong source code; mọi nội dung do Admin nhập vào Database.
- Course -> Module -> Lesson là khung nội dung cứng; còn nội dung chi tiết của lesson phải động theo cấu trúc block-based.
- Lesson type chỉ gồm `VIDEO`, `TEXT`, `QUIZ`; các kỹ năng nghe, nói, đọc, viết, từ vựng, ngữ pháp được cấu hình thông qua metadata và content blocks.
- Web và Mobile dùng chung backend API và chung business rules.

# BRD - Business Requirements Document

## Bối cảnh và bài toán
Nhu cầu là xây dựng một nền tảng học tiếng Anh dùng nội bộ để quản lý nội dung học tập tập trung và theo dõi tiến độ học. Hệ thống không chỉ phục vụ học từ vựng hay làm quiz, mà phải hỗ trợ đầy đủ các kỹ năng: từ vựng, ngữ pháp, nghe, nói, đọc, viết. Nội dung cần được vận hành theo dạng khung linh hoạt để Admin có thể tự nhập/sửa/mở rộng trong MongoDB mà không cần sửa mã nguồn.

Song song với phần học core, hệ thống cần có các công cụ AI để tăng hiệu quả học tập thực tế:
- chatbot hỗ trợ hỏi đáp trong lúc học;
- speaking room ảo cho role-play;
- writing feedback bằng AI;
- gợi ý sửa lỗi và luyện tập theo ngữ cảnh bài học.

## Mục tiêu kinh doanh và sản phẩm
1. Tạo một hệ thống học tiếng Anh nội bộ có thể dùng được ngay trên web và mobile.
2. Tập trung nội dung học vào một khung dữ liệu thống nhất và mở rộng được.
3. Đảm bảo mỗi khóa học/module/lesson có thể phân bổ kỹ năng hợp lý, không lệch hoàn toàn sang một kỹ năng duy nhất.
4. Cho phép Admin chủ động tạo khóa học, module, lesson, quiz và media mà không cần code thêm.
5. Theo dõi chính xác tiến độ học tập của từng user theo lesson/module/course.
6. Tích hợp AI ở đúng vai trò trợ lý học tập, nhưng không làm phá vỡ logic nghiệp vụ lõi.

## Stakeholders

| Nhóm | Vai trò |
| --- | --- |
| Product Owner / Chủ sở hữu | Định hướng sản phẩm, duyệt phạm vi, duyệt business rules, duyệt nghiệm thu. |
| Admin | Quản trị người dùng, khóa học, module, lesson, quiz, media, trạng thái publish, xem tiến độ. |
| User | Đăng ký, đăng nhập, học bài, làm bài tập, dùng AI tutor, speaking room, theo dõi tiến độ. |
| System Maintainer | Triển khai hệ thống, cấu hình môi trường, backup DB, giám sát log và lỗi. |

## Phạm vi trong phạm vi dự án

| Mục | Mô tả |
| --- | --- |
| Local Authentication | Đăng ký/đăng nhập trực tiếp bằng email và mật khẩu, lưu trong MongoDB, không dùng OAuth bên thứ ba. |
| Admin CMS | CRUD User, Course, Module, Lesson, Quiz, Media; publish/unpublish; sắp xếp thứ tự hiển thị. |
| Dynamic Content | Tất cả nội dung bài học được nhập từ Admin vào DB; hệ thống chỉ cung cấp khung và block renderer. |
| Learning Platform | User xem danh sách khóa học, học bài Text/Video/Quiz, lưu tiến độ, học tiếp từ điểm dở dang. |
| Balanced Skill Learning | Hệ thống hỗ trợ đầy đủ từ vựng, ngữ pháp, nghe, nói, đọc, viết; lesson có thể gắn nhiều skill tags. |
| AI Tutor | Chatbot hỗ trợ trong ngữ cảnh bài học và khóa học, trả lời, giải thích, tạo ví dụ, mini practice. |
| AI Speaking Room | Phòng speaking ảo có kịch bản, hội thoại nhiều lượt, chấm phản hồi cuối buổi, lưu transcript. |
| Writing Practice | Lesson có thể chứa writing prompt; user nộp bài và nhận AI feedback theo rubric. |
| Progress Tracking | Theo dõi lesson/module/course progress, điểm quiz, thời lượng học, speaking, writing. |
| Web + Mobile | Một backend dùng chung cho web user, mobile user và web admin. |

## Ngoài phạm vi dự án

| Mục | Mô tả |
| --- | --- |
| Thanh toán | Không có subscription, không có payment gateway, không có order/receipt. |
| Marketplace công khai | Không có catalog public cho người lạ, không có landing page marketing phức tạp. |
| Social/Community | Không có diễn đàn, comment công khai, feed, follower, leaderboard. |
| Live class / teacher scheduling | Không có lịch học với giáo viên thật hoặc video call thời gian thực giữa nhiều người dùng. |
| Certificate và billing report | Không phát hành chứng chỉ và không có hóa đơn. |
| Third-party login | Không Google/Facebook/Apple sign-in. |

## Actors

| Actor | Mô tả |
| --- | --- |
| Admin | Quyền cao nhất. Truy cập web admin portal. Toàn quyền CRUD nội dung và user. |
| User | Người học. Truy cập web user portal hoặc mobile app để học và theo dõi tiến độ. |

## Quy trình nghiệp vụ tổng thể từ đăng ký đến hoàn thành bài học

| Bước | Actor | Hành động | Phản hồi hệ thống |
| --- | --- | --- | --- |
| 1 | User | Mở app/web và đăng ký tài khoản. | Kiểm tra validation, tạo user, hash mật khẩu, khởi tạo phiên hoặc chuyển tới login. |
| 2 | User | Đăng nhập. | Xác thực local auth, trả token, nạp hồ sơ học tập cơ bản. |
| 3 | User | Xem danh sách khóa học. | Trả về catalog khóa học đã publish. |
| 4 | User | Mở course detail và bấm Start Course. | Tạo/cập nhật enrollment, xác định lesson đầu tiên hoặc lesson dở dang. |
| 5 | User | Mở lesson. | Trả lesson payload, progress hiện tại, trạng thái khóa/mở khóa. |
| 6 | User | Học nội dung: đọc, xem video, nghe audio, luyện nói/viết, làm quiz. | Ghi nhận lesson events, speaking sessions, writing submissions, quiz attempts. |
| 7 | System | Đánh giá completion policy. | Nếu đủ điều kiện thì mark lesson COMPLETED và tính lại module/course progress. |
| 8 | User | Xem kết quả và tiếp tục bài tiếp theo. | Hiển thị progress bar, next lesson, gợi ý AI học tiếp nếu có. |

## Business Rules

| ID | Rule |
| --- | --- |
| BR-01 | Email đăng ký phải duy nhất toàn hệ thống, không phân biệt hoa thường. |
| BR-02 | Tài khoản mới mặc định role = USER và status = ACTIVE, trừ khi Admin tạo user ở trạng thái khác. |
| BR-03 | Chỉ content có status = PUBLISHED mới hiển thị cho User. |
| BR-04 | Course, Module, Lesson đều có trường order để quyết định thứ tự hiển thị. |
| BR-05 | Lesson type bị giới hạn ở 3 giá trị: VIDEO, TEXT, QUIZ. Kỹ năng nghe/nói/đọc/viết được thể hiện bằng content blocks và skill tags, không tạo thêm lesson type mới. |
| BR-06 | Một lesson có thể gắn nhiều skill tags để hỗ trợ học cân bằng: VOCABULARY, GRAMMAR, LISTENING, SPEAKING, READING, WRITING, PRONUNCIATION, MIXED. |
| BR-07 | User chỉ được đánh dấu hoàn thành lesson khi thỏa completion policy của lesson đó. |
| BR-08 | Quiz có thể yêu cầu pass score tối thiểu. Nếu chưa đạt, lesson không hoàn thành nhưng vẫn lưu progress và attempt history. |
| BR-09 | AI feedback chỉ là trợ lý học tập; progress chính thức chỉ được cập nhật bởi backend rules engine. |
| BR-10 | Admin không được xóa cứng dữ liệu học tập đã phát sinh; với nội dung nên ưu tiên ARCHIVED/UNPUBLISHED để bảo toàn lịch sử. |
| BR-11 | Một user có thể học lại lesson nhiều lần; hệ thống lưu best score, last score và số lần attempt. |
| BR-12 | Nếu course bật chế độ học tuần tự, user phải hoàn thành prerequisite lesson trước mới mở lesson sau. |

## KPIs và tiêu chí thành công

| KPI | Mục tiêu |
| --- | --- |
| Time to first lesson | <= 3 phút từ đăng ký đến mở lesson đầu tiên. |
| Lesson load API | P95 <= 500ms, không tính media streaming và AI response. |
| Quiz submit API | P95 <= 2 giây. |
| AI chat first response | P95 <= 8 giây trong điều kiện provider hoạt động bình thường. |
| Speaking evaluation final report | P95 <= 15 giây sau khi kết thúc speaking session. |
| System scale | Tối thiểu 500 user tổng, 50 user concurrent, 200 courses, 5.000 lessons. |

## Giả định và ràng buộc
1. Hệ thống ưu tiên vận hành nội bộ, không cần tối ưu cho quy mô public lớn.
2. MongoDB là database chính thức.
3. Không sử dụng third-party auth.
4. Có thể sử dụng dịch vụ AI bên ngoài thông qua adapter, nhưng provider không được hardcode vào core business logic.
5. Nội dung bài học sẽ tăng dần sau khi framework hệ thống hoàn thiện; vì vậy cấu trúc lesson phải đủ linh hoạt ngay từ đầu.

# SRS - Software Requirements Specification

## Product Perspective
Hệ thống gồm 3 client chính và 1 backend trung tâm:


- Web User Portal: dùng cho người học trên trình duyệt.
- Mobile App: dùng cho người học trên điện thoại.
- Web Admin Portal: dùng cho Admin quản trị user và content.
- Backend API: nguồn nghiệp vụ trung tâm, phục vụ cả web và mobile.
- MongoDB: lưu user, course, module, lesson, quiz, progress và dữ liệu AI session.
- Media Storage: lưu video/audio/image/file, có lớp abstraction để dễ thay đổi cách lưu trữ.
- AI Gateway: lớp adapter gọi LLM, STT, TTS; tách biệt backend core để tránh khóa chặt một nhà cung cấp.


## Mô hình logic hệ thống

### Module nghiệp vụ chính
1. **Authentication & Account Management**: đăng ký, đăng nhập, refresh token, đổi mật khẩu, khóa/mở tài khoản.
2. **Course Catalog & Enrollment**: liệt kê khóa học, lọc tìm kiếm, xem chi tiết, bắt đầu khóa học, tiếp tục học.
3. **Dynamic Learning Engine**: render lesson động theo `lesson.type` và `contentBlocks` do admin nhập.
4. **Quiz & Assessment Engine**: quản lý quiz, question types, attempt, chấm điểm, review giải thích.
5. **AI Tutor**: chat theo ngữ cảnh bài học để hỏi đáp, giải thích, tạo ví dụ.
6. **AI Speaking Room**: role-play nhiều lượt, voice/text input, transcript, final feedback.
7. **Writing Practice**: nộp bài viết, AI feedback theo rubric, lưu revision history cơ bản.
8. **Progress & Analytics**: tính tiến độ lesson/module/course, continue learning, admin reports.
9. **Admin CMS**: CRUD toàn bộ user và nội dung; upload media; publish/unpublish.


## User Classes và đặc điểm sử dụng
1. **Admin**: số lượng ít, cần thao tác nhanh, form nhập liệu rõ ràng, nhiều quyền, thường dùng trên web.
2. **User**: số lượng nhiều hơn Admin, học qua mobile hoặc web, cần trải nghiệm mượt, tiến độ rõ, resume tốt, AI hỗ trợ dễ truy cập.

## Ma trận quyền

| Chức năng | Admin | User |
| --- | --- | --- |
| Đăng ký / Đăng nhập / Đổi mật khẩu | Có | Có |
| Xem danh sách khóa học đã publish | Có | Có |
| Tạo / sửa / publish Course | Có | Không |
| Tạo / sửa / publish Module | Có | Không |
| Tạo / sửa / publish Lesson | Có | Không |
| Tạo / sửa Quiz | Có | Không |
| Upload media | Có | Không |
| Quản lý user status | Có | Không |
| Học lesson | Có (nếu cần test) | Có |
| Làm quiz | Có (nếu cần test) | Có |
| Chat với AI tutor | Có (nếu cần test) | Có |
| Vào AI speaking room | Có (nếu cần test) | Có |
| Xem progress của chính mình | Có | Có |
| Xem progress của tất cả user | Có | Không |

## Yêu cầu chức năng tổng quan
### Nhóm chức năng cho User
- Đăng ký, đăng nhập, đăng xuất, đổi mật khẩu.
- Xem danh sách khóa học và chi tiết khóa học.
- Bắt đầu khóa học, học theo lộ trình, tiếp tục từ bài đang dở.
- Học lesson dạng video, text hoặc quiz.
- Thực hiện các hoạt động học nhiều kỹ năng trong lesson như nghe audio, đọc passage, speaking prompt, writing prompt, inline practice.
- Dùng AI chatbot trong ngữ cảnh bài học.
- Vào speaking room ảo và nhận feedback cuối buổi.
- Nộp bài viết và nhận AI feedback.
- Xem tiến độ học tập cá nhân.

### Nhóm chức năng cho Admin
- Quản lý user.
- Quản lý course/module/lesson/quiz.
- Upload và tái sử dụng media.
- Cấu hình AI theo lesson.
- Publish/unpublish content.
- Xem báo cáo tiến độ theo user hoặc course.

## Yêu cầu phi chức năng

| Loại | Yêu cầu |
| --- | --- |
| Hiệu suất | API metadata thông thường phải phản hồi dưới 500ms P95; tác vụ AI dưới 8-15 giây P95 tùy loại. |
| Khả năng mở rộng | Thiết kế module hóa; content động theo DB; có thể thêm course/module/lesson/block type mới mà không sửa hardcode nội dung. |
| Bảo mật | Mật khẩu hash bằng Argon2id hoặc bcrypt mạnh; JWT access + refresh token; RBAC; HTTPS; audit log admin actions. |
| Sẵn sàng | Mục tiêu uptime nội bộ 99.0%/tháng; lỗi AI provider không làm sập luồng học core. |
| Khả năng bảo trì | Backend tách module rõ ràng; DTO/validation rõ; API versioning /api/v1; logging có correlation id. |
| Khả năng quan sát | Log request, error, admin actions, AI failures; dashboard basic cho health và queue trạng thái. |
| Sao lưu dữ liệu | MongoDB backup hằng ngày; media có chính sách backup riêng; giữ tối thiểu 7 bản backup gần nhất. |
| Khả năng phục hồi | Mọi thao tác cập nhật progress phải idempotent theo eventId/attemptId để tránh ghi trùng do retry. |
| Khả năng dùng trên thiết bị | Web tương thích trình duyệt hiện đại; Mobile hỗ trợ Android/iOS bản phổ biến trong 2 năm gần nhất. |
| Tính nội bộ | Không cần đa tenant, không cần public-facing scale lớn, không cần payment compliance. |

## Yêu cầu giao diện ngoài (External Interface Requirements)
### User Interface

### Quy tắc UI/UX chung
1. Admin portal và User portal dùng chung backend nhưng tách navigation và permission.
2. Trên mobile, lesson player phải ưu tiên bố cục dọc, sticky progress bar và CTA rõ ràng cho AI tools.
3. Trên web user, lesson player nên có layout 2 cột nếu màn hình đủ rộng: nội dung chính + panel AI chat.
4. Progress phải hiển thị ở 3 cấp: lesson, module, course.
5. Mọi action dài như AI evaluation cần có loading state, retry state và error state mềm.


### API Interface
- Giao tiếp client-server theo REST JSON.
- Prefix API: `/api/v1`.
- Mọi response dùng cùng một envelope chuẩn.


```json
{
  "success": true,
  "message": "Optional human-readable message",
  "data": {},
  "errorCode": null,
  "meta": {
    "requestId": "uuid",
    "timestamp": "2026-03-18T10:00:00.000Z"
  }
}
```


### Database Interface
- MongoDB collections tách theo domain.
- Dùng ObjectId làm khóa chính.
- Timestamps chuẩn: `createdAt`, `updatedAt`, `publishedAt`, `completedAt`.
- Soft delete/archiving qua trường `status`, không hard delete trừ khi có script quản trị đặc biệt.

### AI Interface
- Backend không gọi trực tiếp business logic sang provider; phải đi qua `AI Gateway / Adapter`.
- Có 3 nhánh adapter: `LLM`, `STT`, `TTS`.
- Nếu provider AI lỗi, lesson core vẫn phải dùng bình thường.

## Yêu cầu bảo mật

1. Không lưu plain text password dưới bất kỳ hình thức nào.
2. Token phải có thời hạn; refresh token phải có cơ chế revoke.
3. API admin bắt buộc kiểm tra role = ADMIN.
4. Tất cả input từ Admin, User và AI provider đều phải qua validation và sanitization trước khi render ra frontend.
5. Upload media phải kiểm tra mime type, size và phần mở rộng hợp lệ.
6. Nội dung HTML/Rich Text cần whitelist tag an toàn để tránh XSS.
7. AI không được tự cập nhật progress trực tiếp; chỉ backend rules engine mới được làm việc đó.
8. Audit log tối thiểu cho login, logout, khóa tài khoản, tạo/sửa/publish content, thay đổi password.


## Yêu cầu hiệu suất và mở rộng

1. Danh sách course cần pagination và filter server-side.
2. Lesson payload phải được tối ưu, chỉ trả media metadata cần thiết; media stream trực tiếp từ storage/CDN nội bộ nếu có.
3. Progress update dùng upsert theo `userId + lessonId` để giảm số lần round-trip.
4. Các báo cáo admin có thể dùng aggregate pipeline MongoDB và cache ngắn hạn 30-60 giây nếu cần.
5. Tác vụ AI nên đi qua service layer riêng; nếu có độ trễ cao có thể tách ra background job, nhưng V1 có thể xử lý synchronous cho đơn giản.


# FRS - Functional Requirements Specification

## Danh mục chức năng chi tiết

### Authentication & User Account

| ID | Requirement | Actor | Priority | Acceptance |
| --- | --- | --- | --- | --- |
| AUTH-001 | User đăng ký bằng email, password, fullName. | User | Must | Tạo user mới, hash password, trả access token + refresh token hoặc yêu cầu login ngay sau đăng ký theo cấu hình. |
| AUTH-002 | User/Admin đăng nhập bằng email + password local. | Admin, User | Must | Đúng thông tin thì cấp token; sai thì trả AUTH_INVALID_CREDENTIALS. |
| AUTH-003 | Làm mới access token bằng refresh token. | Admin, User | Must | Refresh token hợp lệ thì phát access token mới; token cũ bị revoke khi logout all. |
| AUTH-004 | User đổi mật khẩu khi đã đăng nhập. | Admin, User | Must | Phải nhập oldPassword đúng; password mới đạt policy. |
| AUTH-005 | Admin có thể khóa/mở khóa tài khoản user. | Admin | Must | User bị SUSPENDED không đăng nhập được và API trả AUTH_ACCOUNT_SUSPENDED. |

### Course Catalog & Enrollment

| ID | Requirement | Actor | Priority | Acceptance |
| --- | --- | --- | --- | --- |
| COURSE-001 | Hiển thị danh sách khóa học đã publish có search/filter cơ bản. | User | Must | Lọc theo level, skill tag, keyword; chỉ hiện PUBLISHED. |
| COURSE-002 | Xem chi tiết khóa học, module, lesson outline. | User | Must | Hiển thị course metadata, progress, danh sách module và lesson theo order. |
| COURSE-003 | Bắt đầu khóa học hoặc tiếp tục khóa học. | User | Must | Tạo enrollment embedded vào user hoặc cập nhật timestamp, đưa user tới lesson phù hợp. |
| COURSE-004 | Hỗ trợ course learning policy: FREE hoặc SEQUENTIAL. | Admin, User | Must | Nếu SEQUENTIAL, lesson bị khóa khi prerequisite chưa hoàn thành. |

### Learning Experience

| ID | Requirement | Actor | Priority | Acceptance |
| --- | --- | --- | --- | --- |
| LESSON-001 | Load lesson động từ DB theo skeleton block-based. | User | Must | Frontend render theo lesson.type và contentBlocks, không hardcode nội dung trong source code. |
| LESSON-002 | Lưu lesson event: open, read, video progress, audio progress, block completion. | User | Must | Backend cập nhật progress theo eventId idempotent. |
| LESSON-003 | Resume từ vị trí học gần nhất. | User | Should | Video/audio resume time, text lesson scroll anchor hoặc last completed block. |
| LESSON-004 | Lesson hỗ trợ nhiều kỹ năng trong cùng một bài. | Admin, User | Must | Một lesson có thể chứa text, audio, vocab set, speaking prompt, writing prompt trong contentBlocks. |
| LESSON-005 | Completion policy linh hoạt theo rule. | Admin, User | Must | Lesson complete khi đủ các condition: read percent, watch percent, required blocks, pass score, speaking minutes, writing submitted... |
| LESSON-006 | Hỗ trợ mark review later và bookmark lesson. | User | Could | User có thể đánh dấu bài muốn xem lại sau; không ảnh hưởng completion. |

### Quiz & Assessment

| ID | Requirement | Actor | Priority | Acceptance |
| --- | --- | --- | --- | --- |
| QUIZ-001 | Quiz lấy dữ liệu động từ collection Quiz. | User | Must | Question types hỗ trợ single, multiple, true-false, fill-blank, matching, ordering, short-answer. |
| QUIZ-002 | Tạo attempt khi user bắt đầu quiz. | User | Must | Có attemptId, startedAt, question order snapshot nếu bật shuffle. |
| QUIZ-003 | Submit quiz và chấm tự động. | User | Must | Lưu score, correct count, explanations, pass/fail, thời gian làm bài. |
| QUIZ-004 | Cho phép review sau submit. | User | Should | Hiển thị đáp án đúng/sai và explanation tùy theo quiz setting. |
| QUIZ-005 | Admin cấu hình pass score, max attempts, shuffle options. | Admin | Must | Setting được lưu trong quiz.settings và backend enforce khi submit. |

### AI Tutor, Speaking Room và Writing Feedback

| ID | Requirement | Actor | Priority | Acceptance |
| --- | --- | --- | --- | --- |
| AI-CHAT-001 | Chatbot hỗ trợ theo ngữ cảnh course/module/lesson. | User | Must | Tin nhắn gửi đi kèm context lesson; AI trả lời đúng vai trò tutor. |
| AI-CHAT-002 | Chatbot có suggested prompts. | User | Should | Frontend hiển thị prompt gợi ý do lesson.aiConfig.suggestedPrompts hoặc system defaults. |
| AI-CHAT-003 | Chat history được lưu lại để resume session. | User | Must | Session lưu theo userId + context + messages + summary. |
| SPEAK-001 | User mở AI speaking room từ lesson hoặc standalone practice. | User | Must | Tạo speaking session theo scenario, difficulty, target skills. |
| SPEAK-002 | Speaking room hỗ trợ voice input; có fallback text input. | User | Must | Nếu voice bật, gửi audio -> STT -> transcript; nếu STT lỗi vẫn cho nhập text. |
| SPEAK-003 | AI speaking phản hồi nhiều lượt hội thoại. | User | Must | Mỗi turn lưu transcript user, phản hồi AI, thời gian và metadata. |
| SPEAK-004 | Cuối speaking session có báo cáo feedback. | User | Must | Trả rubric scores, strengths, mistakes, vocabulary suggestions, next-step advice. |
| WRITE-001 | Writing prompt có thể nằm trong TEXT/VIDEO lesson. | User | Must | User nhập bài viết, submit, lưu bản nháp và bản nộp cuối. |
| WRITE-002 | AI chấm writing theo rubric. | User | Must | Phản hồi gồm score theo tiêu chí, lỗi điển hình, gợi ý sửa câu, bản sửa mẫu ngắn. |

### Progress & Reporting

| ID | Requirement | Actor | Priority | Acceptance |
| --- | --- | --- | --- | --- |
| PROG-001 | Tính progress theo lesson, module, course. | User, Admin | Must | Tỷ lệ hoàn thành được tính từ progress docs và tổng published lessons. |
| PROG-002 | Dashboard cá nhân hiển thị last lesson, completion percent, điểm quiz gần nhất. | User | Must | Có trang/tabs progress tổng hợp và continue learning. |
| PROG-003 | Admin xem progress theo user và theo course. | Admin | Must | Có filter theo user, course, completion status, date range cơ bản. |
| PROG-004 | Lưu activity metrics: studySeconds, speakingSeconds, writingCount, attempts. | System | Must | Metrics cập nhật qua lesson events, speaking sessions, writing submissions, quiz submits. |

### Admin CMS

| ID | Requirement | Actor | Priority | Acceptance |
| --- | --- | --- | --- | --- |
| ADMIN-COURSE-001 | Admin CRUD course. | Admin | Must | Tạo/sửa/archive course, chỉnh metadata, order, tags, publish state. |
| ADMIN-MODULE-001 | Admin CRUD module trong course. | Admin | Must | Module gắn courseId, order, summary, lesson count cache. |
| ADMIN-LESSON-001 | Admin CRUD lesson theo skeleton. | Admin | Must | Chọn lesson type, skill tags, content blocks, completion policy, AI config. |
| ADMIN-LESSON-002 | Admin sắp xếp thứ tự module/lesson bằng order. | Admin | Must | Thay đổi order cập nhật ổn định, không trùng trong cùng parent. |
| ADMIN-QUIZ-001 | Admin CRUD quiz và questions. | Admin | Must | Quiz liên kết 1 lesson type QUIZ hoặc checkpoint lesson. |
| ADMIN-MEDIA-001 | Admin upload và gắn media vào lesson. | Admin | Must | Lưu metadata file, mimeType, size, duration, url/path. |
| ADMIN-PUBLISH-001 | Admin publish/unpublish content theo từng cấp. | Admin | Must | Unpublish course/module/lesson làm user không truy cập được nội dung đó. |
| ADMIN-USER-001 | Admin xem danh sách user và trạng thái học. | Admin | Must | Có filter, search, xem course đang học, lesson cuối cùng, completion. |
| ADMIN-SET-001 | Admin cấu hình global AI prompts/settings cơ bản. | Admin | Should | Lưu được system prompt templates, default evaluation rubrics, provider toggles. |

## Danh sách màn hình

| Screen | Người dùng | Mục đích |
| --- | --- | --- |
| Auth - Register | User | Tạo tài khoản local mới. |
| Auth - Login | Admin, User | Đăng nhập hệ thống. |
| User - Course Catalog | User | Xem khóa học đã publish. |
| User - Course Detail | User | Xem outline khóa học và vào học. |
| User - Lesson Player | User | Render lesson video/text/quiz và các content blocks. |
| User - Quiz Player | User | Làm quiz, submit, review. |
| User - AI Chat Panel | User | Hỏi đáp trong ngữ cảnh bài học. |
| User - AI Speaking Room | User | Hội thoại speaking nhiều lượt với AI. |
| User - Writing Submission | User | Nộp bài viết và xem feedback. |
| User - Progress Dashboard | User | Xem tiến độ học, continue learning. |
| Admin - Dashboard | Admin | Tổng quan hệ thống và số liệu cơ bản. |
| Admin - User Management | Admin | Quản lý danh sách user và trạng thái tài khoản. |
| Admin - Course Management | Admin | CRUD khóa học. |
| Admin - Module Management | Admin | CRUD module theo course. |
| Admin - Lesson Editor | Admin | Cấu hình lesson skeleton và content blocks. |
| Admin - Quiz Editor | Admin | Soạn quiz và question bank của lesson. |
| Admin - Media Library | Admin | Upload và tái sử dụng media assets. |
| Admin - Progress Reports | Admin | Xem thống kê tiến độ và lịch sử học. |

## Quy tắc dữ liệu đầu vào và validation chính

### Registration Fields

| Field | Type | Required | Validation |
| --- | --- | --- | --- |
| fullName | string | Yes | 2-100 ký tự. |
| email | string | Yes | Định dạng email hợp lệ, unique, normalize lowercase. |
| password | string | Yes | Tối thiểu 8 ký tự; nên có chữ hoa, chữ thường, số. |
| confirmPassword | string | Yes | Phải khớp password. |

### Course Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| title | string | Yes | Tên khóa học. |
| slug | string | Yes | Unique slug để routing và API lookup. |
| shortDescription | string | Yes | Mô tả ngắn hiển thị catalog. |
| description | string | No | Mô tả dài về mục tiêu khóa học. |
| level | enum | Yes | BEGINNER / ELEMENTARY / PRE_INTERMEDIATE / INTERMEDIATE / UPPER_INTERMEDIATE / ADVANCED. |
| skillTags | array[string] | No | Các kỹ năng chính của course. |
| thumbnailUrl | string | No | Ảnh đại diện khóa học. |
| estimatedHours | number | No | Ước lượng tổng giờ học. |
| learningPolicy | enum | Yes | FREE hoặc SEQUENTIAL. |
| status | enum | Yes | DRAFT / REVIEW / PUBLISHED / ARCHIVED. |

### Lesson Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| title | string | Yes | Tên bài học. |
| type | enum | Yes | VIDEO / TEXT / QUIZ. |
| skillTags | array[string] | Yes | Một hoặc nhiều kỹ năng học. |
| order | number | Yes | Thứ tự trong module. |
| summary | string | No | Mô tả ngắn về lesson. |
| estimatedMinutes | number | No | Ước lượng thời lượng hoàn thành. |
| contentBlocks | array[object] | TEXT/VIDEO: Yes | Danh sách block động để render nội dung. |
| quizId | ObjectId | QUIZ: Yes | Quiz chính thức liên kết với lesson type QUIZ. |
| completionPolicy | object | Yes | Rule đánh dấu hoàn thành. |
| prerequisiteLessonIds | array[ObjectId] | No | Danh sách bài cần hoàn thành trước. |
| aiConfig | object | No | Cấu hình chatbot, speaking room, writing feedback cho lesson. |
| status | enum | Yes | DRAFT / PUBLISHED / ARCHIVED. |

### Quiz Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| title | string | Yes | Tên quiz. |
| lessonId | ObjectId | Yes | Lesson liên kết. |
| instructions | string | No | Hướng dẫn làm bài. |
| settings.passScore | number | No | Điểm qua bài. |
| settings.maxAttempts | number | No | Số lượt làm tối đa, null = không giới hạn. |
| settings.shuffleQuestions | boolean | No | Xáo câu hỏi. |
| settings.shuffleOptions | boolean | No | Xáo đáp án. |
| questions | array[object] | Yes | Danh sách câu hỏi động. |

## Khung lesson động (System Skeleton)
Đây là phần cốt lõi để đảm bảo hệ thống không fix cứng nội dung bài học.

### Nguyên tắc skeleton
1. Lesson chỉ có 3 type: `VIDEO`, `TEXT`, `QUIZ`.
2. Nội dung chi tiết của `VIDEO` và `TEXT` lesson được render từ `contentBlocks[]`.
3. Một lesson có thể chứa nhiều skill tags và nhiều block type để hỗ trợ học cân bằng.
4. `QUIZ` lesson dùng `quizId` để lấy đề bài động từ collection `quizzes`.
5. AI features không phải lesson type riêng; chúng là capability gắn vào lesson thông qua `aiConfig`.

### Block types hỗ trợ

| Block Type | Mục đích |
| --- | --- |
| RICH_TEXT | Đoạn giải thích, note, hướng dẫn, ví dụ. |
| VOCAB_SET | Bộ từ/cụm từ, collocation, ví dụ, IPA, nghĩa. |
| GRAMMAR_NOTE | Giải thích điểm ngữ pháp, cấu trúc, lỗi thường gặp. |
| AUDIO_CLIP | Nghe đoạn hội thoại, dictation, pronunciation reference. |
| VIDEO_PLAYER | Video bài giảng hoặc video luyện nghe. |
| READING_PASSAGE | Đoạn đọc, transcript, câu hỏi comprehension. |
| DIALOGUE | Hội thoại mẫu theo tình huống. |
| PRONUNCIATION_NOTE | Trọng âm, nối âm, cặp âm dễ nhầm, mouth tips. |
| SPEAKING_PROMPT | Yêu cầu nói, shadowing, role-play trigger, cue cards. |
| WRITING_PROMPT | Đề bài viết, rubric, từ khóa gợi ý, tiêu chí chấm. |
| INLINE_PRACTICE | Bài tập ngắn không phải quiz chính thức, ví dụ matching/fill-in. |
| FILE_ATTACHMENT | Tài liệu đính kèm tải xuống. |
| TIP_BOX | Mẹo học, lưu ý dùng từ tự nhiên, cảnh báo lỗi. |

### Completion Policy
Mỗi lesson phải có `completionPolicy` để backend xác định khi nào lesson hoàn thành. Policy phải là dữ liệu động, không hardcode theo type.

Các condition hỗ trợ tối thiểu:
- `VIDEO_WATCH_PERCENT`
- `AUDIO_LISTEN_PERCENT`
- `TEXT_READ_PERCENT`
- `REQUIRED_BLOCKS_COMPLETED`
- `QUIZ_PASSED`
- `SPEAKING_MIN_SECONDS`
- `WRITING_SUBMITTED`
- `MIN_STUDY_SECONDS`

Ví dụ policy:
- Lesson text có speaking + writing: hoàn thành khi đủ required blocks, speaking >= 60 giây và có 1 bài viết đã nộp.
- Lesson quiz: hoàn thành khi submit quiz và score >= passScore.
- Lesson video nghe nói: hoàn thành khi xem video >= 85% và kết thúc speaking room.

# Phân tích và thiết kế hệ thống chi tiết

## Kiến trúc đề xuất để AI có thể code trực tiếp
- **Client Layer**
  - Web User Portal
  - Mobile App
  - Web Admin Portal
- **API Layer**
  - Auth Module
  - User Module
  - Course Module
  - Module Module
  - Lesson Module
  - Quiz Module
  - Progress Module
  - AI Module
  - Media Module
  - Admin/Report Module
- **Data Layer**
  - MongoDB
  - Media Storage
- **AI Integration Layer**
  - LLM Adapter
  - STT Adapter
  - TTS Adapter

## Database Schema - MongoDB Collections

### Collection `users`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Khóa chính. |
| role | enum | Yes | ADMIN / USER. |
| status | enum | Yes | ACTIVE / SUSPENDED / ARCHIVED. |
| fullName | string | Yes | Tên hiển thị. |
| email | string | Yes | Unique, lowercase. |
| passwordHash | string | Yes | Hash mật khẩu local auth. |
| avatarUrl | string | No | Ảnh đại diện. |
| targetLevel | enum | No | Mục tiêu học. |
| enrollments | array[object] | No | Danh sách course đã start: courseId, enrolledAt, status, lastLessonId. |
| preferences | object | No | Ngôn ngữ UI, dailyGoalMinutes, autoplay, subtitle default. |
| lastLoginAt | date | No | Lần đăng nhập gần nhất. |
| createdAt / updatedAt | date | Yes | Audit timestamps. |

### Collection `courses`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Khóa chính. |
| title | string | Yes | Tên khóa học. |
| slug | string | Yes | Unique slug. |
| shortDescription | string | Yes | Mô tả ngắn catalog. |
| description | string | No | Mô tả dài. |
| level | enum | Yes | Trình độ mục tiêu. |
| skillTags | array[string] | No | Các kỹ năng chính. |
| learningObjectives | array[string] | No | Mục tiêu đầu ra. |
| prerequisites | array[string] | No | Điều kiện đầu vào. |
| thumbnailUrl | string | No | Ảnh khóa học. |
| estimatedHours | number | No | Tổng thời lượng ước lượng. |
| learningPolicy | enum | Yes | FREE / SEQUENTIAL. |
| status | enum | Yes | DRAFT / REVIEW / PUBLISHED / ARCHIVED. |
| moduleCountCache | number | No | Cache hiệu năng. |
| lessonCountCache | number | No | Cache hiệu năng. |
| createdBy | ObjectId | Yes | Admin tạo. |
| createdAt / updatedAt / publishedAt | date | Yes/No | Audit timestamps. |

### Collection `modules`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Khóa chính. |
| courseId | ObjectId | Yes | Reference Course. |
| title | string | Yes | Tên module/chương. |
| summary | string | No | Mô tả ngắn. |
| order | number | Yes | Thứ tự trong course. |
| skillTags | array[string] | No | Kỹ năng chính của module. |
| lessonCountCache | number | No | Cache số lesson. |
| status | enum | Yes | DRAFT / PUBLISHED / ARCHIVED. |
| createdAt / updatedAt | date | Yes | Audit timestamps. |

### Collection `lessons`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Khóa chính. |
| courseId | ObjectId | Yes | Reference Course. |
| moduleId | ObjectId | Yes | Reference Module. |
| title | string | Yes | Tên bài học. |
| type | enum | Yes | VIDEO / TEXT / QUIZ. |
| skillTags | array[string] | Yes | Một lesson có thể gắn nhiều kỹ năng. |
| order | number | Yes | Thứ tự trong module. |
| summary | string | No | Mô tả ngắn. |
| estimatedMinutes | number | No | Ước lượng thời gian hoàn thành. |
| contentBlocks | array[object] | Text/Video | Block-based renderer. Mỗi block có blockId, blockType, order, required, title, data, mediaRefs. |
| quizId | ObjectId | Quiz lesson | Reference Quiz nếu type = QUIZ. |
| prerequisiteLessonIds | array[ObjectId] | No | Khóa lesson theo prerequisite. |
| completionPolicy | object | Yes | Các điều kiện hoàn thành lesson. |
| aiConfig | object | No | chatbotEnabled, speakingEnabled, writingFeedbackEnabled, prompts, scenarioRefs. |
| status | enum | Yes | DRAFT / PUBLISHED / ARCHIVED. |
| createdAt / updatedAt / publishedAt | date | Yes/No | Audit timestamps. |

### Collection `quizzes`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Khóa chính. |
| courseId / moduleId / lessonId | ObjectId | Yes | References cha. |
| title | string | Yes | Tên quiz. |
| instructions | string | No | Hướng dẫn. |
| settings | object | No | passScore, maxAttempts, shuffleQuestions, shuffleOptions, showAnswerAfterSubmit. |
| questions | array[object] | Yes | Question list động. |
| status | enum | Yes | DRAFT / PUBLISHED / ARCHIVED. |
| createdAt / updatedAt | date | Yes | Audit timestamps. |

### Collection `progress`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Khóa chính. |
| userId | ObjectId | Yes | Reference User. |
| courseId / moduleId / lessonId | ObjectId | Yes | Reference nội dung tương ứng. |
| status | enum | Yes | NOT_STARTED / IN_PROGRESS / COMPLETED / FAILED / LOCKED. |
| completionPercent | number | Yes | 0-100. |
| startedAt / completedAt / lastAccessedAt | date | No | Timestamps tiến độ. |
| metrics | object | No | readPercent, watchPercent, audioPercent, requiredBlocksCompleted, speakingSeconds, writingSubmitted, studySeconds. |
| quiz | object | No | attemptCount, lastScore, bestScore, passed, lastAttemptAt. |
| resumeState | object | No | videoTime, audioTime, scrollAnchor, lastBlockId. |
| aiUsage | object | No | chatTurns, speakingSessions, writingSubmissions. |
| eventVersion | number | No | Dùng cho optimistic concurrency nếu cần. |
| createdAt / updatedAt | date | Yes | Audit timestamps. |

### Các collection hỗ trợ khuyến nghị cho phương án A

| Collection | Mục đích |
| --- | --- |
| ai_chat_sessions | Lưu session chatbot, context, messages, summary, model metadata. |
| speaking_sessions | Lưu scenario, transcript từng turn, audio refs, AI scores, feedback cuối buổi. |
| writing_submissions | Lưu prompt, bài nộp, feedback AI, rubric scores, revision history. |
| media_assets | Metadata file media như url/path, mimeType, size, duration. |
| audit_logs | Lưu thao tác admin và lỗi quan trọng. |

### Quan hệ dữ liệu
1. `Course` 1 - N `Module`
2. `Module` 1 - N `Lesson`
3. `Lesson` 0/1 - 1 `Quiz`
4. `User` 1 - N `Progress`
5. `User` 1 - N `ai_chat_sessions`
6. `User` 1 - N `speaking_sessions`
7. `User` 1 - N `writing_submissions`
8. `Lesson.contentBlocks[*].mediaAssetId` -> `media_assets._id`

### Indexes bắt buộc

| Collection | Index |
| --- | --- |
| users | unique(email) |
| courses | unique(slug), status, level |
| modules | courseId + order (unique trong course) |
| lessons | moduleId + order (unique trong module), courseId + status |
| quizzes | lessonId (unique nếu 1 quiz / lesson) |
| progress | unique(userId, lessonId), userId + courseId + status, lastAccessedAt |
| ai_chat_sessions | userId + lessonId + createdAt |
| speaking_sessions | userId + lessonId + createdAt |
| writing_submissions | userId + lessonId + createdAt |

## API Contract đề xuất

### Auth APIs

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| POST | /api/v1/auth/register | Public | Đăng ký user local. |
| POST | /api/v1/auth/login | Public | Đăng nhập local. |
| POST | /api/v1/auth/refresh | Refresh token | Lấy access token mới. |
| POST | /api/v1/auth/logout | User/Admin | Revoke phiên hiện tại. |
| GET | /api/v1/auth/me | User/Admin | Lấy hồ sơ hiện tại. |
| POST | /api/v1/auth/change-password | User/Admin | Đổi mật khẩu. |

### User Learning APIs

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| GET | /api/v1/courses | User/Admin | Danh sách course đã publish hoặc tùy vai trò. |
| GET | /api/v1/courses/:courseId | User/Admin | Chi tiết course + outline + progress summary. |
| POST | /api/v1/courses/:courseId/start | User/Admin | Bắt đầu/tiếp tục khóa học. |
| GET | /api/v1/lessons/:lessonId | User/Admin | Lấy payload lesson và progress. |
| POST | /api/v1/lessons/:lessonId/events | User/Admin | Gửi lesson events và cập nhật progress. |
| POST | /api/v1/quizzes/:quizId/attempts | User/Admin | Tạo attempt mới. |
| POST | /api/v1/quizzes/:quizId/submit | User/Admin | Nộp bài quiz. |
| GET | /api/v1/me/progress | User/Admin | Dashboard tiến độ cá nhân. |

### AI APIs

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| POST | /api/v1/ai/chat/sessions | User/Admin | Tạo chat session theo context. |
| POST | /api/v1/ai/chat/sessions/:sessionId/messages | User/Admin | Gửi message tới chatbot. |
| GET | /api/v1/ai/chat/sessions/:sessionId | User/Admin | Lấy lịch sử session. |
| POST | /api/v1/ai/speaking/sessions | User/Admin | Tạo speaking session mới. |
| POST | /api/v1/ai/speaking/sessions/:sessionId/turns | User/Admin | Gửi turn nói/nhập text và nhận phản hồi AI. |
| POST | /api/v1/ai/speaking/sessions/:sessionId/finalize | User/Admin | Kết thúc và lấy báo cáo speaking. |
| POST | /api/v1/ai/writing/evaluate | User/Admin | Nộp bài viết để AI đánh giá. |

### Admin APIs

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| GET | /api/v1/admin/users | Admin | Danh sách user. |
| PATCH | /api/v1/admin/users/:userId/status | Admin | Khóa/mở tài khoản. |
| POST | /api/v1/admin/courses | Admin | Tạo course. |
| PATCH | /api/v1/admin/courses/:courseId | Admin | Sửa course. |
| POST | /api/v1/admin/modules | Admin | Tạo module. |
| PATCH | /api/v1/admin/modules/:moduleId | Admin | Sửa module. |
| POST | /api/v1/admin/lessons | Admin | Tạo lesson. |
| PATCH | /api/v1/admin/lessons/:lessonId | Admin | Sửa lesson. |
| POST | /api/v1/admin/quizzes | Admin | Tạo quiz. |
| PATCH | /api/v1/admin/quizzes/:quizId | Admin | Sửa quiz. |
| POST | /api/v1/admin/media/upload | Admin | Upload file media. |
| GET | /api/v1/admin/reports/progress | Admin | Báo cáo progress. |

## Error Code chuẩn

| Code | Meaning |
| --- | --- |
| AUTH_INVALID_CREDENTIALS | Email hoặc mật khẩu sai. |
| AUTH_ACCOUNT_SUSPENDED | Tài khoản đã bị khóa. |
| AUTH_TOKEN_EXPIRED | Access token hết hạn. |
| COURSE_NOT_FOUND | Không tìm thấy course hoặc không có quyền xem. |
| LESSON_LOCKED | Lesson bị khóa do prerequisite hoặc course status. |
| QUIZ_MAX_ATTEMPTS_REACHED | Đã hết số lần làm quiz theo cấu hình. |
| AI_PROVIDER_UNAVAILABLE | Provider AI tạm thời không hoạt động. |
| MEDIA_UPLOAD_INVALID_TYPE | Loại file upload không hợp lệ. |
| VALIDATION_ERROR | Dữ liệu đầu vào không hợp lệ. |

## Use Case Analysis


### Use Case Diagram tổng quan dưới dạng text
- **Admin**
  - Login
  - View Dashboard
  - Manage Users
    - View User List
    - Search/Filter User
    - Suspend/Activate User
  - Manage Courses
    - Create Course
    - Edit Course
    - Archive Course
    - Publish/Unpublish Course
  - Manage Modules
    - Create Module
    - Edit Module
    - Reorder Module
  - Manage Lessons
    - Create Lesson
    - Edit Lesson
    - Configure Content Blocks
    - Configure Completion Policy
    - Configure AI Features
    - Publish/Unpublish Lesson
  - Manage Quizzes
    - Create Quiz
    - Edit Quiz
    - Set Pass Score
  - Manage Media
    - Upload Media
    - Attach Media to Lesson
  - View Reports
    - View Progress by User
    - View Progress by Course

- **User**
  - Register
  - Login
  - View Course Catalog
  - View Course Detail
  - Start Course
  - Continue Learning
  - Open Lesson
    - Read Text Blocks
    - Watch Video
    - Listen to Audio
    - Do Inline Practice
    - Submit Writing
    - Start AI Chat
    - Start AI Speaking Room
  - Take Quiz
  - Review Quiz Result
  - View Personal Progress
  - Logout


### Use Case Spec - Login


| Thuộc tính | Đặc tả |
| --- | --- |
| Use Case ID | UC-LOGIN |
| Tên Use Case | Đăng nhập hệ thống |
| Actor chính | User hoặc Admin |
| Mục tiêu | Truy cập hệ thống bằng local auth và nhận token hợp lệ. |
| Tiền điều kiện | Tài khoản đã tồn tại; status = ACTIVE. |
| Kích hoạt | Người dùng bấm nút Đăng nhập. |
| Luồng chính | 1) Actor nhập email và password. 2) Frontend gọi API login. 3) Backend kiểm tra validation. 4) Backend tìm user theo email. 5) So khớp password hash. 6) Tạo access token và refresh token. 7) Cập nhật lastLoginAt. 8) Trả profile cơ bản và token. |
| Luồng thay thế | a) Sai thông tin -> trả AUTH_INVALID_CREDENTIALS. b) Tài khoản bị khóa -> trả AUTH_ACCOUNT_SUSPENDED. c) Validation fail -> trả VALIDATION_ERROR. |
| Hậu điều kiện | Người dùng đăng nhập thành công và có phiên hợp lệ để truy cập API. |
| Business Rules liên quan | BR-01, BR-02. |


### Use Case Spec - Create Course


| Thuộc tính | Đặc tả |
| --- | --- |
| Use Case ID | UC-CREATE-COURSE |
| Tên Use Case | Tạo khóa học mới |
| Actor chính | Admin |
| Mục tiêu | Tạo một course mới làm cha cho các module/lesson động. |
| Tiền điều kiện | Admin đã đăng nhập; có quyền ADMIN. |
| Kích hoạt | Admin bấm nút Create Course. |
| Luồng chính | 1) Admin nhập title, slug, level, learningPolicy, shortDescription. 2) Frontend gọi API tạo course. 3) Backend validate dữ liệu. 4) Backend kiểm tra slug unique. 5) Tạo document course status = DRAFT. 6) Trả course mới tạo. |
| Luồng thay thế | a) Slug đã tồn tại -> VALIDATION_ERROR. b) Thiếu field bắt buộc -> VALIDATION_ERROR. |
| Hậu điều kiện | Course mới tồn tại trong DB ở trạng thái DRAFT và sẵn sàng để thêm module/lesson. |
| Business Rules liên quan | BR-03, BR-04, BR-10. |


### Use Case Spec - Learn Lesson


| Thuộc tính | Đặc tả |
| --- | --- |
| Use Case ID | UC-LEARN-LESSON |
| Tên Use Case | Học một lesson và cập nhật tiến độ |
| Actor chính | User |
| Mục tiêu | Mở lesson, học nội dung, làm practice/quiz nếu cần và cập nhật progress. |
| Tiền điều kiện | User đã đăng nhập; lesson thuộc course đã publish; nếu course SEQUENTIAL thì prerequisite đã đạt. |
| Kích hoạt | User mở lesson từ course detail hoặc continue learning. |
| Luồng chính | 1) Frontend gọi API lấy lesson payload. 2) Backend trả lesson + progress hiện tại + khóa mở khóa. 3) User xem text/video/audio, làm inline practice, quiz, speaking hoặc writing tùy config. 4) Frontend gửi lesson events. 5) Backend cập nhật progress metrics. 6) Backend đánh giá completion policy. 7) Nếu đủ điều kiện thì mark COMPLETED và cập nhật course/module summary. 8) Frontend hiển thị kết quả và next lesson nếu có. |
| Luồng thay thế | a) Lesson chưa publish hoặc không tồn tại -> COURSE_NOT_FOUND/LESSON_LOCKED. b) Quiz chưa đạt passScore -> lưu progress nhưng lesson chưa completed. c) AI provider lỗi -> lesson vẫn học bình thường, AI feature hiển thị lỗi mềm. |
| Hậu điều kiện | Progress của user được cập nhật đúng theo các event thực tế. |
| Business Rules liên quan | BR-05, BR-06, BR-07, BR-08, BR-09, BR-12. |


## Activity Diagram mô tả logic làm bài tập và cập nhật tiến độ


1. User mở lesson.
2. System tải lesson payload, progress hiện tại, completion policy.
3. System xác định các activity bắt buộc của lesson:
   - đọc đủ phần text bắt buộc;
   - xem đủ phần video/audio bắt buộc;
   - hoàn thành required content blocks;
   - làm quiz và đạt passScore nếu lesson có quiz bắt buộc;
   - hoàn tất speaking/writing requirement nếu lesson cấu hình bắt buộc.
4. User tương tác với lesson.
5. Frontend phát sinh event theo từng hành động: LESSON_OPENED, VIDEO_PROGRESS, AUDIO_PROGRESS, BLOCK_COMPLETED, QUIZ_SUBMITTED, WRITING_SUBMITTED, SPEAKING_FINALIZED.
6. Backend ghi nhận event, cập nhật progress.metrics và recalculation state.
7. Backend kiểm tra từng condition trong completionPolicy.
8. Nếu còn condition chưa đạt -> status vẫn là IN_PROGRESS.
9. Nếu tất cả conditions đạt -> status = COMPLETED, completedAt = now.
10. Backend tính lại module progress và course progress bằng cách đếm số published lessons đã completed.
11. Frontend nhận response mới và cập nhật UI progress bar, trạng thái bài học, CTA next lesson.
12. Kết thúc.


## Sequence Diagram mô tả tương tác khi User truy cập bài học


1. User -> Frontend: Chọn lesson từ course detail / continue learning.
2. Frontend -> Backend API: GET /api/v1/lessons/:lessonId (kèm access token).
3. Backend -> Auth Middleware: Validate token và role.
4. Backend -> MongoDB: Query lesson, module, course, quiz summary, progress của user.
5. MongoDB -> Backend: Trả dữ liệu.
6. Backend: Kiểm tra course/lesson status, prerequisite, learning policy.
7. Backend -> MongoDB: Upsert progress nếu chưa có; cập nhật lastAccessedAt.
8. Backend -> Frontend: Trả lesson payload + progress + navigation context + aiConfig.
9. Frontend -> User: Render lesson player.
10. User -> Frontend: Xem video/đọc text/làm practice.
11. Frontend -> Backend API: POST /api/v1/lessons/:lessonId/events.
12. Backend -> MongoDB: Cập nhật progress document.
13. Backend: Recalculate completion policy.
14. Backend -> MongoDB: Ghi completion/status mới nếu có thay đổi.
15. Backend -> Frontend: Trả progress mới.
16. Frontend -> User: Cập nhật progress bar, hiển thị completed hoặc tiếp tục học.
17. Nhánh mở rộng AI chat: Frontend -> Backend -> AI Gateway -> LLM Provider -> Backend -> Frontend.
18. Nhánh mở rộng speaking room: Frontend -> Backend -> STT/TTS/LLM adapters -> Backend -> MongoDB -> Frontend.


## Business Logic chi tiết cho progress
### Quy tắc tính progress
1. Progress được lưu tối thiểu theo cấp độ `userId + lessonId`.
2. Progress lesson là nguồn sự thật để tính module/course progress.
3. Module progress = số lesson completed trong module / tổng lesson published trong module.
4. Course progress = số lesson completed trong course / tổng lesson published trong course.
5. Nếu lesson bị unpublish sau khi user đã học, không xóa progress cũ; khi tính course progress hiện tại chỉ tính các lesson đang published.
6. `bestScore` là điểm quiz cao nhất; `lastScore` là điểm lần gần nhất.
7. Speaking và writing không mặc định đánh dấu hoàn thành, trừ khi condition của lesson yêu cầu.

### Pseudocode xử lý progress event


```text
function handleLessonEvent(event):
  progress = findOrCreateProgress(userId, lessonId)
  applyEvent(progress, event)
  conditions = lesson.completionPolicy.conditions
  satisfied = evaluateConditions(progress, conditions)

  if satisfied == true:
      progress.status = COMPLETED
      progress.completionPercent = 100
      progress.completedAt = now()
  else if progress.status == NOT_STARTED:
      progress.status = IN_PROGRESS

  save(progress)
  recalcModuleCourseProgress(userId, courseId)
  return progress
```


## State Model

| Object | Transitions |
| --- | --- |
| Course.status | DRAFT -> REVIEW -> PUBLISHED -> ARCHIVED; có thể REVIEW -> DRAFT khi cần sửa. |
| Module.status | DRAFT -> PUBLISHED -> ARCHIVED. |
| Lesson.status | DRAFT -> PUBLISHED -> ARCHIVED. |
| Progress.status | NOT_STARTED -> IN_PROGRESS -> COMPLETED; có thể IN_PROGRESS -> FAILED đối với quiz bắt buộc không đạt nếu cần hiển thị; COMPLETED không tự rollback trừ khi admin reset progress. |
| User.status | ACTIVE <-> SUSPENDED; ARCHIVED dùng cho tài khoản không còn sử dụng. |

## Dữ liệu mẫu để AI code không cần suy diễn thêm

### Sample Course JSON

```json
{
  "_id": "course_english_a2_workplace",
  "title": "English for Daily Life and Work A2",
  "slug": "english-daily-life-work-a2",
  "shortDescription": "Khóa học cân bằng giữa từ vựng, ngữ pháp, nghe, nói, đọc, viết.",
  "level": "ELEMENTARY",
  "skillTags": ["VOCABULARY", "GRAMMAR", "LISTENING", "SPEAKING", "READING", "WRITING"],
  "learningObjectives": [
    "Giao tiếp cơ bản trong đời sống và công việc",
    "Nghe hiểu hội thoại chậm, ngắn",
    "Viết đoạn ngắn và tin nhắn đơn giản"
  ],
  "learningPolicy": "SEQUENTIAL",
  "status": "PUBLISHED"
}
```


### Sample Lesson JSON

```json
{
  "_id": "lesson_time_daily_routine_01",
  "courseId": "course_english_a2_workplace",
  "moduleId": "module_time_and_plans",
  "title": "Time and Daily Routine",
  "type": "TEXT",
  "skillTags": ["VOCABULARY", "GRAMMAR", "LISTENING", "SPEAKING", "WRITING"],
  "order": 1,
  "estimatedMinutes": 20,
  "contentBlocks": [
    {
      "blockId": "intro_dialogue",
      "blockType": "DIALOGUE",
      "order": 1,
      "required": true,
      "title": "Mini dialogue",
      "data": {
        "speakerA": "What time is the meeting?",
        "speakerB": "It starts at 9 a.m. Let's be there by 8:50."
      }
    },
    {
      "blockId": "vocab_01",
      "blockType": "VOCAB_SET",
      "order": 2,
      "required": true,
      "title": "Key vocabulary",
      "data": {
        "items": [
          {
            "term": "schedule",
            "meaning": "lịch trình",
            "ipa": "/ˈskedʒuːl/",
            "example": "I need to adjust my schedule for tomorrow."
          }
        ]
      }
    },
    {
      "blockId": "audio_01",
      "blockType": "AUDIO_CLIP",
      "order": 3,
      "required": false,
      "title": "Listening practice",
      "data": {
        "mediaAssetId": "audio_001",
        "transcript": "I usually start work at 8:30..."
      }
    },
    {
      "blockId": "speak_01",
      "blockType": "SPEAKING_PROMPT",
      "order": 4,
      "required": true,
      "title": "Speaking mission",
      "data": {
        "prompt": "Describe your weekday routine in 5-6 sentences.",
        "minSpeakingSeconds": 60
      }
    },
    {
      "blockId": "write_01",
      "blockType": "WRITING_PROMPT",
      "order": 5,
      "required": true,
      "title": "Writing mission",
      "data": {
        "prompt": "Write 6 short sentences about your weekly schedule.",
        "minWords": 40,
        "rubric": ["grammar", "clarity", "vocabulary", "task_completion"]
      }
    }
  ],
  "completionPolicy": {
    "mode": "ALL_REQUIRED",
    "conditions": [
      {"type": "REQUIRED_BLOCKS_COMPLETED"},
      {"type": "SPEAKING_MIN_SECONDS", "value": 60},
      {"type": "WRITING_SUBMITTED", "value": 1}
    ]
  },
  "aiConfig": {
    "chatbotEnabled": true,
    "speakingEnabled": true,
    "writingFeedbackEnabled": true,
    "suggestedPrompts": [
      "Explain the difference between usually and always.",
      "Give me 5 more examples with schedule."
    ]
  },
  "status": "PUBLISHED"
}
```


### Sample Progress JSON

```json
{
  "userId": "user_001",
  "courseId": "course_english_a2_workplace",
  "moduleId": "module_time_and_plans",
  "lessonId": "lesson_time_daily_routine_01",
  "status": "IN_PROGRESS",
  "completionPercent": 60,
  "metrics": {
    "requiredBlocksCompleted": 3,
    "requiredBlocksTotal": 5,
    "audioPercent": 100,
    "speakingSeconds": 45,
    "writingSubmitted": 0,
    "studySeconds": 720
  },
  "resumeState": {
    "lastBlockId": "speak_01"
  },
  "aiUsage": {
    "chatTurns": 4,
    "speakingSessions": 1,
    "writingSubmissions": 0
  }
}
```


# Phần riêng cho AI features

## AI Chatbot Rules
1. Chatbot phải hoạt động trong vai trò English learning assistant.
2. Chatbot được cấp context gồm: user level, course title, module title, lesson title, lesson content tóm tắt, skill tags.
3. Chatbot phải ưu tiên:
   - giải thích ngữ pháp;
   - giải thích từ/cụm từ;
   - tạo thêm ví dụ;
   - sửa câu ngắn;
   - tạo mini exercise;
   - giải thích bằng tiếng Việt hoặc tiếng Anh đơn giản tùy setting.
4. Chatbot không được tự sửa dữ liệu course/module/lesson.
5. Chatbot không được tự đánh dấu completed lesson.

## AI Speaking Room Rules
1. Speaking room phải hỗ trợ tạo session theo scenario: daily life, work, travel, interview, meeting, customer support... hoặc scenario gắn sẵn vào lesson.
2. Session phải lưu được:
   - `sessionId`
   - `userId`
   - `courseId/moduleId/lessonId` nếu có ngữ cảnh
   - `scenario`
   - `targetSkills`
   - transcript từng turn
   - audio refs nếu có
   - final feedback
3. Final feedback phải có tối thiểu:
   - pronunciation
   - fluency
   - grammar
   - vocabulary
   - relevance to prompt
   - strengths
   - common mistakes
   - suggested next practice
4. Nếu voice pipeline lỗi, phải cho fallback text-only session để không chặn luồng học.

## AI Writing Feedback Rules
1. Writing prompt có thể nằm trong `TEXT` hoặc `VIDEO` lesson.
2. User có thể lưu draft rồi submit final.
3. AI feedback phải gồm:
   - rubric scores
   - major mistakes
   - suggested corrections
   - improved sample version ngắn
4. Hệ thống phải lưu bài gốc và feedback riêng để user xem lại sau.

# Định nghĩa dữ liệu và quy ước triển khai

## Quy ước status
- User: `ACTIVE`, `SUSPENDED`, `ARCHIVED`
- Course: `DRAFT`, `REVIEW`, `PUBLISHED`, `ARCHIVED`
- Module: `DRAFT`, `PUBLISHED`, `ARCHIVED`
- Lesson: `DRAFT`, `PUBLISHED`, `ARCHIVED`
- Quiz: `DRAFT`, `PUBLISHED`, `ARCHIVED`
- Progress: `NOT_STARTED`, `IN_PROGRESS`, `COMPLETED`, `FAILED`, `LOCKED`

## Quy ước timestamp
Mọi collection nghiệp vụ chính phải có `createdAt`, `updatedAt`. Các collection trạng thái có thêm các cột domain-specific như `publishedAt`, `startedAt`, `completedAt`, `lastAccessedAt`.

## Quy ước audit
- Ghi audit cho login/logout.
- Ghi audit cho Admin CRUD và publish actions.
- Ghi audit cho các lỗi AI quan trọng.

## Quy ước nội dung động
- Không nhúng bài học thật vào source code trừ seed/demo data.
- Frontend render lesson dựa trên `lesson.type` + `contentBlocks[].blockType`.
- Thêm block type mới trong tương lai không được yêu cầu thay đổi database schema lớn; chỉ cần thêm renderer và validation tương ứng.

# Baseline implementation để AI code thống nhất

| Hạng mục | Đề xuất |
| --- | --- |
| Kiến trúc repo | Monorepo TypeScript: apps/web, apps/mobile, apps/api, packages/shared-types. |
| Backend | NestJS hoặc Express + TypeScript, REST API, Mongoose/MongoDB driver, JWT auth. |
| Web | Next.js hoặc React + Vite cho user portal và admin portal. |
| Mobile | React Native Expo dùng chung API với web. |
| Media | Storage abstraction; MVP dùng local storage hoặc MinIO/S3-compatible nếu muốn dễ mở rộng. |
| AI | AI Gateway abstraction cho LLM, STT, TTS; provider cấu hình qua env, không hardcode nhà cung cấp. |
| Validation | DTO + schema validation (class-validator/Zod/Joi) ở backend; form validation ở frontend. |
| Observability | Structured logging, error monitoring, health endpoint, audit logs. |

# Kết luận phạm vi bàn giao cho AI coder
Từ tài liệu này, AI coder phải có khả năng triển khai:
1. Backend API hoàn chỉnh cho auth, course/module/lesson/quiz/progress/AI/admin.
2. MongoDB schema và indexes.
3. Web user portal, mobile app và web admin portal.
4. Dynamic lesson renderer theo skeleton block-based.
5. Quiz engine, progress engine và AI integrations.
6. Permission, validation, error handling, status flow và reporting cơ bản.

Nếu cần ưu tiên triển khai theo sprint kỹ thuật, thứ tự nên là:
1. Auth + RBAC
2. Admin CMS cho course/module/lesson/quiz/media
3. User catalog + lesson player + progress
4. Quiz engine
5. AI chatbot
6. AI speaking room
7. Writing feedback + reports