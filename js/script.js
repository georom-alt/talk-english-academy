'use strict';

const translations = {
    "vi": {
        "promo_label": "Tư vấn và đánh giá ban đầu miễn phí",
        "promo_title": "Bắt đầu nói tiếng Anh tự tin hơn",
        "promo_intro": "Bạn chưa biết nên bắt đầu từ đâu? Làm bài tự đánh giá ngắn, sau đó trao đổi cùng Teacher George để chọn khóa học phù hợp với mục tiêu và nhu cầu của bạn.",
        "promo_practical": "Tiếng Anh cơ bản, thực tế cho cuộc sống và công việc. Kết quả tự đánh giá gợi ý điểm bắt đầu; George sẽ xác nhận trong buổi học thử qua Microsoft Teams.",
        "promo_find": "Tìm khóa học phù hợp",
        "promo_register": "Đăng ký tư vấn miễn phí",
        "promo_free": "Miễn phí. Không bắt buộc đăng ký khóa học.",
        "promo_step_1": "Chọn mục tiêu và làm bài tự đánh giá.",
        "promo_step_2": "Gửi yêu cầu và thời gian phù hợp theo giờ Việt Nam.",
        "promo_step_3": "Nhận lịch xác nhận để trao đổi trực tiếp với George.",
        "promo_an": "An — Student Success Advisor in Vietnam — hỗ trợ bằng tiếng Việt về đăng ký và thông tin lớp học.",
        "promo_terms": "Học phí, lịch học và điều kiện đăng ký được xác nhận trước khi thanh toán. Yêu cầu tư vấn không tạo tài khoản hay giữ chỗ trong khóa học.",
        "form_review": "Xem lại thông tin và gợi ý trước khi gửi",
        "form_delivery_note": "Có email: bạn có thể nhận thư xác nhận yêu cầu sau khi gửi trực tiếp. Không có email: An hoặc George liên hệ qua điện thoại/Zalo. Nút email mở thư nháp; bạn cần tự bấm Gửi.",
        "portal_label": "Cổng học tập riêng",
        "portal_title": "Đăng nhập Nói Là Được",
        "portal_intro": "Chọn lối vào của bạn để truy cập tài liệu, luyện tập tự chọn và quản lý học viên.",
        "portal_teacher_title": "Teacher George",
        "portal_teacher_copy": "Quản lý học viên, tài liệu và tài khoản nhân viên.",
        "portal_teacher_login": "Đăng nhập giáo viên",
        "portal_advisor_title": "An · Student Success Advisor in Vietnam",
        "portal_advisor_copy": "Hỗ trợ đăng ký, lịch học và mật khẩu cho học viên Việt Nam được phân công.",
        "portal_advisor_login": "Đăng nhập Cố vấn Học viên tại Việt Nam",
        "portal_student_title": "Học viên",
        "portal_student_copy": "Xem tài liệu, luyện tập tự chọn và nhận phản hồi riêng.",
        "portal_student_login": "Đăng nhập học viên",
        "page_title": "Tiếng Anh Giao Tiếp Online Cho Người Đi Làm | Nói Là Được",
        "page_description": "Tiếng Anh giao tiếp online cho người đi làm và người lớn Việt Nam. Luyện nói thực tế trong công việc và cuộc sống qua Microsoft Teams cùng Teacher George. Đăng ký học thử miễn phí!",
        "menu_open": "Mở menu",
        "menu_close": "Đóng menu",
        "language_label": "Chọn ngôn ngữ",
        "brand_name": "Talk English",
        "brand_tagline": "Nói Là Được",
        "nav_home": "Trang Chủ",
        "nav_about": "Về George",
        "nav_story": "Câu Chuyện",
        "nav_faq": "Câu Hỏi",
        "nav_courses": "Khóa Học",
        "nav_online": "Học Online",
        "nav_portal": "Góc Học Viên",
        "nav_contact": "Liên Hệ",
        "nav_trial": "Đăng Ký Học Thử",
        "hero_eyebrow": "Phương pháp giảng dạy Canada · Thiết kế cho người lớn Việt Nam",
        "hero_title": "Học Tiếng Anh Giao Tiếp Online<br><span>Tự Tin Trong Công Việc Và Cuộc Sống</span>",
        "hero_intro": "Tiếng Anh giao tiếp thực tế dành cho người lớn Việt Nam muốn tự tin hơn trong công việc và cuộc sống hằng ngày.",
        "trial_button": "Đăng Ký Buổi Học Thử Miễn Phí",
        "about_button": "Tìm Hiểu Về George",
        "hero_point_1": "✓ Hội thoại thực tế",
        "hero_point_2": "✓ Hướng dẫn kiên nhẫn",
        "hero_point_3": "✓ Lớp học nhóm nhỏ",
        "trust_1": "Học trực tuyến trực tiếp",
        "trust_2": "Luyện nói trong tình huống thật",
        "trust_3": "Xây dựng sự tự tin từng bước",
        "intro_label": "Mỗi người đều bắt đầu từ một nơi khác nhau",
        "intro_title": "Bạn Không Cần Hoàn Hảo Để Bắt Đầu",
        "intro_lead": "Bạn không cần ngữ pháp hoàn hảo hay phát âm hoàn hảo. Bạn chỉ cần sẵn sàng bắt đầu.",
        "intro_body": "Tại Talk English, chúng tôi tin rằng sự tự tin lớn lên qua từng cuộc hội thoại — trong một môi trường thân thiện, tôn trọng và không gây áp lực.",
        "george_name": "Teacher George",
        "george_role": "Giáo viên Giao tiếp Tiếng Anh",
        "about_label": "Gặp gỡ người sáng lập",
        "about_title": "Xin Chào, Tôi Là George",
        "about_lead": "Tôi thành lập Talk English vì tôi tin rằng học tiếng Anh không chỉ là học ngữ pháp và từ vựng. Đó là xây dựng sự tự tin, kết nối với mọi người và mở ra cơ hội mới.",
        "about_body": "Tôi đã gặp nhiều người lớn tài năng hiểu tiếng Anh nhưng ngại nói. Vì vậy, tôi tạo ra một môi trường nơi học viên có thể đặt câu hỏi, mắc lỗi, luyện tập tình huống thật và tiến bộ từng cuộc hội thoại một.",
        "george_experience": "Trong năm 2005–2006, tôi đã tham gia 93 giờ tình nguyện trong Chương trình Giáo dục Người lớn của Toronto Catholic District School Board tại Canada.",
        "about_quote": "“Bạn không cần phải hoàn hảo. Bạn chỉ cần sẵn sàng bắt đầu — và tôi sẽ đồng hành cùng bạn.”",
        "feature_1_title": "Thực tế",
        "feature_1_body": "Hội thoại dùng được ngay",
        "feature_2_title": "Khuyến khích",
        "feature_2_body": "Không làm người học sợ mắc lỗi",
        "feature_3_title": "Cá nhân hóa",
        "feature_3_body": "Phù hợp với mục tiêu của học viên",
        "value_4_title": "Kiên Nhẫn",
        "value_4_body": "Mỗi người học theo tốc độ khác nhau, và chúng tôi đồng hành từng bước.",
        "value_5_title": "Kết Quả",
        "value_5_body": "Chúng tôi tập trung vào khả năng giao tiếp và sự tiến bộ có thể cảm nhận được.",
        "value_6_title": "Không Bỏ Cuộc",
        "value_6_body": "Chúng tôi không bỏ cuộc với học viên và khuyến khích học viên không bỏ cuộc với chính mình.",
        "practice_policy": "Luyện tập thêm ở nhà là tự chọn. Bạn không bắt buộc làm bài tập, ghi âm hoặc nộp bài. Chúng ta cùng luyện những phần quan trọng trong lớp, với sự hỗ trợ phù hợp với trình độ và mục tiêu của bạn.",
        "why_label": "Học theo cách phù hợp với người lớn",
        "why_title": "Vì Sao Chọn Talk English?",
        "why_intro": "Một môi trường học thân thiện, thực tế và tập trung vào giao tiếp.",
        "why_1_title": "Học Online Qua Teams",
        "why_1_body": "Học trực tiếp với George bằng máy tính, máy tính bảng hoặc điện thoại từ bất cứ nơi đâu.",
        "why_2_title": "Luyện Nói Thực Tế",
        "why_2_body": "Thực hành những tình huống giao tiếp thường gặp trong công việc, du lịch và cuộc sống.",
        "why_3_title": "Phản Hồi Trực Tiếp",
        "why_3_body": "George giúp bạn sửa phát âm, lựa chọn từ ngữ và xây dựng câu trả lời tự nhiên hơn.",
        "why_4_title": "Hỗ Trợ Tiếng Việt",
        "why_4_body": "An hỗ trợ học viên tại Việt Nam về đăng ký, lịch học và thông tin chương trình.",
        "courses_label": "Chọn chương trình phù hợp",
        "courses_title": "Chương Trình Học",
        "courses_intro": "Khám phá các chương trình tiếng Anh thực tế dành cho người lớn. Lộ trình tiêu chuẩn gồm 16 buổi × 50 phút, chia thành 4 gói; một số chương trình chuyên biệt có lộ trình riêng.",
        "courses_directory_link": "Xem danh sách khóa học và lộ trình →",
        "course_1_title": "Beginner English",
        "course_1_subtitle": "Tiếng Anh cho người mới bắt đầu",
        "course_1_item_1": "Chào hỏi và giới thiệu bản thân",
        "course_1_item_2": "Số, thời gian và thông tin cá nhân",
        "course_1_item_3": "Câu hỏi và câu trả lời đơn giản",
        "course_2_title": "Daily Conversation",
        "course_2_subtitle": "Giao tiếp tiếng Anh hằng ngày",
        "course_2_item_1": "Hội thoại trong cuộc sống thật",
        "course_2_item_2": "Phản xạ nghe và nói",
        "course_2_item_3": "Phát âm dễ hiểu hơn",
        "course_3_title": "Business English",
        "course_3_subtitle": "Tiếng Anh trong công việc",
        "course_3_item_1": "Họp và trao đổi công việc",
        "course_3_item_2": "Email và từ vựng doanh nghiệp",
        "course_3_item_3": "Nhà máy, văn phòng và dịch vụ",
        "course_4_title": "Interview English",
        "course_4_subtitle": "Tiếng Anh phỏng vấn xin việc",
        "course_4_item_1": "Giới thiệu kinh nghiệm",
        "course_4_item_2": "Trả lời câu hỏi phỏng vấn",
        "course_4_item_3": "Luyện tập phỏng vấn thử",
        "course_link": "Hỏi về khóa học →",
        "popular": "Phổ biến",
        "online_label": "Đơn giản và thuận tiện",
        "online_title": "Học Online Qua Microsoft Teams",
        "online_lead": "Bạn tham gia lớp học trực tiếp từ nhà hoặc nơi làm việc. Không cần di chuyển và không cần phần mềm phức tạp.",
        "step_1_title": "Trao đổi mục tiêu",
        "step_1_body": "Cho chúng tôi biết trình độ và nhu cầu của bạn.",
        "step_2_title": "Nhận lịch và đường dẫn Teams",
        "step_2_body": "An hỗ trợ thông tin và sắp xếp tại Việt Nam.",
        "step_3_title": "Bắt đầu luyện nói",
        "step_3_body": "Học trực tiếp với George trong môi trường thân thiện.",
        "online_button": "Tìm Hiểu Buổi Học Thử",
        "philosophy_label": "Phương pháp Talk English",
        "philosophy_title": "Nói Được Trước.<br>Hoàn Hảo Sau.",
        "philosophy_body": "Nói trước. Tiến bộ bằng luyện tập.",
        "contact_label": "Liên hệ với chúng tôi",
        "contact_title": "Bắt Đầu Hành Trình Tiếng Anh Của Bạn",
        "contact_intro": "Bạn có thể quét mã Zalo của An để được hỗ trợ bằng tiếng Việt hoặc kết nối trực tiếp với Teacher George.",
        "admin_role": "Cố vấn Thành công Học viên tại Việt Nam",
        "admin_title": "An Nguyen Tu Bui – Cố Vấn Thành Công Học Viên tại Việt Nam",
        "admin_body": "An hỗ trợ bằng tiếng Việt về chương trình, đăng ký, lịch học và các câu hỏi dành cho học viên.",
        "admin_service_1": "Thông tin khóa học",
        "admin_service_2": "Đăng ký",
        "admin_service_3": "Lịch học",
        "admin_service_4": "Hỗ trợ tiếng Việt",
        "an_zalo_title": "Quét mã để liên hệ An về đăng ký khóa học",
        "an_zalo_instruction": "Mở Zalo và quét mã để An tư vấn chương trình, đăng ký và lịch học bằng tiếng Việt.",
        "an_zalo_direct": "Nhắn Tin Cho An Trên Zalo",
        "an_zalo_help": "An có thể hỗ trợ thông tin khóa học, đăng ký và lịch học.",
        "george_contact_title": "Quét mã để liên hệ Teacher George",
        "george_contact_instruction": "Dành cho câu hỏi về phương pháp học, Business English và đào tạo doanh nghiệp.",
        "george_zalo_direct": "Nhắn Tin Cho Teacher George Trên Zalo",
        "teacher_role": "Người sáng lập & Huấn luyện viên giao tiếp tiếng Anh chính",
        "teacher_title": "Teacher George",
        "teacher_body": "Kết nối với George để hỏi về phương pháp học, Business English hoặc đào tạo doanh nghiệp.",
        "email_button": "Gửi Email Cho George",
        "an_email_button": "Gửi Email Cho An",
        "view_profile": "Xem hồ sơ",
        "george_modal_intro": "Tôi giúp người lớn Việt Nam xây dựng sự tự tin và sử dụng tiếng Anh thực tế trong công việc và cuộc sống.",
        "george_modal_heading": "Cách tôi hỗ trợ bạn",
        "george_modal_item_1": "Luyện nói và phát âm dễ hiểu",
        "george_modal_item_2": "Business English và giao tiếp nơi làm việc",
        "george_modal_item_3": "Bài học thực tế, kiên nhẫn và không gây áp lực",
        "george_modal_welcome": "Tôi mong được gặp bạn và giúp bạn đạt được mục tiêu tiếng Anh.",
        "an_modal_intro": "An là người liên hệ đầu tiên, hỗ trợ học viên bằng tiếng Việt trước khi bắt đầu khóa học.",
        "an_modal_heading": "An có thể giúp bạn",
        "an_modal_item_1": "Chọn chương trình phù hợp",
        "an_modal_item_2": "Đăng ký và sắp xếp lịch học",
        "an_modal_item_3": "Giải đáp câu hỏi bằng tiếng Việt",
        "an_modal_welcome": "Tôi rất vui được trả lời câu hỏi và giúp bạn bắt đầu hành trình tiếng Anh.",
        "email_address_label": "Email:",
        "final_label": "Bắt đầu ngay hôm nay",
        "final_title": "Bạn Không Cần Hoàn Hảo.<br>Bạn Chỉ Cần Bắt Đầu.",
        "footer_brand": "Nói Là Được – Talk English",
        "footer_tagline": "Tiếng Anh giao tiếp cho người lớn Việt Nam",
        "story_label": "Vì sao tôi giảng dạy",
        "story_title": "Tiếng Anh Có Thể Thay Đổi Cơ Hội Trong Cuộc Sống",
        "story_lead": "Khi chuyển đến Canada và xây dựng lại cuộc sống, tôi hiểu rõ giao tiếp quan trọng như thế nào đối với công việc, các mối quan hệ và cảm giác thuộc về một cộng đồng.",
        "story_body_1": "Những trải nghiệm đó đã dạy tôi rằng người lớn không cần thêm áp lực. Họ cần sự hướng dẫn thực tế, sự kiên nhẫn và một giáo viên tin rằng họ có thể tiến bộ.",
        "story_body_2": "Dù mục tiêu của bạn là giao tiếp tại nơi làm việc, chuẩn bị phỏng vấn, đi du lịch hay đơn giản là nói tự tin hơn, tôi rất vui được hỗ trợ bạn trên hành trình đó.",
        "story_highlight": "Chúng tôi tin rằng mỗi cuộc hội thoại là một cơ hội để trưởng thành, và mỗi học viên xứng đáng có một giáo viên tin tưởng vào họ.",
        "value_1_title": "Trái Tim",
        "value_1_body": "Chúng tôi thật lòng quan tâm đến hành trình của từng học viên.",
        "value_2_title": "Tôn Trọng",
        "value_2_body": "Mỗi học viên được khuyến khích, lắng nghe và đối xử với sự tôn trọng.",
        "value_3_title": "Chất Lượng",
        "value_3_body": "Mỗi bài học được chuẩn bị cẩn thận, thực tế và có mục tiêu rõ ràng.",
        "team_label": "Những người đồng hành cùng bạn",
        "team_title": "Gặp George Và An",
        "team_intro": "Một đội ngũ nhỏ, thân thiện và luôn sẵn sàng hỗ trợ học viên.",
        "team_george_role": "Người sáng lập & Giáo viên giao tiếp tiếng Anh",
        "team_george_body": "George giảng dạy trực tiếp từ Canada và tập trung vào giao tiếp thực tế, phát âm dễ hiểu và xây dựng sự tự tin.",
        "team_an_role": "Cố vấn Thành công Học viên tại Việt Nam",
        "team_an_body": "An hỗ trợ bằng tiếng Việt về chương trình, đăng ký, lịch học và các câu hỏi trước khi học viên bắt đầu.",
        "progress_label": "Tiến bộ thực tế",
        "progress_title": "Mỗi Bước Tiến Đều Có Ý Nghĩa",
        "progress_intro": "Chúng tôi sẽ chia sẻ câu chuyện của học viên khi có sự đồng ý của họ. Mục tiêu là ghi nhận sự tiến bộ thật, không phải tạo ra những lời quảng cáo hoàn hảo.",
        "progress_1_title": "Tự tin giới thiệu bản thân",
        "progress_1_body": "Từ những câu ngắn đến một phần giới thiệu rõ ràng trong công việc và cuộc sống.",
        "progress_2_title": "Mô tả công việc bằng tiếng Anh",
        "progress_2_body": "Học viên luyện cách giải thích nhiệm vụ, quy trình và trách nhiệm của mình.",
        "progress_3_title": "Bớt sợ mắc lỗi",
        "progress_3_body": "Tiến bộ bắt đầu khi học viên dám nói, nhận phản hồi và thử lại.",
        "faq_label": "Câu hỏi thường gặp",
        "faq_title": "Bạn Có Thắc Mắc?",
        "faq_intro": "Những câu trả lời ngắn gọn trước khi bạn đăng ký buổi học thử.",
        "faq_1_q": "Tôi là người mới bắt đầu. Tôi có thể tham gia không?",
        "faq_1_a": "Có. Chương trình Beginner English được thiết kế cho người mới bắt đầu và người đã học nhưng chưa tự tin nói.",
        "faq_2_q": "Lớp học được tổ chức như thế nào?",
        "faq_2_a": "Lớp học trực tuyến trực tiếp qua Microsoft Teams. Bạn có thể tham gia bằng máy tính, máy tính bảng hoặc điện thoại.",
        "faq_3_q": "Tôi có được hỗ trợ bằng tiếng Việt không?",
        "faq_3_a": "Có. An hỗ trợ học viên bằng tiếng Việt về đăng ký, lịch học và thông tin chương trình.",
        "faq_4_q": "Đây có phải khóa luyện thi IELTS không?",
        "faq_4_a": "Không. Talk English tập trung vào giao tiếp thực tế, tiếng Anh công việc và xây dựng sự tự tin khi nói.",
        "faq_5_q": "Tôi cần chuẩn bị gì cho buổi học online?",
        "faq_5_a": "Bạn cần thiết bị có internet, tai nghe hoặc loa, microphone và một nơi tương đối yên tĩnh.",
        "form_label": "Đăng ký buổi học thử miễn phí",
        "form_title": "Cho Chúng Tôi Biết Mục Tiêu Của Bạn",
        "form_intro": "Điền thông tin, rồi chọn gửi đăng ký trực tiếp hoặc gửi bằng ứng dụng email. Bạn cũng có thể liên hệ An qua Zalo.",
        "form_name": "Họ và tên",
        "form_contact": "Email hoặc số Zalo",
        "form_zalo": "Số điện thoại / Zalo",
        "form_email_optional": "Email (không bắt buộc)",
        "form_referred_by": "Người giới thiệu (không bắt buộc)",
        "form_level": "Trình độ hiện tại",
        "level_beginner": "Người mới bắt đầu",
        "level_elementary": "Sơ cấp",
        "level_intermediate": "Trung cấp",
        "level_unsure": "Tôi chưa chắc",
        "form_time": "Thời gian học phù hợp · giờ Việt Nam (UTC+7)",
        "time_morning": "Buổi sáng",
        "time_afternoon": "Buổi chiều",
        "time_evening": "Buổi tối",
        "time_weekend": "Cuối tuần",
        "time_flexible": "Linh hoạt",
        "form_trust_1": "✓ Không cần tài khoản Gmail",
        "form_trust_2": "✓ Email không bắt buộc",
        "form_trust_3": "✓ An sẽ hỗ trợ bằng tiếng Việt",
        "form_consent": "Tôi đồng ý để Talk English liên hệ với tôi về buổi học thử và chương trình học.",
        "form_zalo_option": "Quét Zalo Của An",
        "form_goal": "Mục tiêu học tiếng Anh",
        "form_choose": "Vui lòng chọn",
        "goal_confidence": "Nói tiếng Anh tự tin hơn",
        "goal_work": "Tiếng Anh trong công việc",
        "goal_interview": "Chuẩn bị phỏng vấn",
        "goal_travel": "Du lịch và cuộc sống hằng ngày",
        "goal_other": "Mục tiêu khác",
        "form_message": "Tin nhắn",
        "form_message_placeholder": "Bạn có thể cho chúng tôi biết thêm về mục tiêu hoặc câu hỏi của bạn.",
        "form_submit": "Gửi Đăng Ký Trực Tiếp",
        "form_email_an": "Gửi Đăng Ký Qua Email",
        "form_email_both": "Gửi Bằng Ứng Dụng Email",
        "form_copy": "Sao Chép Nội Dung",
        "form_opened": "Ứng dụng email mở thư nháp. Kiểm tra nội dung và bấm Gửi để hoàn tất.",
        "form_copied": "Đã sao chép nội dung đăng ký. Bạn có thể dán vào email hoặc Zalo.",
        "form_copy_failed": "Không thể sao chép tự động. Vui lòng chọn và sao chép nội dung thủ công.",
        "form_note": "Đăng ký trực tiếp được gửi đến hello@noiladuoc.com. Bạn cũng có thể dùng ứng dụng email hoặc liên hệ An qua Zalo.",
        "form_sending": "Đang gửi đăng ký...",
        "form_success": "Cảm ơn bạn! Yêu cầu học thử đã được gửi để xử lý. An hoặc George sẽ liên hệ để thống nhất lịch học. Đây chưa phải xác nhận giờ học hay đăng ký khóa học trả phí.",
        "form_activation": "Đăng ký đã được gửi. George cần xác nhận email kích hoạt FormSubmit lần đầu tiên để bắt đầu nhận biểu mẫu.",
        "form_error": "Hiện chưa thể gửi đăng ký. Vui lòng dùng nút email hoặc liên hệ An qua Zalo.",
        "footer_location": "Toronto, Canada · Học trực tuyến qua Microsoft Teams",
        "footer_support": "Teacher George · An – Cố vấn Thành công Học viên tại Việt Nam",
        "copyright": "© 2026 Nói Là Được – Talk English. Bảo lưu mọi quyền.",
        "meet_students_button": "Gặp Gỡ Học Viên",
        "price_group_button": "Bắt Đầu Luyện Nói",
        "price_business_button": "Phát Triển Sự Nghiệp",
        "price_private_button": "Đăng Ký Học Riêng",
        "pricing_includes_title": "Mỗi chương trình đều bao gồm",
        "pricing_include_1": "✓ Tài liệu học tập",
        "pricing_include_2": "✓ Luyện nói trong mỗi buổi",
        "pricing_include_3": "✓ Luyện tập thêm tự chọn",
        "pricing_include_4": "✓ Phản hồi cá nhân",
        "pricing_include_5": "✓ Môi trường học thân thiện",
        "academy_signature": "“Một ngày nào đó, chúng tôi hy vọng câu chuyện của bạn sẽ truyền cảm hứng cho một người khác bắt đầu.”",
        "nav_students": "Học Viên",
        "pricing_label": "Học phí ra mắt",
        "pricing_title": "Chọn Hành Trình Học Phù Hợp Với Bạn",
        "pricing_intro": "Bắt đầu bằng buổi học thử miễn phí. Giá sáng lập giúp người học Việt Nam bắt đầu với mức phí phù hợp hơn.",
        "price_trial_badge": "Bắt đầu tại đây",
        "price_trial_title": "Buổi Học Thử",
        "price_trial_amount": "Miễn phí",
        "price_trial_body": "60 phút để tìm hiểu trình độ, mục tiêu và cách học phù hợp.",
        "price_trial_button": "Đăng Ký Học Thử",
        "price_group_badge": "Ưu đãi học viên đầu tiên",
        "price_group_title": "Giao Tiếp Nhóm Nhỏ",
        "price_month": " / tháng",
        "price_group_period": " / 4 tuần",
        "price_interview_period": " / 2 buổi",
        "price_group_detail": "8 buổi × 50 phút",
        "price_group_item_1": "2 buổi trực tuyến trực tiếp mỗi tuần",
        "price_group_item_2": "Hoặc trả 149.000 ₫ mỗi tuần",
        "price_group_item_3": "Luyện nói, sửa phát âm và nhận xét tiến bộ",
        "price_business_badge": "Workshop thực hành",
        "price_business_title": "Tiếng Anh Phỏng Vấn",
        "price_business_detail": "2 buổi nhóm × 60 phút",
        "price_business_item_1": "Chuẩn bị “Tell me about yourself”",
        "price_business_item_2": "Trả lời điểm mạnh bằng ví dụ thật",
        "price_business_item_3": "Phỏng vấn thử và nhận phản hồi trực tiếp",
        "price_private_badge": "Giá sáng lập",
        "price_private_title": "Học 1 Kèm 1",
        "price_lesson": " / buổi",
        "price_private_detail": "50 phút học riêng với Teacher George",
        "price_private_item_1": "Gói 4 buổi: 1.090.000 ₫",
        "price_private_item_2": "Nội dung và lịch học theo mục tiêu cá nhân",
        "price_private_item_3": "Phản hồi chuyên sâu sau mỗi buổi",
        "pricing_note": "Giá sáng lập áp dụng trong thời gian ra mắt. Lịch học, học phí và điều kiện thanh toán sẽ được xác nhận bằng văn bản trước khi học viên thanh toán.",
        "referral_title": "Giới Thiệu Bạn Bè – Nhận Ưu Đãi Học Phí",
        "referral_intro": "Giới thiệu một người bạn đăng ký và thanh toán khóa học.",
        "referral_item_1": "✓ Bạn nhận 100.000 ₫ tín dụng học phí",
        "referral_item_2": "✓ Người bạn được giảm 50.000 ₫",
        "referral_item_3": "✓ Không giới hạn số người giới thiệu",
        "referral_terms": "Ưu đãi được áp dụng sau khi học viên mới thanh toán. Mỗi học viên mới chỉ áp dụng cho một người giới thiệu. Tín dụng được dùng cho khóa học tiếp theo và không đổi thành tiền mặt.",
        "referral_button": "Giới Thiệu Bạn Bè",
        "trial_item_1": "Đánh giá trình độ ngắn",
        "trial_item_2": "Luyện hội thoại thực tế",
        "trial_item_3": "Phản hồi và kế hoạch học đề xuất",
        "schedule_label": "Lịch học linh hoạt",
        "schedule_title": "Thời Gian Học Tại Việt Nam",
        "schedule_intro": "Tất cả khung giờ bên dưới đều là giờ Việt Nam (GMT+7).",
        "schedule_morning_title": "Buổi sáng",
        "schedule_morning_time": "Khoảng 5:30–10:30 sáng",
        "schedule_morning_body": "Khung giờ học buổi sáng tại Việt Nam. Giờ bắt đầu cụ thể được xác nhận khi đăng ký.",
        "schedule_evening_title": "Buổi tối",
        "schedule_evening_time": "Khoảng 17:30–21:30",
        "schedule_evening_body": "Khung giờ học buổi tối tại Việt Nam. Giờ bắt đầu cụ thể được xác nhận khi đăng ký.",
        "schedule_note": "Lịch có thể thay đổi một giờ theo mùa tại Canada. An và George luôn xác nhận giờ học chính xác theo giờ Việt Nam trước mỗi khóa học.",
        "languages_spoken": "Ngôn ngữ:",
        "faq_6_q": "Thông tin đăng ký của tôi được sử dụng như thế nào?",
        "faq_6_a": "Thông tin của bạn chỉ được xử lý để chuyển đăng ký đến An và George và để liên hệ về buổi học thử, lịch học và chương trình. Talk English không bán thông tin cá nhân.",
        "faq_7_q": "Nếu tôi cần đổi lịch thì sao?",
        "faq_7_a": "Hãy liên hệ với An hoặc George càng sớm càng tốt. Lịch thay thế tùy thuộc vào thời gian còn trống và sẽ được xác nhận bằng văn bản.",
        "faq_8_q": "Thanh toán và hoàn tiền được thực hiện như thế nào?",
        "faq_8_a": "Buổi học thử miễn phí. Học phí, phương thức thanh toán, điều kiện đổi lịch và hoàn tiền của khóa học trả phí sẽ được xác nhận bằng văn bản trước khi bạn thanh toán.",
        "stories_label": "Câu chuyện học viên",
        "stories_title": "Hành Trình Của Sự Tự Tin",
        "stories_intro": "Mỗi học viên bắt đầu với một mục tiêu khác nhau. Đây là những trải nghiệm thật từ những người đã quyết định bắt đầu nói tiếng Anh.",
        "stories_lead": "Bạn không cần nói hoàn hảo để bắt đầu. Bạn chỉ cần bắt đầu, tiếp tục luyện tập và cho bản thân cơ hội tiến bộ.",
        "student_location": "Thành phố Hồ Chí Minh, Việt Nam",
        "read_story": "Đọc câu chuyện",
        "an_role": "Planner · Triumph International Vietnam",
        "an_quote": "“Tôi từng sợ phát âm sai. Bây giờ tôi có thể hiểu và sử dụng nhiều câu giao tiếp thông dụng hơn.”",
        "an_story": "An học tiếng Anh vì công việc, cuộc sống và để giao tiếp tốt hơn với người bạn đời nói tiếng Anh. Cô thích các bài học tập trung vào giao tiếp thực tế, cách giải thích dễ hiểu và sự hỗ trợ sửa phát âm.",
        "chung_role": "EFF Section Head – Production · Triumph International Vietnam",
        "chung_quote": "“Tôi nhận ra rằng mình vẫn có thể tiến bộ nếu kiên trì và thực hành thường xuyên.”",
        "chung_story": "Chung từng nghĩ tiếng Anh quá khó và thường tránh sử dụng. Qua những tình huống thực tế và cơ hội nói trong mỗi buổi học, cô đã thay đổi cách nhìn về khả năng học ngoại ngữ của mình.",
        "mai_role": "Leader Planner · Triumph International Vietnam",
        "mai_quote": "“Tôi đã tiến bộ nhiều nhất ở sự tự tin và có thể phản ứng nhanh hơn trong một số tình huống.”",
        "mai_story": "Mai muốn dùng tiếng Anh để kết nối với nhiều người hơn. Sự kiên nhẫn, khuyến khích và không khí thoải mái trong lớp giúp cô muốn tiếp tục học và mạnh dạn nói hơn.",
        "diep_role": "Planner · Triumph International Vietnam",
        "diep_quote": "“Tôi vẫn còn mắc lỗi, nhưng bây giờ tôi không còn quá sợ khi nói tiếng Anh.”",
        "diep_story": "Điệp muốn mở rộng cơ hội trong công việc hiện tại và tương lai. Cô nhận ra rằng mắc lỗi là một phần bình thường của quá trình học và lớp học không áp lực giúp cô nói dễ dàng hơn.",
        "hue_role": "Efficiency Staff Member · Triumph International Vietnam",
        "hue_quote": "“Điều quan trọng là phải bắt đầu nói và tiếp tục luyện tập.”",
        "hue_story": "Huệ từng hiểu một số từ và câu đơn giản nhưng khó nói thành câu hoàn chỉnh. Cô đánh giá cao việc được nói, đặt câu hỏi, thực hành và nhận cách hướng dẫn phù hợp với khó khăn của từng học viên.",
        "stories_cta_title": "Câu chuyện của bạn sẽ là gì?",
        "stories_cta_body": "Hãy bắt đầu hành trình tiếng Anh của bạn bằng một buổi học thử miễn phí.",
        "stories_cta_button": "Bắt Đầu Cùng Chúng Tôi",
        "catalogue_beginner_type": "Giao tiếp thực tế",
        "catalogue_beginner_title": "Tiếng Anh cho người mới bắt đầu",
        "catalogue_beginner_description": "Bắt đầu với giới thiệu bản thân và trao đổi đơn giản.",
        "catalogue_daily_type": "Giao tiếp thực tế",
        "catalogue_daily_title": "Tiếng Anh giao tiếp hằng ngày",
        "catalogue_daily_description": "Luyện trò chuyện trong tình huống quen thuộc hằng ngày.",
        "catalogue_business_type": "Giao tiếp thực tế",
        "catalogue_business_title": "Tiếng Anh công việc cơ bản",
        "catalogue_business_description": "Luyện giao tiếp thực tế trong công việc.",
        "catalogue_interview_type": "Giao tiếp thực tế",
        "catalogue_interview_title": "Tiếng Anh tìm việc và phỏng vấn",
        "catalogue_interview_description": "Luyện nói về kinh nghiệm và trả lời phỏng vấn.",
        "catalogue_interview_tracks": "Hai lộ trình: Beginner và Advanced; mỗi lộ trình có 16 buổi. George đề xuất sau phần thực hành.",
        "catalogue_cruise_type": "Giao tiếp thực tế",
        "catalogue_cruise_title": "Tiếng Anh trên tàu du lịch",
        "catalogue_cruise_description": "Khám phá giao tiếp với khách và đồng nghiệp trên tàu du lịch.",
        "catalogue_hotel_type": "Giao tiếp thực tế",
        "catalogue_hotel_title": "Tiếng Anh khách sạn và khu nghỉ dưỡng",
        "catalogue_hotel_description": "Khám phá giao tiếp trong khách sạn và khu nghỉ dưỡng.",
        "catalogue_office-it_type": "Giao tiếp thực tế",
        "catalogue_office-it_title": "Tiếng Anh văn phòng quốc tế và CNTT",
        "catalogue_office-it_description": "Khám phá giao tiếp thường ngày trong văn phòng và CNTT.",
        "catalogue_manufacturing-construction_type": "Giao tiếp thực tế",
        "catalogue_manufacturing-construction_title": "Tiếng Anh sản xuất và xây dựng",
        "catalogue_manufacturing-construction_description": "Khám phá giao tiếp trong sản xuất và xây dựng.",
        "catalogue_maritime_type": "Giao tiếp thực tế",
        "catalogue_maritime_title": "Tiếng Anh hàng hải và thuyền viên",
        "catalogue_maritime_description": "Khám phá giao tiếp trong môi trường hàng hải.",
        "catalogue_massage-spa_type": "Giao tiếp thực tế",
        "catalogue_massage-spa_title": "Tiếng Anh massage và spa",
        "catalogue_massage-spa_description": "Khám phá giao tiếp với khách trong massage và spa.",
        "catalogue_nail_type": "Giao tiếp thực tế",
        "catalogue_nail_title": "Tiếng Anh tiệm nail",
        "catalogue_nail_description": "Khám phá giao tiếp với khách trong tiệm nail.",
        "catalogue_restaurant-service_type": "Giao tiếp thực tế",
        "catalogue_restaurant-service_title": "Tiếng Anh nhà hàng và dịch vụ khách hàng",
        "catalogue_restaurant-service_description": "Khám phá hội thoại nhà hàng và dịch vụ khách hàng.",
        "catalogue_warehousing-logistics_type": "Giao tiếp thực tế",
        "catalogue_warehousing-logistics_title": "Tiếng Anh kho bãi và logistics",
        "catalogue_warehousing-logistics_description": "Khám phá giao tiếp trong kho bãi và logistics.",
        "catalogue_love-across-borders_type": "Giao tiếp thực tế",
        "catalogue_love-across-borders_title": "Tình yêu xuyên biên giới",
        "catalogue_love-across-borders_description": "Luyện giao tiếp trong mối quan hệ tình cảm giữa người trưởng thành khác văn hóa.",
        "catalogue_love-across-borders_age": "Dành cho người lớn từ 18 tuổi.",
        "separate_programmes_title": "Chương trình riêng",
        "catalogue_corporate-a1_title": "Tiếng Anh doanh nghiệp A1",
        "catalogue_corporate-a1_structure": "40 buổi × 55 phút",
        "catalogue_corporate-a1_details": "Học theo giáo trình Business Partner A1. Chương trình gồm 40 buổi × 55 phút, phù hợp với người học ở trình độ A1.",
        "programme_link": "Hỏi về chương trình →",
        "catalogue_corporate-a2_title": "Tiếng Anh doanh nghiệp A2",
        "catalogue_corporate-a2_structure": "40 buổi × 55 phút",
        "catalogue_corporate-a2_details": "Học theo giáo trình Business Partner A2. Chương trình gồm 40 buổi × 55 phút, phù hợp với người học ở trình độ A2.",
        "catalogue_kids_title": "Tiếng Anh trẻ em",
        "catalogue_kids_structure": "8 buổi × 50 phút",
        "catalogue_kids_details": "Nhóm tuổi 4–6, 7–9 và 10–12. Trao đổi với phụ huynh để chọn hoạt động phù hợp.",
        "form_course_interest": "Khóa học quan tâm (không bắt buộc)",
        "course_undecided": "Chưa quyết định / Trao đổi với George",
        "option_beginner": "Tiếng Anh cho người mới bắt đầu",
        "option_daily": "Tiếng Anh giao tiếp hằng ngày",
        "option_business": "Tiếng Anh công việc cơ bản",
        "option_interview": "Tiếng Anh tìm việc và phỏng vấn",
        "option_cruise": "Tiếng Anh trên tàu du lịch",
        "option_hotel": "Tiếng Anh khách sạn và khu nghỉ dưỡng",
        "option_office-it": "Tiếng Anh văn phòng quốc tế và CNTT",
        "option_manufacturing-construction": "Tiếng Anh sản xuất và xây dựng",
        "option_maritime": "Tiếng Anh hàng hải và thuyền viên",
        "option_massage-spa": "Tiếng Anh massage và spa",
        "option_nail": "Tiếng Anh tiệm nail",
        "option_restaurant-service": "Tiếng Anh nhà hàng và dịch vụ khách hàng",
        "option_warehousing-logistics": "Tiếng Anh kho bãi và logistics",
        "option_love-across-borders": "Tình yêu xuyên biên giới",
        "option_corporate-a1": "Tiếng Anh doanh nghiệp A1",
        "option_corporate-a2": "Tiếng Anh doanh nghiệp A2",
        "option_kids": "Tiếng Anh trẻ em",
        "form_interview_track": "Lộ trình phỏng vấn (không bắt buộc)",
        "track_unsure": "George sẽ đề xuất",
        "track_beginner": "Beginner – cần hỗ trợ nhiều hơn",
        "track_advanced": "Advanced – luyện tập độc lập hơn"
    },
    "en": {
        "promo_label": "Free initial consultation and assessment",
        "promo_title": "Start speaking English with more confidence",
        "promo_intro": "Not sure where to begin? Complete the short self-assessment, then speak with Teacher George to find a course that fits your goals and support needs.",
        "promo_practical": "Basic, practical English for everyday life and work. The self-assessment suggests a starting point; George will confirm it in your trial through Microsoft Teams.",
        "promo_find": "Find my starting course",
        "promo_register": "Request a free consultation",
        "promo_free": "Free. No obligation to buy a course.",
        "promo_step_1": "Choose your goal and complete the self-assessment.",
        "promo_step_2": "Send your request and preferred Vietnam time.",
        "promo_step_3": "Receive an agreed time to speak directly with George.",
        "promo_an": "An — Student Success Advisor in Vietnam — provides Vietnamese-language registration guidance and class information.",
        "promo_terms": "Fees, schedules and enrolment terms are confirmed before payment. A consultation request does not create an account or reserve a course place.",
        "form_review": "Review your details and recommendation before sending",
        "form_delivery_note": "With an email address, you may receive a receipt after direct submission. Without email, An or George can contact you by phone/Zalo. The email button opens a draft; press Send in your email app to finish.",
        "portal_label": "Private learning portal",
        "portal_title": "Nói Là Được Login",
        "portal_intro": "Choose your entrance for learning materials, optional practice and student management.",
        "portal_teacher_title": "Teacher George",
        "portal_teacher_copy": "Manage students, learning materials and staff accounts.",
        "portal_teacher_login": "Teacher login",
        "portal_advisor_title": "An · Student Success Advisor in Vietnam",
        "portal_advisor_copy": "Support registration, schedules and passwords for her assigned Vietnamese students.",
        "portal_advisor_login": "Student Success Advisor in Vietnam login",
        "portal_student_title": "Students",
        "portal_student_copy": "Access your materials, optional practice and private feedback.",
        "portal_student_login": "Students login",
        "page_title": "Talk English (Nói Là Được) | Online English for Vietnamese Adults",
        "page_description": "Practical online English courses via Microsoft Teams with Teacher George for Vietnamese adults. Explore work, career and everyday communication programmes. Book a free trial lesson.",
        "menu_open": "Open menu",
        "menu_close": "Close menu",
        "language_label": "Choose language",
        "brand_name": "Talk English",
        "brand_tagline": "Nói Là Được",
        "nav_home": "Home",
        "nav_about": "About George",
        "nav_story": "Our Story",
        "nav_faq": "FAQ",
        "nav_courses": "Courses",
        "nav_online": "Online Learning",
        "nav_portal": "Student Area",
        "nav_contact": "Contact",
        "nav_trial": "Book a Trial Lesson",
        "hero_eyebrow": "Canadian teaching approach · Designed for Vietnamese adults",
        "hero_title": "Build Your Confidence.<br><span>Expand Your Opportunities.</span>",
        "hero_intro": "Practical English for Vietnamese adults who want to communicate confidently at work and in everyday life.",
        "trial_button": "Book a FREE Trial Lesson",
        "about_button": "Learn About George",
        "hero_point_1": "✓ Practical conversations",
        "hero_point_2": "✓ Patient guidance",
        "hero_point_3": "✓ Small group classes",
        "trust_1": "Live online lessons",
        "trust_2": "Speaking practice for real situations",
        "trust_3": "Confidence built step by step",
        "intro_label": "Everyone starts somewhere",
        "intro_title": "You Do Not Need to Be Perfect to Begin",
        "intro_lead": "You do not need perfect grammar or perfect pronunciation. You only need the willingness to begin.",
        "intro_body": "At Talk English, we believe confidence grows one conversation at a time — in a friendly, respectful, pressure-free environment.",
        "george_name": "Teacher George",
        "george_role": "English Communication Teacher",
        "about_label": "Meet the founder",
        "about_title": "Hello, I’m George",
        "about_lead": "I created Talk English because I believe learning English is about much more than grammar and vocabulary. It is about building confidence, connecting with people, and opening new opportunities.",
        "about_body": "I have met many talented adults who understood English but were afraid to speak. That is why I created a place where learners can ask questions, make mistakes, practise real situations, and improve one conversation at a time.",
        "george_experience": "In 2005–2006, I completed 93 volunteer hours in the Adult Education Program of the Toronto Catholic District School Board in Canada.",
        "about_quote": "“You do not have to be perfect. You only have to be willing to begin — and I will support you along the way.”",
        "feature_1_title": "Practical",
        "feature_1_body": "Conversations you can use immediately",
        "feature_2_title": "Encouraging",
        "feature_2_body": "A safe place to make mistakes",
        "feature_3_title": "Personalized",
        "feature_3_body": "Lessons connected to student goals",
        "value_4_title": "Patience",
        "value_4_body": "Everyone learns at a different pace, and we support each step.",
        "value_5_title": "Results",
        "value_5_body": "We focus on communication skills and progress learners can feel.",
        "value_6_title": "Never Give Up",
        "value_6_body": "We do not give up on our students, and we encourage them not to give up on themselves.",
        "practice_policy": "Practice outside class is optional. You do not have to complete homework, record yourself or submit work. We practise the essentials together in class, with support for your current English and goals.",
        "why_label": "Learning designed for adults",
        "why_title": "Why Choose Talk English?",
        "why_intro": "A friendly, practical learning environment focused on communication.",
        "why_1_title": "Learn Online with Teams",
        "why_1_body": "Join live lessons with George using a computer, tablet, or phone from almost anywhere.",
        "why_2_title": "Practise Real Speaking",
        "why_2_body": "Practise common communication situations for work, travel, and daily life.",
        "why_3_title": "Receive Direct Feedback",
        "why_3_body": "George helps you improve pronunciation, word choice, and natural answers.",
        "why_4_title": "Vietnamese Support",
        "why_4_body": "An helps students in Vietnam with registration, schedules, and course information.",
        "courses_label": "Choose your programme",
        "courses_title": "Learning Programmes",
        "courses_intro": "Explore 14 practical English course categories for adults. The standard course format is 16 lessons of 50 minutes in four packages; some specialist programmes have a tailored structure.",
        "courses_directory_link": "Browse all course outlines (Vietnamese) →",
        "course_1_title": "Beginner English",
        "course_1_subtitle": "English for new learners",
        "course_1_item_1": "Greetings and introductions",
        "course_1_item_2": "Numbers, time, and personal information",
        "course_1_item_3": "Simple questions and answers",
        "course_2_title": "Daily Conversation",
        "course_2_subtitle": "English for everyday communication",
        "course_2_item_1": "Real-life conversations",
        "course_2_item_2": "Listening and speaking responses",
        "course_2_item_3": "Clearer pronunciation",
        "course_3_title": "Business English",
        "course_3_subtitle": "English for the workplace",
        "course_3_item_1": "Meetings and workplace communication",
        "course_3_item_2": "Emails and business vocabulary",
        "course_3_item_3": "Factory, office, and service situations",
        "course_4_title": "Interview English",
        "course_4_subtitle": "English for job interviews",
        "course_4_item_1": "Presenting your experience",
        "course_4_item_2": "Answering interview questions",
        "course_4_item_3": "Practising mock interviews",
        "course_link": "Ask about this course →",
        "popular": "Popular",
        "online_label": "Simple and convenient",
        "online_title": "Learn Online Through Microsoft Teams",
        "online_lead": "Join live lessons from home or work. There is no travel and no complicated software.",
        "step_1_title": "Discuss your goals",
        "step_1_body": "Tell us about your current level and needs.",
        "step_2_title": "Receive your schedule and Teams link",
        "step_2_body": "An helps with information and arrangements in Vietnam.",
        "step_3_title": "Begin speaking",
        "step_3_body": "Learn live with George in a friendly environment.",
        "online_button": "Learn About the Trial Lesson",
        "philosophy_label": "The Talk English method",
        "philosophy_title": "Speak First.<br>Improve with Practice.",
        "philosophy_body": "Confidence before perfection.",
        "contact_label": "Contact us",
        "contact_title": "Start Your English Journey",
        "contact_intro": "Scan An’s Zalo code for support in Vietnamese or connect directly with Teacher George.",
        "admin_role": "Student Success Advisor in Vietnam",
        "admin_title": "An Nguyen Tu Bui – Student Success Advisor in Vietnam",
        "admin_body": "An provides Vietnamese-language help with programs, registration, class schedules, and student questions.",
        "admin_service_1": "Course information",
        "admin_service_2": "Registration",
        "admin_service_3": "Class schedule",
        "admin_service_4": "Vietnamese support",
        "an_zalo_title": "Scan to contact An about course registration",
        "an_zalo_instruction": "Open Zalo and scan the QR code for help with programs, registration, and class schedules in Vietnamese.",
        "an_zalo_direct": "Message An on Zalo",
        "an_zalo_help": "An can help with course information, registration, and class schedules.",
        "george_contact_title": "Scan to contact Teacher George",
        "george_contact_instruction": "For questions about the teaching method, Business English, and corporate training.",
        "george_zalo_direct": "Message Teacher George on Zalo",
        "teacher_role": "Founder & Lead English Communication Coach",
        "teacher_title": "Teacher George",
        "teacher_body": "Contact George about the teaching method, Business English, or corporate training.",
        "email_button": "Email George",
        "an_email_button": "Email An",
        "view_profile": "View profile",
        "george_modal_intro": "I help Vietnamese adults build confidence and use practical English at work and in everyday life.",
        "george_modal_heading": "How I can help you",
        "george_modal_item_1": "Clear speaking and pronunciation practice",
        "george_modal_item_2": "Business English and workplace communication",
        "george_modal_item_3": "Practical, patient and pressure-free lessons",
        "george_modal_welcome": "I look forward to meeting you and helping you achieve your English goals.",
        "an_modal_intro": "An is your first point of contact and supports students in Vietnamese before classes begin.",
        "an_modal_heading": "An can help you with",
        "an_modal_item_1": "Choosing the right learning program",
        "an_modal_item_2": "Registration and class scheduling",
        "an_modal_item_3": "Answering questions in Vietnamese",
        "an_modal_welcome": "I am happy to answer your questions and help you begin your English journey.",
        "email_address_label": "Email:",
        "final_label": "Begin today",
        "final_title": "You Do Not Need to Be Perfect.<br>You Only Need to Begin.",
        "footer_brand": "Nói Là Được – Talk English",
        "footer_tagline": "Practical spoken English for Vietnamese adults",
        "story_label": "Why I teach",
        "story_title": "English Can Change the Opportunities in Your Life",
        "story_lead": "When I moved to Canada and rebuilt my life, I learned how important communication is for work, relationships, and feeling that you belong.",
        "story_body_1": "Those experiences taught me that adult learners do not need more pressure. They need practical guidance, patience, and a teacher who believes they can improve.",
        "story_body_2": "Whether your goal is to communicate at work, prepare for an interview, travel, or simply speak with greater confidence, I will be happy to support you on that journey.",
        "story_highlight": "We believe every conversation is an opportunity to grow, and every student deserves a teacher who believes in them.",
        "value_1_title": "Heart",
        "value_1_body": "We genuinely care about every student’s learning journey.",
        "value_2_title": "Respect",
        "value_2_body": "Every learner is encouraged, heard, and treated with dignity.",
        "value_3_title": "Quality",
        "value_3_body": "Every lesson is carefully prepared, practical, and purposeful.",
        "team_label": "The people supporting you",
        "team_title": "Meet George and An",
        "team_intro": "A small, friendly team ready to support every learner.",
        "team_george_role": "Founder & English Communication Teacher",
        "team_george_body": "George teaches live from Canada with a focus on practical communication, understandable pronunciation, and confidence.",
        "team_an_role": "Student Success Advisor in Vietnam",
        "team_an_body": "An provides Vietnamese-language help with programs, registration, schedules, and questions before students begin.",
        "progress_label": "Real progress",
        "progress_title": "Every Step Forward Matters",
        "progress_intro": "We will share student stories only with their permission. The purpose is to recognize genuine progress, not create perfect advertising claims.",
        "progress_1_title": "Introducing yourself confidently",
        "progress_1_body": "Moving from short sentences to a clear introduction for work and daily life.",
        "progress_2_title": "Describing your work in English",
        "progress_2_body": "Learners practise explaining their duties, processes, and responsibilities.",
        "progress_3_title": "Becoming less afraid of mistakes",
        "progress_3_body": "Progress begins when learners speak, receive feedback, and try again.",
        "faq_label": "Frequently asked questions",
        "faq_title": "Have Questions?",
        "faq_intro": "Clear answers before you book a trial lesson.",
        "faq_1_q": "I am a beginner. Can I join?",
        "faq_1_a": "Yes. Beginner English is designed for new learners and adults who have studied before but still lack speaking confidence.",
        "faq_2_q": "How are lessons delivered?",
        "faq_2_a": "Lessons are taught live through Microsoft Teams. You may join from a computer, tablet, or phone.",
        "faq_3_q": "Is Vietnamese support available?",
        "faq_3_a": "Yes. An provides Vietnamese-language help with registration, schedules, and program information.",
        "faq_4_q": "Is this an IELTS preparation course?",
        "faq_4_a": "No. Talk English focuses on practical communication, workplace English, and speaking confidence.",
        "faq_5_q": "What do I need for an online lesson?",
        "faq_5_a": "You need an internet-connected device, headphones or speakers, a microphone, and a reasonably quiet place.",
        "form_label": "Book a free trial lesson",
        "form_title": "Tell Us About Your English Goal",
        "form_intro": "Complete the form, then submit it directly or send it with your email app. You can also contact An through Zalo.",
        "form_name": "Full name",
        "form_contact": "Email or Zalo number",
        "form_zalo": "Phone / Zalo number",
        "form_email_optional": "Email (optional)",
        "form_referred_by": "Referred by (optional)",
        "form_level": "Current English level",
        "level_beginner": "Beginner",
        "level_elementary": "Elementary",
        "level_intermediate": "Intermediate",
        "level_unsure": "Not sure",
        "form_time": "Preferred class time · Vietnam time (UTC+7)",
        "time_morning": "Morning",
        "time_afternoon": "Afternoon",
        "time_evening": "Evening",
        "time_weekend": "Weekend",
        "time_flexible": "Flexible",
        "form_trust_1": "✓ No Gmail account needed",
        "form_trust_2": "✓ Email is optional",
        "form_trust_3": "✓ Vietnamese support from An",
        "form_consent": "I agree that Talk English may contact me about the trial lesson and learning programs.",
        "form_zalo_option": "Scan An’s Zalo",
        "form_goal": "Your English goal",
        "form_choose": "Please choose",
        "goal_confidence": "Speak English more confidently",
        "goal_work": "English for work",
        "goal_interview": "Prepare for an interview",
        "goal_travel": "Travel and daily life",
        "goal_other": "Another goal",
        "form_message": "Message",
        "form_message_placeholder": "Tell us your current level and preferred learning time.",
        "form_submit": "Submit Registration",
        "form_email_an": "Email Registration to An",
        "form_email_both": "Send with Email App",
        "form_copy": "Copy Message",
        "form_opened": "Your email app opens a draft. Review it and press Send to finish.",
        "form_copied": "The registration message was copied. You can paste it into email or Zalo.",
        "form_copy_failed": "Automatic copying was unavailable. Please select and copy the message manually.",
        "form_note": "Direct submissions go to hello@noiladuoc.com. You can also use your email app or contact An through Zalo.",
        "form_sending": "Sending registration...",
        "form_success": "Thank you! Your trial request has been submitted for processing. An or George will contact you to agree a time. This is not a confirmed class time or paid-course enrolment.",
        "form_activation": "The registration was submitted. George must confirm the one-time FormSubmit activation email before new forms can be delivered.",
        "form_error": "We could not send the form right now. Please scan An’s Zalo code or email George.",
        "footer_location": "Toronto, Canada · Live online through Microsoft Teams",
        "footer_support": "Teacher George · An – Student Success Advisor in Vietnam",
        "copyright": "© 2026 Nói Là Được – Talk English. All rights reserved.",
        "meet_students_button": "Meet Our Students",
        "price_group_button": "Start Speaking",
        "price_business_button": "Advance Your Career",
        "price_private_button": "Book Private Lessons",
        "pricing_includes_title": "Every program includes",
        "pricing_include_1": "✓ Learning materials",
        "pricing_include_2": "✓ Speaking practice in every lesson",
        "pricing_include_3": "✓ Optional extra practice",
        "pricing_include_4": "✓ Personal feedback",
        "pricing_include_5": "✓ A friendly learning environment",
        "academy_signature": "“One day, we hope your story will inspire someone else to begin.”",
        "nav_students": "Student Stories",
        "pricing_label": "Launch pricing",
        "pricing_title": "Choose the Learning Journey That Fits You",
        "pricing_intro": "Begin with a free trial lesson. Founding prices make it easier for Vietnamese learners to start.",
        "price_trial_badge": "Start here",
        "price_trial_title": "Trial Lesson",
        "price_trial_amount": "Free",
        "price_trial_body": "A 60-minute session to understand your level, goals, and the best learning approach for you.",
        "price_trial_button": "Book a Trial Lesson",
        "price_group_badge": "Founding student offer",
        "price_group_title": "Small Group Conversation",
        "price_month": " / month",
        "price_group_period": " / 4 weeks",
        "price_interview_period": " / 2 sessions",
        "price_group_detail": "8 × 50-minute lessons",
        "price_group_item_1": "2 live online lessons each week",
        "price_group_item_2": "Or pay 149,000 VND each week",
        "price_group_item_3": "Speaking, pronunciation and a progress note",
        "price_business_badge": "Practical workshop",
        "price_business_title": "Job Interview English",
        "price_business_detail": "2 × 60-minute group sessions",
        "price_business_item_1": "Prepare “Tell me about yourself”",
        "price_business_item_2": "Explain a strength with real evidence",
        "price_business_item_3": "Complete a mock interview with live feedback",
        "price_private_badge": "Founding price",
        "price_private_title": "Private 1-to-1",
        "price_lesson": " / lesson",
        "price_private_detail": "50 minutes privately with Teacher George",
        "price_private_item_1": "4-lesson package: 1,090,000 VND",
        "price_private_item_2": "Content and schedule based on your goals",
        "price_private_item_3": "Detailed feedback after each lesson",
        "pricing_note": "Founding prices apply during the launch period. The schedule, fee and payment terms are confirmed in writing before payment.",
        "referral_title": "Refer a Friend – Earn Tuition Credit",
        "referral_intro": "Refer a friend who enrols and pays for a course.",
        "referral_item_1": "✓ You receive 100,000 VND in tuition credit",
        "referral_item_2": "✓ Your friend receives a 50,000 VND discount",
        "referral_item_3": "✓ Refer as many friends as you like",
        "referral_terms": "The reward is issued after the new student pays. Each new student may name only one referrer. Credit applies to a future course and cannot be exchanged for cash.",
        "referral_button": "Refer a Friend",
        "trial_item_1": "A short level assessment",
        "trial_item_2": "Practical conversation practice",
        "trial_item_3": "Feedback and a recommended learning plan",
        "schedule_label": "Flexible scheduling",
        "schedule_title": "Class Times in Vietnam",
        "schedule_intro": "All times below are shown in Vietnam time (GMT+7).",
        "schedule_morning_title": "Morning",
        "schedule_morning_time": "Approximately 5:30–10:30 AM (Vietnam time)",
        "schedule_morning_body": "Vietnam morning availability. Your exact starting time is confirmed during registration.",
        "schedule_evening_title": "Evening",
        "schedule_evening_time": "Approximately 5:30–9:30 PM (Vietnam time)",
        "schedule_evening_body": "Vietnam evening availability. Your exact starting time is confirmed during registration.",
        "schedule_note": "Availability may shift by one hour with Canada’s seasonal clock changes. An and George will always confirm the exact schedule in Vietnam time before each course.",
        "languages_spoken": "Languages spoken:",
        "faq_6_q": "How will my registration information be used?",
        "faq_6_a": "Your information is processed only to deliver the registration to An and George and to contact you about the trial lesson, scheduling, and programs. Talk English does not sell personal information.",
        "faq_7_q": "What if I need to reschedule?",
        "faq_7_a": "Contact An or George as early as possible. Replacement times depend on availability and will be confirmed in writing.",
        "faq_8_q": "How do payment and refunds work?",
        "faq_8_a": "The trial lesson is free. Tuition, payment methods, rescheduling, and refund conditions for paid courses will be confirmed in writing before you pay.",
        "stories_label": "Student stories",
        "stories_title": "Journeys of Confidence",
        "stories_intro": "Every learner begins with a different goal. These are genuine experiences from people who decided to start speaking English.",
        "stories_lead": "You do not need perfect English to begin. You only need to start, keep practising, and give yourself the opportunity to improve.",
        "student_location": "Ho Chi Minh City, Vietnam",
        "read_story": "Read the story",
        "an_role": "Planner · Triumph International Vietnam",
        "an_quote": "“I used to be afraid of pronouncing words incorrectly. Now I can understand and use many more common expressions.”",
        "an_story": "An chose to learn English for work, everyday life, and to communicate better with her English-speaking partner. She values the practical focus, clear explanations, and patient pronunciation support.",
        "chung_role": "EFF Section Head – Production · Triumph International Vietnam",
        "chung_quote": "“I discovered that I can improve when I practise regularly and remain persistent.”",
        "chung_story": "Chung once believed English was too difficult and often avoided using it. Through realistic situations and speaking practice in every lesson, she changed the way she viewed her ability to learn a language.",
        "mai_role": "Leader Planner · Triumph International Vietnam",
        "mai_quote": "“My greatest improvement is confidence, and I can respond more quickly in some situations.”",
        "mai_story": "Mai wanted English to help her connect with more people. The patient encouragement and relaxed classroom atmosphere make her feel comfortable speaking and motivated to continue learning.",
        "diep_role": "Planner · Triumph International Vietnam",
        "diep_quote": "“I still make mistakes, but I am no longer so afraid to speak English.”",
        "diep_story": "Điệp wanted to create more opportunities in her current job and future career. She learned that mistakes are a normal part of learning, and the pressure-free classes make speaking easier.",
        "hue_role": "Efficiency Staff Member · Triumph International Vietnam",
        "hue_quote": "“The important thing is to start speaking and continue practising.”",
        "hue_story": "Huệ could understand some simple words and sentences but found it difficult to form complete responses. She appreciates being able to speak, ask questions, practise, and receive teaching adapted to each learner’s difficulties.",
        "stories_cta_title": "What will your story be?",
        "stories_cta_body": "Begin your English journey with a free trial lesson.",
        "stories_cta_button": "Begin With Us",
        "catalogue_beginner_type": "Practical communication",
        "catalogue_beginner_title": "Beginner English",
        "catalogue_beginner_description": "Start with introductions and simple everyday exchanges.",
        "catalogue_daily_type": "Practical communication",
        "catalogue_daily_title": "Daily Conversation",
        "catalogue_daily_description": "Practise conversations about familiar daily situations.",
        "catalogue_business_type": "Practical communication",
        "catalogue_business_title": "Business English Essentials",
        "catalogue_business_description": "Practise practical communication at work.",
        "catalogue_interview_type": "Practical communication",
        "catalogue_interview_title": "Job Search & Interview English",
        "catalogue_interview_description": "Practise describing experience and answering interview questions.",
        "catalogue_interview_tracks": "Two tracks: Beginner and Advanced, with 16 lessons each. George recommends a track after a practical sample.",
        "catalogue_cruise_type": "Practical communication",
        "catalogue_cruise_title": "Cruise Ship English",
        "catalogue_cruise_description": "Explore guest and staff communication on cruise ships.",
        "catalogue_hotel_type": "Practical communication",
        "catalogue_hotel_title": "Hotel & Resort English",
        "catalogue_hotel_description": "Explore communication in hotel and resort settings.",
        "catalogue_office-it_type": "Practical communication",
        "catalogue_office-it_title": "International Office & IT English",
        "catalogue_office-it_description": "Explore everyday communication in office and IT settings.",
        "catalogue_manufacturing-construction_type": "Practical communication",
        "catalogue_manufacturing-construction_title": "Manufacturing & Construction English",
        "catalogue_manufacturing-construction_description": "Explore communication in production and construction settings.",
        "catalogue_maritime_type": "Practical communication",
        "catalogue_maritime_title": "Maritime & Seafarer English",
        "catalogue_maritime_description": "Explore communication in maritime work settings.",
        "catalogue_massage-spa_type": "Practical communication",
        "catalogue_massage-spa_title": "Massage & Spa English",
        "catalogue_massage-spa_description": "Explore client communication in massage and spa settings.",
        "catalogue_nail_type": "Practical communication",
        "catalogue_nail_title": "Nail Salon English",
        "catalogue_nail_description": "Explore client communication in nail salons.",
        "catalogue_restaurant-service_type": "Practical communication",
        "catalogue_restaurant-service_title": "Restaurant & Customer Service English",
        "catalogue_restaurant-service_description": "Explore restaurant and customer service conversations.",
        "catalogue_warehousing-logistics_type": "Practical communication",
        "catalogue_warehousing-logistics_title": "Warehousing & Logistics English",
        "catalogue_warehousing-logistics_description": "Explore communication in warehousing and logistics settings.",
        "catalogue_love-across-borders_type": "Practical communication",
        "catalogue_love-across-borders_title": "Love Across Borders",
        "catalogue_love-across-borders_description": "Practise communication in adult cross-cultural relationships.",
        "catalogue_love-across-borders_age": "For adults aged 18 and over.",
        "separate_programmes_title": "Separate programmes",
        "catalogue_corporate-a1_title": "Corporate A1",
        "catalogue_corporate-a1_structure": "40 lessons × 55 minutes",
        "catalogue_corporate-a1_details": "Uses the Business Partner A1 coursebook. 40 lessons × 55 minutes for learners at A1 level.",
        "programme_link": "Ask about this programme →",
        "catalogue_corporate-a2_title": "Corporate A2",
        "catalogue_corporate-a2_structure": "40 lessons × 55 minutes",
        "catalogue_corporate-a2_details": "Uses the Business Partner A2 coursebook. 40 lessons × 55 minutes for learners at A2 level.",
        "catalogue_kids_title": "Talk English Kids",
        "catalogue_kids_structure": "8 lessons × 50 minutes",
        "catalogue_kids_details": "Age groups 4–6, 7–9 and 10–12. A guardian consultation helps choose suitable activities.",
        "form_course_interest": "Course of interest (optional)",
        "course_undecided": "Undecided / Discuss with George",
        "option_beginner": "Beginner English",
        "option_daily": "Daily Conversation",
        "option_business": "Business English Essentials",
        "option_interview": "Job Search & Interview English",
        "option_cruise": "Cruise Ship English",
        "option_hotel": "Hotel & Resort English",
        "option_office-it": "International Office & IT English",
        "option_manufacturing-construction": "Manufacturing & Construction English",
        "option_maritime": "Maritime & Seafarer English",
        "option_massage-spa": "Massage & Spa English",
        "option_nail": "Nail Salon English",
        "option_restaurant-service": "Restaurant & Customer Service English",
        "option_warehousing-logistics": "Warehousing & Logistics English",
        "option_love-across-borders": "Love Across Borders",
        "option_corporate-a1": "Corporate A1",
        "option_corporate-a2": "Corporate A2",
        "option_kids": "Talk English Kids",
        "form_interview_track": "Interview track (optional)",
        "track_unsure": "George will recommend",
        "track_beginner": "Beginner – more support",
        "track_advanced": "Advanced – more independent practice"
    }
};

