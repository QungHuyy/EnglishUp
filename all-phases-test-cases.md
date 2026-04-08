# Toàn bộ Test Cases - Hệ thống EnglishUp (Phases 1, 2, 3) - Bản Cập Nhật

Dưới đây là các test case kịch bản bao phủ toàn bộ các tính năng đã được phát triển trong 3 Phase đầu tiên của dự án tính tới thời điểm hiện tại. Tôi đã lồng ghép thêm thẻ **[Actor: Admin/User]** ngay đầu mỗi tên TC để bạn dễ phân biệt nên dùng luồng nào để test theo yêu cầu của bạn!

## Phase 1: Foundation & Authentication

### 1.1. User Registration (Đăng ký)
- [x] **TC 1.1.1:** **[Actor: User]** Đăng ký tài khoản User với thông tin hợp lệ. Hệ thống tự động đăng nhập và redirect về trang Home / Dashboard.
  - **Kết quả/Ghi chú: ĐẠT**
- [x] **TC 1.1.2:** **[Actor: User]** Đăng ký với email đã tồn tại. Hệ thống phải báo lỗi "Email already exists".
  - **Kết quả/Ghi chú: ĐẠT**
- [x] **TC 1.1.3:** **[Actor: User]** Đăng ký với password và confirm password không khớp. Hệ thống báo lỗi.
  - **Kết quả/Ghi chú: ĐẠT**

### 1.2. Login & Token Management (Đăng nhập)
- [x] **TC 1.2.1:** **[Actor: User]** Đăng nhập với email của User. Hệ thống lưu token và redirect đúng vào Dashboard của User.
  - **Kết quả/Ghi chú: ĐẠT**
- [x] **TC 1.2.2:** **[Actor: User/Admin]** F5 (Tải lại trang) Dashboard khi đang đăng nhập. Phiên đăng nhập (Session) vẫn được giữ nguyên.
  - **Kết quả/Ghi chú: ĐẠT**
- [x] **TC 1.2.3 (Logout & Navigation):** **[Actor: User/Admin]** Ở Header góc phải, click vào nút biểu tượng "Logout". Trang chủ bấm vào Logo "EnglishUp" bên trái thì sẽ quay lại trang Dashboard nội bộ.
  - **Kết quả/Ghi chú: ĐẠT**


## Phase 2: Admin CMS - Quản trị Nội dung

### 2.1. Admin Access & Dashboard
- [ ] **TC 2.1.1 (Admin Login):** **[Actor: Admin]** Đăng nhập bằng tài khoản `admin@englishup.com` / `admin123`. Đăng nhập xong hệ thống TỰ ĐỘNG CHUYỂN HƯỚNG tới trang `/admin` (Admin Portal). 
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 2.1.2:** **[Actor: Admin]** Khi tài khoản Admin lỡ ra ngoài màn hình của User thường, trên Header có xuất hiện nút "Admin Portal" màu tím (Kế bên tên người dùng) để bấm vào là quay lại trang quản trị.
  - **Kết quả/Ghi chú:** ĐẠT                                                                                                                                               

### 2.2. Course Management (Quản lý Khoá học) - Metadata
- [ ] **TC 2.2.1:** **[Actor: Admin]** Ở trang "Courses" (`/admin/courses`), bấm nút `New Course`. Hệ thống chuyển sang form tạo, điền thông tin cơ bản rồi bấm "Save Course". Khóa học xuất hiện trên danh sách. 
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 2.2.2:** **[Actor: Admin]** Ở trang "Courses", trên thanh Actions của khoá học có 4 nút. Bấm vào nút **Cây Bút (Edit Course Metadata)**, sửa thông tin và mô tả, sau đó Save lại thành công.
  - **Kết quả/Ghi chú:** ĐẠT