const languageButtons = document.querySelectorAll('.language-button');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-navigation');

function setLanguage(language) {
    const selected = translations[language] ? language : 'vi';
    const words = translations[selected];

    document.documentElement.lang = selected;
    document.title = words.page_title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', words.page_description);

    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.dataset.i18n;
        if (Object.prototype.hasOwnProperty.call(words, key)) {
            element.innerHTML = words[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
        const key = element.dataset.i18nPlaceholder;
        if (Object.prototype.hasOwnProperty.call(words, key)) {
            element.setAttribute('placeholder', words[key]);
        }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
        const key = element.dataset.i18nAria;
        if (Object.prototype.hasOwnProperty.call(words, key)) {
            element.setAttribute('aria-label', words[key]);
        }
    });

    languageButtons.forEach((button) => {
        const active = button.dataset.language === selected;
        button.classList.toggle('is-active', active);
        if (button.tagName === 'A') {
            if (active) button.setAttribute('aria-current', 'page');
            else button.removeAttribute('aria-current');
        } else {
            button.setAttribute('aria-pressed', String(active));
        }
    });

    localStorage.setItem('talkEnglishLanguage', selected);
}

function closeMenu() {
    if (!navigation || !menuToggle) return;
    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');

    const language = document.documentElement.lang || 'vi';
    menuToggle.setAttribute(
        'aria-label',
        translations[language]?.menu_open || translations.vi.menu_open
    );
}

languageButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const target = button.dataset.language;
        const current = window.location.pathname.startsWith('/en/') ? 'en' : 'vi';
        if (target !== current) window.location.assign(target === 'en' ? '/en/' : '/');
    });
});

if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
        const opening = !navigation.classList.contains('is-open');
        navigation.classList.toggle('is-open', opening);
        menuToggle.setAttribute('aria-expanded', String(opening));

        const language = document.documentElement.lang || 'vi';
        menuToggle.setAttribute(
            'aria-label',
            opening
                ? translations[language]?.menu_close
                : translations[language]?.menu_open
        );
    });

    navigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
        if (
            navigation.classList.contains('is-open') &&
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1020) closeMenu();
    });
}

const isEnglishPath = window.location.pathname.startsWith('/en/');
setLanguage(isEnglishPath ? 'en' : 'vi');


// Show a clear filename message instead of a large broken-image box.
document.querySelectorAll('.zalo-qr').forEach((image) => {
    image.addEventListener('error', () => {
        image.closest('.qr-panel')?.classList.add('image-missing');
    });
});


// Privacy-conscious conversion events. No form fields or personal data are sent.
window.dataLayer = window.dataLayer || [];
function trackNldEvent(eventName, details = {}) {
    window.dataLayer.push({ event: eventName, ...details });
}
let enquiryStarted = false;
document.querySelectorAll('a[href="#trial-form"], a[href$="#trial-form"]').forEach(link => {
    link.addEventListener('click', () => trackNldEvent('trial_cta_click', {
        page_path: window.location.pathname,
        cta_text: (link.textContent || '').trim().slice(0, 80)
    }));
});