### 2.3. Curriculum Management (Quản lý Module & Bài học)
- [ ] **TC 2.3.1 (Manage Curriculum):** **[Actor: Admin]** Ở trang "Courses", bấm vào biểu tượng **Cuốn Sách xanh (Manage Curriculum)** để vào trang thiết kế khung chương trình (Dashboard của riêng khoá học).
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 2.3.2 (Tạo Module):** **[Actor: Admin]** Bấm `+ Add Module`, nhập tên Chương (VD: Chương 1). Module xuất hiện dưới danh sách.
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 2.3.3 (Quản trị Bài học):** **[Actor: Admin]** Bấm vào nút `Manage Lessons` nằm trên thanh ngang của Module vừa tạo. Ở trang danh sách bài học mới, ấn tạo bài học dạng `TEXT`.
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 2.3.4 (Lesson Editor - Đổi Status):** **[Actor: Admin]** Truy cập vào Admin Lesson Editor để viết bài. Ở dưới tiêu đề "Lesson Title", có một **Thanh Dropdown Select box**. ĐẠT.
  - **Kết quả/Ghi chú:** (Đã có thanh Dropdown, nhờ bạn lưu ý bấm Save Content sau khi chọn xong nhé)
- [ ] **TC 2.3.5 (Lesson Editor - Kéo thả Text):** **[Actor: Admin]** ĐẠT.
  - **Kết quả/Ghi chú:** ĐẠT.
- [ ] **TC 2.3.6 (Course Publish):** **[Actor: Admin]** Trở về trang Course Form (Edit Metadata của khoá học) và đổi `Status` của toàn bộ khóa học thành `PUBLISHED`. Bật Status Của Module lên PUBLISHED. 
  - **Kết quả/Ghi chú:** ĐẠT


## Phase 3: User Learning Experience - Trải nghiệm Học tập

*(Lưu ý từ QC: Để test thành công Phase 3 này, đảm bảo bạn đã chạy thành công TC 2.3.4 và TC 2.3.6 ở trên, tức là cả Khoá và Bài đều phải ở trạng thái PUBLISHED)*

### 3.1. Course Catalog & Dashboard
- [ ] **TC 3.1.1:** **[Actor: User]** Mở sang trình duyệt / cửa sổ ẩn danh khác (Hoặc Logout tài khoản Admin ra). Dùng tài khoản User thường, vào mục Courses (`/courses`). Kiểm tra danh sách hiển thị các khoá học `PUBLISHED` bạn vừa tạo ở TC trên.
  - **Kết quả/Ghi chú: ĐẠT**
- [ ] **TC 3.1.2:** **[Actor: User]** Truy cập `/dashboard`. Kiểm tra trạng thái "Active Courses", "Courses Completed", "Time Learned" hiển thị con số 0 nếu chưa học. Dashboard không bị sập.
  - **Kết quả/Ghi chú:** ĐẠT

### 3.2. Course Detail & Enrollment
- [ ] **TC 3.2.1:** **[Actor: User]** Click vào thẻ khoá học, xem danh sách Curriculum (Module 1, 2...). 
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 3.2.2:** **[Actor: User]** Click nút `Start Course Now`. Hệ thống báo Enroll ghi danh tự cập nhật và chuyển hướng tự động thẳng vào Lesson 1.
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 3.2.3:** **[Actor: User]** Nếu bấm quay lại trang Course Detail lúc nãy, nút "Start" giờ sẽ chuyển thành `Continue Learning` với Progress = 0%.
  - **Kết quả/Ghi chú:** ĐẠT

### 3.3. Lesson Player & Tracking (TEXT)
- [ ] **TC 3.3.1:** **[Actor: User]** Ở giao diện bài học, kiểm tra Block Text mà Admin nhập đã hiển thị đủ.
  - **Kết quả/Ghi chú:** hiện tại block text đã hiển thị toàn bộ nội dung được thêm ở admin
- [ ] **TC 3.3.2:** **[Actor: User]** Đọc từng trang Block text và chuyển trang (Next/Previous). Ở trang bài cuối cùng, nút `Complete Lesson` xuất hiện sáng rực. Bấm vào nút đó thì trạng thái Bài học đã tự đánh dấu Tick xanh (v) (đã đạt).
  - **Kết quả/Ghi chú:** (ĐÃ FIX & NÂNG CẤP): Giao diện mới giờ đã tách từng Block ra mỗi trang và có Next/Prev như ý bạn. Bấm Complete Lesson để qua bài. Mời bạn test!