const enquiryForm = document.getElementById('enquiry-form');
const formStatus = document.getElementById('form-status');
const registrationSubmit = document.getElementById('registration-submit');
const registrationEmail = document.getElementById('registration-email');

function showFormStatus(key, state = '') {
    if (!formStatus) return;
    const language = document.documentElement.lang || 'vi';
    formStatus.textContent = translations[language]?.[key] || translations.vi[key] || '';
    formStatus.dataset.state = state;
}

// Use the same readable fields for native FormSubmit and the email-app fallback.
function captureRegistrationSource() {
    if (!enquiryForm) return;
    const source = enquiryForm.elements.namedItem('source_page');
    const referrer = enquiryForm.elements.namedItem('referrer_page');
    const allowed = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid'];
    const current = new URL(window.location.href);
    const tracking = new URLSearchParams();
    allowed.forEach(key => {
        const value = current.searchParams.get(key);
        if (value) tracking.set(key, value.slice(0, 200));
    });
    const landing = current.origin + current.pathname + (tracking.toString() ? '?' + tracking.toString() : '');
    if (source) source.value = landing;
    if (referrer) {
        try {
            const previous = new URL(document.referrer);
            referrer.value = previous.origin === current.origin
                ? previous.origin + previous.pathname
                : previous.origin;
        } catch {
            referrer.value = '';
        }
    }
}
function registrationEntries() {
    const value = name => enquiryForm.elements.namedItem(name)?.value?.trim() || '';
    const selected = id => document.getElementById(id)?.selectedOptions[0]?.textContent.trim() || '';
    return [
        ['Landing page · Trang đến', value('source_page')],
        ['Referrer · Trang trước', value('referrer_page') || 'Direct / Không có trang giới thiệu'],
        ['name', value('name')],
        ['Phone / Zalo · Điện thoại', value('phone_zalo')],
        ['email', value('email')],
        ['Referred by · Người giới thiệu', value('referred_by') || 'Not provided / Không cung cấp'],
        ['Current level (self-reported) · Tự đánh giá', selected('student-level')],
        ['Course interest · Khóa học quan tâm', selected('student-course')],
        ['Interview track interest · Lộ trình phỏng vấn', value('interview_track_interest') ? selected('student-interview-track') : 'Discuss with George / Trao đổi với George'],
        ['Learning goal · Mục tiêu', selected('student-goal')],
        ['Preferred time · Thời gian phù hợp', selected('student-time')],
        ['Time zone · Múi giờ', 'Vietnam / Asia/Ho_Chi_Minh (UTC+7); confirm availability / xác nhận lịch'],
        ['Message · Tin nhắn', value('message') || 'None / Không có'],
        ['Consent · Đồng ý liên hệ', enquiryForm.elements.namedItem('consent')?.checked ? 'Agreed / Đồng ý' : 'Not agreed / Chưa đồng ý'],
        ['Suggested starting course · Gợi ý bắt đầu', window.NLDassessment?.recommendation() || 'Trial assessment needed / Cần buổi học thử'],
        ['Assessment summary · Kết quả và câu trả lời', window.NLDassessment?.report() || 'No self-assessment completed / Chưa làm tự đánh giá']
    ];
}
function buildRegistrationMessage() {
    return ['Nói Là Được – Talk English · Free trial / Học thử', '', ...registrationEntries().map(([key,value]) => key + ': ' + value)].join('\n');
}

function prepareRegistrationControls() {
    const english = document.documentElement.lang === 'en';
    const name = (document.getElementById('student-name').value || '').replace(/[\r\n]+/g, ' ').trim().slice(0,120);
    const chosen = document.getElementById('student-course').selectedOptions[0]?.textContent.trim() || '';
    document.getElementById('registration-language').value = english ? 'English' : 'Vietnamese';
    document.getElementById('registration-subject').value = ['Nói Là Được', english ? 'Free trial request' : 'Yêu cầu học thử', name, chosen].filter(Boolean).join(' · ');
    const receipt = document.getElementById('registration-autoresponse');
    const email = document.getElementById('student-email');
    receipt.disabled = !email.value.trim() || !email.validity.valid;
    receipt.value = english
        ? 'Thank you for your free trial request to Nói Là Được – Talk English. This email acknowledges your request; it does not confirm a class time or enrol you in a paid course. George or An, Student Success Advisor in Vietnam, will contact you to agree a time in Vietnam (UTC+7). Your self-assessment is an initial suggestion; George will confirm suitability through a conversation. Please do not send passwords or payment details. Questions: hello@noiladuoc.com. https://noiladuoc.com/'
        : 'Cảm ơn bạn đã gửi yêu cầu học thử miễn phí đến Nói Là Được – Talk English. Thư này xác nhận yêu cầu của bạn, chưa xác nhận giờ học và chưa đăng ký khóa học trả phí. George hoặc An, Student Success Advisor in Vietnam, sẽ liên hệ để thống nhất giờ học theo giờ Việt Nam (UTC+7). Tự đánh giá chỉ là gợi ý ban đầu; George sẽ trao đổi để xác nhận hướng học phù hợp. Vui lòng không gửi mật khẩu hoặc thông tin thanh toán. Liên hệ: hello@noiladuoc.com. https://noiladuoc.com/';
}
function refreshRegistrationPreview() {
    const preview = document.getElementById('registration-preview');
    if (preview) preview.textContent = buildRegistrationMessage();
}