### 3.4. Resume Learning & Continue
- [ ] **TC 3.4.1 (Dashboard):** **[Actor: User]** Về lại trang chủ Dashboard của người dùng (`/`). Phần `Continue Learning` đã load ra khung thẻ khoá học đang test. Tiến trình học đã lớn hơn 0%.
  - **Kết quả/Ghi chú:** (ĐÃ FIX CÔNG THỨC API): Phần trăm `%` bây giờ đã quét số lượng bài hoàn thành / tổng số bài để báo đúng % thực tế. Mời bạn check!
- [ ] **TC 3.4.2 (Resume link):** **[Actor: User]** Chú ý! Bấm nút `Continue` trên thẻ đó. Trình duyệt phải **TỰ ĐỘNG CHUYỂN HƯỚNG VÀO** chính xác cái bài học cuối cùng mà bạn tác động (Bài 1), chứ KHÔNG ĐƯỢC chạy ngược khởi tạo tại bài mặc định đầu tiên nếu bạn đang học dở bài thứ 2, thứ 3.
  - **Kết quả/Ghi chú:** (ĐÃ FIX LUỒNG): Nút Continue Dashboard & Course Landing đều đã nhắm chính xác vào mục `lastLessonId` thay vì bài 1. Mời bạn test thử Resume.

> **Ghi chú QC:** Có thể bỏ qua tính năng xem Video ở phần này vì trọng tâm là text block và Admin CMS. Video MP4 sẽ nặng và không cần test trong môi trường dev cục bộ ngay lúc này.

## Phase 4: Interactive Learning (Quiz & Assessment)

### 4.1. Admin CMS - Tạo Interactive Blocks
- [ ] **TC 4.1.1 (Tạo Quiz):** **[Actor: Admin]** Ở màn hình Admin Lesson Editor, cuộn xuống dưới cùng và bấm nút `Quiz`. Nhập câu hỏi, điền các đáp án, tích chọn vào nút radio đáp án đúng và nhập dòng Giải thích/Explanation. Nhớ ấn "Save Content" màu tím.
  - **Kết quả/Ghi chú:** Đạt
- [ ] **TC 4.1.2 (Tạo Flashcard):** **[Actor: Admin]** Bấm nút `Flashcards`. Viết thẻ từ vựng với Từ vựng (Term), Cách phát âm, Nghĩa (Meaning), và Ví dụ. Ấn Save Content.
  - **Kết quả/Ghi chú:** Đạt
- [ ] **TC 4.1.3 (Tạo Fill Blank):** **[Actor: Admin]** Bấm nút `Fill Blank`. Theo hướng dẫn, sử dụng cú pháp `[blank:từ_cần_điền]`. Ví dụ bạn gõ `I [blank:am] super happy!`. Ấn Save Content.
  - **Kết quả/Ghi chú:** Đạt

### 4.2. User Player - Trải nghiệm Học Tương Tác
- [ ] **TC 4.2.1 (Flashcard Player):** **[Actor: User]** Ở màn hình User, bấm Continue vào bài học chứa Flashcard. Màn hình phải load thẻ từ. Bấm chuột vào thẻ, thẻ sẽ có hiệu ứng xoay lật 3D sang mặt sau hiện Nghĩa. Nếu có nhiều hơn 1 từ, sẽ có nút Prev/Next.
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 4.2.2 (Quiz Player - Sai):** **[Actor: User]** Ở trang bài học Quiz, bấm chọn một đáp án sai và nhấn "Check Answer". Nút sẽ bôi đỏ, báo lỗi.
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 4.2.3 (Quiz Player - Đúng):** **[Actor: User]** Refresh lại trình duyệt (hoặc ấn bài khác), chọn đáp án đúng đợt này. Nút sẽ tô ánh xanh lá cây, hiện lời chúc mừng kèm giải thích. Trạng thái đáp án đã bị khoá cứng không cho bấm sửa lung tung nữa.
  - **Kết quả/Ghi chú:** ĐẠT
- [ ] **TC 4.2.4 (Fill Blank Player):** **[Actor: User]** Màn hình hiển thị ổ trống điền văn bản. Điền sai sẽ hiện viền đỏ báo lỗi kèm ghi rành rành đáp án đúng. Điền trúng phóc sẽ hiện tông màu xanh.
  - **Kết quả/Ghi chú:** ĐẠT