if (enquiryForm) {
    captureRegistrationSource();
    enquiryForm.addEventListener('focusin', () => {
        if (enquiryStarted) return;
        enquiryStarted = true;
        trackNldEvent('trial_form_start', { page_path: window.location.pathname });
    });
    enquiryForm.addEventListener('formdata', event => {
        // Replace machine keys and raw JSON with selected labels and explained results.
        const data = event.formData;
        prepareRegistrationControls();
        data.set('_subject', document.getElementById('registration-subject').value);
        data.set('website_language', document.getElementById('registration-language').value);
        data.delete('_autoresponse');
        const receipt = document.getElementById('registration-autoresponse');
        if (!receipt.disabled) data.set('_autoresponse', receipt.value);
        ['name','phone_zalo','email','referred_by','current_level','course_interest','interview_track_interest','learning_goal','preferred_time','message','consent','self_assessment','source_page','referrer_page'].forEach(key => data.delete(key));
        registrationEntries().forEach(([key,value]) => data.set(key,value));
    });
    enquiryForm.addEventListener('submit', () => {
        prepareRegistrationControls();
        trackNldEvent('trial_form_submit', { page_path: window.location.pathname, form_name: 'free_trial_registration' });
        showFormStatus('form_sending', 'sending');
    });

    registrationEmail?.addEventListener('click', () => {
        if (!enquiryForm.reportValidity()) return;

        const language = document.documentElement.lang || 'vi';
        const subject = language === 'en'
            ? 'Free Trial Lesson Registration'
            : 'Đăng Ký Buổi Học Thử Miễn Phí';
        const mailto = `mailto:hello@noiladuoc.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildRegistrationMessage())}`;
        window.location.href = mailto;
        showFormStatus('form_opened');
    });
}

if (enquiryForm) {
    enquiryForm.addEventListener('input', refreshRegistrationPreview);
    enquiryForm.addEventListener('change', refreshRegistrationPreview);
    document.getElementById('registration-review')?.addEventListener('toggle', refreshRegistrationPreview);
    window.addEventListener('nld-assessment-updated', refreshRegistrationPreview);
    languageButtons.forEach(button => button.addEventListener('click', refreshRegistrationPreview));
    document.getElementById('registration-copy')?.addEventListener('click', async () => {
        if (!enquiryForm.reportValidity()) return;
        refreshRegistrationPreview();
        try {
            await navigator.clipboard.writeText(buildRegistrationMessage());
            showFormStatus('form_copied');
        } catch {
            document.getElementById('registration-review').open = true;
            showFormStatus('form_copy_failed');
        }
    });
    refreshRegistrationPreview();
}

if (new URLSearchParams(window.location.search).get('registration') === 'success') {
    showFormStatus('form_success', 'success');
    trackNldEvent('generate_lead', {
        page_path: window.location.pathname,
        form_name: 'free_trial_registration'
    });
}


// Accessible profile modals for Teacher George and An.
let lastProfileTrigger = null;
function closeProfileModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    lastProfileTrigger?.focus();
}

document.querySelectorAll('[data-profile-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
        const modal = document.getElementById(trigger.dataset.profileOpen);
        if (!modal) return;
        lastProfileTrigger = trigger;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        modal.querySelector('.profile-modal-close')?.focus();
    });
});