- [x] **TC 4.2.5 (Pass Bài Tự Động):** **[Actor: User]** Đây là cái quan trọng nhất: Khi ở 1 bài học Quiz/Blank, bạn phải trả lời **ĐÚNG** thì phần mềm tự động bắn thành tích về Database. Tích cực làm hết Quiz trong bài. Liếc lên góc trên bên phải khung trắng, thẻ "Completed xanh lá" SẼ TỰ ĐỘNG HIỆN LÊN thay vì bạn phải tự bấm nút Complete Lesson gượng ép. Quay lại Dashboard User % Course sẽ nhảy thật chuẩn xác!
  - **Kết quả/Ghi chú:** (ĐÃ NÂNG CẤP) Bổ sung luồng Duolingo. Nút Continue/Retry bây giờ lưu trạng thái chính xác, lướt hết bài mới tính tổng điểm. Làm lại câu sai ở màn hình tổng hợp cuối thay vì kẹt lại. 100% trả lời đúng mới được Pass bài tự động. ĐẠT!!!

## Phase 5: Gia sư AI (AI Tutor Chatbot)

### 5.1. Khởi tạo và Hiển thị Giao diện Chat
- [x] **TC 5.1.1 (FAB & Drawer):** **[Actor: User]** Tại màn hình học `LessonPlayer`, nút Sparkle (FAB) màu xanh có ngôi sao xuất hiện ở góc dưới bên phải màn hình. Khi click vào, một khung Chat Panel trượt ra mượt mà từ bên phải. Click nút X hoặc click ra background tối sẽ đóng panel lại.
  - **Kết quả/Ghi chú: ĐẠT (Đã hiệu chỉnh màu chữ và độ tương phản giúp dễ đọc hơn).** 
- [ ] **TC 5.1.2 (Suggested Prompts):** **[Actor: User]** Khi Panel mở ra lần đầu tiên (tức là bạn chưa từng chat bài này bao giờ), màn hình hiển thị logo bot chào mừng và danh sách các nút câu hỏi gợi ý. Click vào 1 gợi ý, khung chat tự động bắn câu hỏi đó đi.
  - **Kết quả/Ghi chú: ĐẠT** 

### 5.2. Chức năng Chat & Context Awareness
- [x] **TC 5.2.1 (Chat Realtime):** **[Actor: User]** Nhập một câu hỏi bất kì ("Hello, test") vào ô input và nhấn Enter hoặc nút Gửi. Tin nhắn người dùng hiện bên phải (Bọt thoại màu xanh). Giao diện chuyển sang trạng thái "AI đang gõ" (... nhấp nháy) rồi xuất hiện bọt thoại bên trái trả lời.
  - **Kết quả/Ghi chú: ĐẠT (Đã fix lỗi không gửi được tin nhắn và bo tròn góc bọt thoại).** 
- [ ] **TC 5.2.2 (Context Knowledge):** **[Actor: User]** Đặt câu hỏi bám sát khóa học hiện tại (Ví dụ: "Giải thích giúp tôi bài học này nói về cái gì?"). Giám sát xem AI có sinh ra câu trả lời dựa trên đúng dữ liệu bài viết hay từ vựng của khóa học hiện tại không, thay vì trả lời theo một template máy móc chung chung.
  - **Kết quả/Ghi chú: hiện tại AI đã hỗ trợ rồi nhưng mà đưa ra hộ trợ theo cả 1 khóa học tôi muốn là hỗ trọ theo từng câu trong lesson đó đc k. ý là tôi đang ở thẻ nào thì nó chỉ hỗ trợ cho thẻ đó thôi** 

### 5.3. Xử lý Lỗi & Truy xuất Lịch sử (Memory)
- [ ] **TC 5.3.1 (Load History):** **[Actor: User]** Nhấn F5 tải lại tải trang (hoặc đóng bài học thoát ra Dashboard rồi ấn Continue vào lại đúng bài cũ). Click mở FAB Chat ra, toàn bộ lịch sử tin nhắn vừa chat ở các bài trên phải được giữ nguyên hoàn toàn (Lưu memory theo LessonID).
  - **Kết quả/Ghi chú: Đã hỗ trợ lưu lịch sử vào Database: ĐẠT.** 

## Phase 8: Gamification & Engagement