document.querySelectorAll('.profile-modal').forEach((modal) => {
    modal.querySelectorAll('[data-profile-close]').forEach((control) => {
        control.addEventListener('click', () => closeProfileModal(modal));
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeProfileModal(document.querySelector('.profile-modal.is-open'));
});

// v1.3: highlight the visible page section in the desktop navigation.
const observedSections = [...document.querySelectorAll('main section[id]')];
const navigationLinks = [...document.querySelectorAll('.main-navigation a[href^="#"]')];
if ('IntersectionObserver' in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
        const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        navigationLinks.forEach((link) => {
            const active = link.getAttribute('href') === `#${visible.target.id}`;
            link.classList.toggle('is-current', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: [0.05, 0.3, 0.6] });
    observedSections.forEach((section) => sectionObserver.observe(section));
}

// Course enquiries remain preferences; they do not create enrolments or accounts.
const courseInterest = document.getElementById('student-course');
const interviewTrack = document.getElementById('student-interview-track');
const interviewTrackField = document.getElementById('interview-track-field');
function syncCourseInterest() {
    const show = courseInterest?.value === 'interview';
    if (interviewTrackField) interviewTrackField.hidden = !show;
    if (interviewTrack) { interviewTrack.disabled = !show; if (!show) interviewTrack.value = ''; }
}
courseInterest?.addEventListener('change', syncCourseInterest);
document.querySelectorAll('[data-select-course]').forEach(link => {
    link.addEventListener('click', () => {
        if (!courseInterest) return;
        courseInterest.value = link.dataset.selectCourse;
        syncCourseInterest();
        courseInterest.focus({ preventScroll: true });
    });
});
syncCourseInterest();