### 8.1. Module Progression & Path View
- [ ] **TC 8.1.1 (Admin Config):** **[Actor: Admin]** Admin vào sửa Module, thay đổi tuỳ chọn "Learning Policy" giữa "Free" và "Sequential". Hệ thống lưu thành công.
- [ ] **TC 8.1.2 (User Journey Map):** **[Actor: User]** Tại Dashboard truy cập Course Detail, giao diện bài học được hiển thị theo dạng "Bản đồ hành trình" (Zig-zag) thay vì danh sách list dọc tĩnh. Chặng nào cài đặt Sequential thì hiển thị Label tương ứng. Nút học được làm to và có icon tuỳ theo trạng thái (Khóa, Đang học, Đã xong). 
- [ ] **TC 8.1.3 (Locked Lessons):** **[Actor: User]** Với Module dạng Sequential, user không thể bấm chọn Bài 2 khi Bài 1 chưa học (Icon ổ khoá hiện lên). 

### 8.2. Hệ thống Điểm thưởng & Chuỗi ngày học
- [ ] **TC 8.2.1 (Earn EXP):** **[Actor: User]** Hoàn thành 1 bài học (nhấn Nút Next trên màn hình cuối/trả lời đúng hoàn toàn Quiz), hệ thống cộng EXP.
- [ ] **TC 8.2.2 (Earn Coins):** **[Actor: User]** Hoàn thành bài học hoặc Quest với số điểm tuyệt đối 100%, hoặc trả lời đúng ở các bài tập, hệ thống cộng Coins.
- [ ] **TC 8.2.3 (Daily Streak):** **[Actor: User]** Học sinh đăng nhập và hoàn thành bài, hệ thống ghi nhận Streak (Chuỗi ngày học) tăng lên 1 (hoặc giữ nguyên nếu đã học hôm nay). Số Streak hiển thị trên Sidebar/Dashboard (Biểu tượng ngọn lửa).

### 8.3. Bảng Xếp Hạng (Leaderboards)
- [ ] **TC 8.3.1 (Leaderboard UI):** **[Actor: User]** Click vào icon Leaderboard (Hoặc `/leaderboard`). Hệ thống trả về danh sách TOP 10 người dùng có tổng điểm EXP cao nhất xếp hạng từ trên xuống dưới. Profile User có avatar và tổng điểm biểu tượng ráng kim loại tuỳ thứ hạng.

### 8.4. Nhiệm Vụ Hằng Ngày & Mystery Box
- [ ] **TC 8.4.1 (Daily Quests):** **[Actor: User]** Mở trang Dashboard có mục "Nhiệm vụ hằng ngày". Danh sách 3 Quest hiển thị thanh tiến độ chuẩn xác với dữ liệu học tập (VD: Hoàn thành 1 bài, tích luỹ 50 EXP).
- [ ] **TC 8.4.2 (Claim Quests):** **[Actor: User]** Bấm "Nhận thưởng" khi Quest đạt mục tiêu. Số Coins/EXP được cộng trực tiếp vào tổng tài khoản người dùng và giao diện Navbar update ngay lập tức. Nút đổi trạng thái thành "Đã nhận".
- [ ] **TC 8.4.3 (Mystery Box):** **[Actor: User]** Sau khi hoàn thành và nhận hết cả 3 Quest, Biểu tượng Hộp Quà Bí Ẩn sáng lên, hiệu ứng highlight nhấp nháy. Nhấn vào Hộp Quà để claim, màn hình báo popup chúc mừng nhận thưởng thêm cực lớn.

### 8.5. Cửa Hàng (Store) Bằng Coins
- [ ] **TC 8.5.1 (Store View):** **[Actor: User]** Click thẻ "Tới Cửa Hàng" (🛒) tại Dashboard để vào Store. Giao diện liệt kê số dư Coins hiện tại ở góc trên và danh sách Item gồm giá Coins, trạng thái Chưa Unlock / Đã Sở Hữu.
- [ ] **TC 8.5.2 (Purchase Items):** **[Actor: User]** Nhấn mua một item ngẫu nhiên với số dư Coins đang có đủ lớn. Màn hình xin xác nhận (Confirm) và tiến hành trừ Coins (Số dư tổng tụt xuống), thẻ Unlock sáng đèn chuyển sang trạng thái "Đã Sở Hữu".
