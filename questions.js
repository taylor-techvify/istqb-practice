// Ngân hàng câu hỏi luyện tập ISTQB CTFL v4.0 (syllabus v4.0.1).
// Câu hỏi tự soạn theo nội dung syllabus, KHÔNG phải đề chính thức của ISTQB.
// Mỗi câu: id, ch (chương), lo (mục tiêu học tập), k (mức K), q (câu hỏi),
// pre (khối văn bản giữ nguyên định dạng, tùy chọn), opts (4 lựa chọn), a (chỉ số đáp án đúng), exp (giải thích).
window.QUESTIONS = [
  // ───────────── Chương 1: Fundamentals of Testing ─────────────
  {
    id: "1-01", ch: 1, lo: "FL-1.1.1", k: "K1",
    q: "Which of the following is a typical test objective?",
    opts: [
      "Triggering failures and finding defects",
      "Proving that the test object contains no defects",
      "Fixing the defects that cause failures",
      "Deciding which features will be included in the release"
    ],
    a: 0,
    exp: "Mục 1.1.1 liệt kê 'triggering failures and finding defects' là một test objective điển hình. Testing không chứng minh được phần mềm hết lỗi (nguyên tắc 1, mục 1.3); việc sửa lỗi thuộc debugging (mục 1.1.2)."
  },
  {
    id: "1-02", ch: 1, lo: "FL-1.1.2", k: "K2",
    q: "Which statement correctly differentiates testing from debugging?",
    opts: [
      "Testing can trigger failures caused by defects; debugging is concerned with finding the causes of the failure, analyzing them and eliminating them",
      "Testing finds the causes of failures; debugging triggers the failures",
      "Testing and debugging are two names for the same activity",
      "Debugging is performed first to find defects; testing then removes them"
    ],
    a: 0,
    exp: "Mục 1.1.2: testing có thể trigger failure (dynamic testing) hoặc tìm trực tiếp defect (static testing). Khi dynamic testing trigger một failure, debugging lo việc tìm nguyên nhân (defect), phân tích và loại bỏ nó."
  },
  {
    id: "1-03", ch: 1, lo: "FL-1.1.2", k: "K2",
    q: "A static test (a code review) identifies a defect in the source code. According to the syllabus, what does debugging involve in this case?",
    opts: [
      "Removing the defect; there is no need for reproduction or diagnosis",
      "Reproducing the failure, diagnosing the root cause, then fixing the cause",
      "Running confirmation tests before the defect is removed",
      "Executing the code to trigger the corresponding failure first"
    ],
    a: 0,
    exp: "Mục 1.1.2: khi static testing tìm ra defect, debugging chỉ lo việc loại bỏ nó; không cần reproduction hay diagnosis vì static testing tìm trực tiếp defect. Quy trình reproduction, diagnosis, fixing áp dụng khi dynamic testing trigger một failure."
  },
  {
    id: "1-04", ch: 1, lo: "FL-1.2.1", k: "K2",
    q: "Which of the following describes a contribution of testing to success, as given in the syllabus?",
    opts: [
      "Testing provides users with indirect representation on the development project, because testers ensure their understanding of users' needs is considered throughout the SDLC",
      "Testing guarantees that the delivered software will meet all user needs",
      "Testing removes the need for users to be involved in defining requirements",
      "Testing ensures that developers do not make errors"
    ],
    a: 0,
    exp: "Mục 1.2.1: testing cung cấp cho người dùng sự đại diện gián tiếp trong dự án; tester bảo đảm hiểu biết của họ về nhu cầu người dùng được cân nhắc trong suốt vòng đời phát triển. Testing không bảo đảm hay loại trừ tuyệt đối điều gì."
  },
  {
    id: "1-05", ch: 1, lo: "FL-1.2.2", k: "K1",
    q: "Which statement about testing and quality assurance (QA) is correct?",
    opts: [
      "Testing is a form of quality control and is product-oriented; QA is process-oriented and preventive",
      "Testing and QA are the same thing",
      "QA is product-oriented and corrective; testing is process-oriented and preventive",
      "QA is a form of quality control that focuses only on finding defects in the product"
    ],
    a: 0,
    exp: "Mục 1.2.2: testing là một dạng quality control (QC), hướng sản phẩm, mang tính corrective. QA hướng quy trình, mang tính preventive, tập trung vào việc triển khai và cải tiến quy trình."
  },
  {
    id: "1-06", ch: 1, lo: "FL-1.2.3", k: "K2",
    q: "A developer misreads a tax rule and writes an incorrect formula in the code. When a customer later generates an invoice, the invoice shows the wrong tax amount. Which of the following is the FAILURE?",
    opts: [
      "The invoice showing the wrong tax amount",
      "The developer misreading the tax rule",
      "The incorrect formula in the code",
      "The tax rule being difficult to read"
    ],
    a: 0,
    exp: "Mục 1.2.3: con người mắc error (đọc nhầm quy tắc), tạo ra defect (công thức sai trong code); khi code có defect được thực thi, hệ thống có thể không làm điều nó phải làm, đó là failure (hóa đơn sai)."
  },
  {
    id: "1-07", ch: 1, lo: "FL-1.2.3", k: "K2",
    q: "A product owner who lacks knowledge of interest calculation writes an incorrect acceptance criterion. The developer implements it as written, and customers are charged too much interest. What is the ROOT CAUSE in this situation?",
    opts: [
      "The product owner's lack of knowledge of interest calculation",
      "The incorrect acceptance criterion",
      "The incorrect calculation in the code",
      "Customers being charged too much interest"
    ],
    a: 0,
    exp: "Mục 1.2.3: root cause là lý do cơ bản dẫn đến vấn đề (ví dụ một tình huống dẫn đến error). Ở đây thiếu kiến thức là root cause; acceptance criterion sai và code sai là defect; khách bị tính sai là failure."
  },
  {
    id: "1-08", ch: 1, lo: "FL-1.3.1", k: "K2",
    q: "A test manager reports: 'All planned tests have passed, therefore the software has no defects.' Which testing principle does this statement contradict?",
    opts: [
      "Testing shows the presence, not the absence of defects",
      "Defects cluster together",
      "Tests wear out",
      "Early testing saves time and money"
    ],
    a: 0,
    exp: "Mục 1.3, nguyên tắc 1: testing có thể cho thấy defect tồn tại trong test object nhưng không thể chứng minh là không có defect. Testing làm giảm xác suất còn defect chưa được phát hiện, nhưng dù không tìm thấy defect nào thì cũng không chứng minh được tính đúng đắn."
  },
  {
    id: "1-09", ch: 1, lo: "FL-1.3.1", k: "K2",
    q: "During system testing, most of the defects are found in three of the forty components. The team decides to focus additional testing on these three components. Which testing principle supports this decision?",
    opts: [
      "Defects cluster together",
      "Exhaustive testing is impossible",
      "Absence-of-defects fallacy",
      "Tests wear out"
    ],
    a: 0,
    exp: "Mục 1.3, nguyên tắc 4: một số ít thành phần thường chứa phần lớn defect được phát hiện hoặc gây ra phần lớn failure vận hành (nguyên lý Pareto). Các cụm defect dự đoán và quan sát được là đầu vào quan trọng cho risk-based testing."
  },
  {
    id: "1-10", ch: 1, lo: "FL-1.3.1", k: "K2",
    q: "The same set of manual tests has been repeated unchanged for many releases and no longer finds new defects. According to the 'tests wear out' principle, what should be done?",
    opts: [
      "Existing tests and test data may need to be modified, and new tests may need to be written",
      "The tests should be executed more often",
      "Testing can be stopped because the software has no defects",
      "The tests should be executed by a different tester without any change"
    ],
    a: 0,
    exp: "Mục 1.3, nguyên tắc 5: nếu lặp lại cùng các test nhiều lần, chúng ngày càng kém hiệu quả trong việc phát hiện defect mới. Để khắc phục, có thể cần sửa test và test data hiện có và viết test mới. Syllabus cũng nêu trong một số trường hợp việc lặp lại vẫn có lợi, ví dụ automated regression testing."
  },
  {
    id: "1-11", ch: 1, lo: "FL-1.3.1", k: "K2",
    q: "A system was thoroughly tested, all specified requirements were verified and all defects found were fixed. After release, users reject it because it does not fulfil their needs. Which testing principle does this illustrate?",
    opts: [
      "Absence-of-defects fallacy",
      "Testing is context dependent",
      "Defects cluster together",
      "Exhaustive testing is impossible"
    ],
    a: 0,
    exp: "Mục 1.3, nguyên tắc 7: kỳ vọng rằng verification sẽ bảo đảm thành công của hệ thống là một ngộ nhận. Kiểm thử kỹ mọi yêu cầu và sửa hết defect vẫn có thể tạo ra hệ thống không đáp ứng nhu cầu và kỳ vọng của người dùng. Ngoài verification còn cần validation."
  },
  {
    id: "1-12", ch: 1, lo: "FL-1.3.1", k: "K2",
    q: "According to the principle 'exhaustive testing is impossible', what should be used to focus the test effort instead of trying to test everything?",
    opts: [
      "Test techniques, test case prioritization and risk-based testing",
      "Only automated regression tests",
      "The same tests repeated until no failures occur",
      "Testing only after the code is complete"
    ],
    a: 0,
    exp: "Mục 1.3, nguyên tắc 2: kiểm thử mọi thứ là không khả thi trừ các trường hợp tầm thường. Thay vì cố kiểm thử toàn diện, nên dùng test techniques, test case prioritization và risk-based testing để tập trung nỗ lực kiểm thử."
  },
  {
    id: "1-13", ch: 1, lo: "FL-1.4.1", k: "K2",
    q: "In which test activity is the test basis analyzed to identify testable features and to define and prioritize the associated test conditions?",
    opts: [
      "Test analysis",
      "Test design",
      "Test implementation",
      "Test planning"
    ],
    a: 0,
    exp: "Mục 1.4.1: test analysis phân tích test basis để xác định testable features, định nghĩa và ưu tiên test conditions; nó trả lời câu hỏi 'what to test?'. Test design trả lời 'how to test?'."
  },
  {
    id: "1-14", ch: 1, lo: "FL-1.4.1", k: "K2",
    q: "Which of the following is performed during test implementation?",
    opts: [
      "Organizing test cases into test procedures, assembling test suites and arranging them in a test execution schedule",
      "Elaborating test conditions into test cases and identifying coverage items",
      "Comparing actual results with expected results and logging the outcome",
      "Defining the test objectives and selecting the test approach"
    ],
    a: 0,
    exp: "Mục 1.4.1: test implementation tạo hoặc thu thập testware cần cho test execution; test case được tổ chức thành test procedure, gom thành test suite, sắp xếp trong test execution schedule; môi trường test được dựng và kiểm tra. Chuyển test condition thành test case là test design; so sánh kết quả là test execution; xác định test objective là test planning."
  },
  {
    id: "1-15", ch: 1, lo: "FL-1.4.1", k: "K2",
    q: "Which statement correctly describes test monitoring and test control?",
    opts: [
      "Test monitoring involves the ongoing checking of all test activities and comparison of actual progress against the plan; test control involves taking the actions necessary to meet the test objectives",
      "Test monitoring involves taking corrective actions; test control involves checking progress against the plan",
      "Both are performed only once, at the end of testing",
      "Test monitoring defines the test objectives; test control writes the test completion report"
    ],
    a: 0,
    exp: "Mục 1.4.1: test monitoring là việc kiểm tra liên tục mọi hoạt động test và so sánh tiến độ thực tế với kế hoạch. Test control là thực hiện các hành động cần thiết để đạt test objectives."
  },
  {
    id: "1-16", ch: 1, lo: "FL-1.4.2", k: "K2",
    q: "Which statement about the test process in context is correct?",
    opts: [
      "The way testing is carried out depends on contextual factors such as stakeholders, business domain, technical factors, project constraints and the SDLC",
      "The test process is identical for every project, regardless of the SDLC",
      "Testing is performed in isolation from development processes",
      "Only the available tools determine how testing is carried out"
    ],
    a: 0,
    exp: "Mục 1.4.2: testing không được thực hiện tách biệt; nó là một phần của quy trình phát triển. Cách kiểm thử phụ thuộc vào nhiều yếu tố bối cảnh: stakeholders, team members, business domain, technical factors, project constraints, organizational factors, SDLC, tools."
  },
  {
    id: "1-17", ch: 1, lo: "FL-1.4.3", k: "K2",
    q: "Which of the following work products are outputs of test design?",
    opts: [
      "Test cases, test charters, coverage items, test data requirements and test environment requirements",
      "Test plan, test schedule, risk register, entry criteria and exit criteria",
      "Test procedures, automated test scripts, test suites and test execution schedule",
      "Test logs and defect reports"
    ],
    a: 0,
    exp: "Mục 1.4.3: sản phẩm của test design gồm (prioritized) test cases, test charters, coverage items, test data requirements, test environment requirements. Test plan, risk register thuộc test planning; test procedures, test suites thuộc test implementation; test logs, defect reports thuộc test execution."
  },
  {
    id: "1-18", ch: 1, lo: "FL-1.4.4", k: "K2",
    q: "Which of the following is supported by maintaining traceability between test results and risks?",
    opts: [
      "Evaluating the level of residual risk in a test object",
      "Reducing the number of test cases needed",
      "Removing the need for a test plan",
      "Guaranteeing that all defects have been found"
    ],
    a: 0,
    exp: "Mục 1.4.4: traceability giữa test results và risks có thể dùng để đánh giá mức residual risk trong test object. Traceability giữa test cases và requirements dùng để xác minh requirements được test cases bao phủ."
  },
  {
    id: "1-19", ch: 1, lo: "FL-1.4.5", k: "K2",
    q: "Which activities are the main focus of the test management role?",
    opts: [
      "Test planning, test monitoring and control, and test completion",
      "Test analysis, test design, test implementation and test execution",
      "Writing code and fixing defects",
      "Defining the business requirements"
    ],
    a: 0,
    exp: "Mục 1.4.5: test management role chịu trách nhiệm chung về test process, test team và việc dẫn dắt các hoạt động test; chủ yếu tập trung vào test planning, test monitoring and control, test completion. Testing role chủ yếu tập trung vào test analysis, test design, test implementation, test execution."
  },
  {
    id: "1-20", ch: 1, lo: "FL-1.5.1", k: "K2",
    q: "According to the syllabus, why are communication skills crucial for testers?",
    opts: [
      "Testers are often the bearers of bad news, and information about defects and failures should be communicated in a constructive way",
      "Testers must persuade developers that the developers are to blame for defects",
      "Testers are responsible for negotiating the project budget",
      "Communication skills replace the need for technical and domain knowledge"
    ],
    a: 0,
    exp: "Mục 1.5.1: tester thường là người báo tin xấu và con người hay đổ lỗi cho người báo tin xấu, vì vậy kỹ năng giao tiếp rất quan trọng. Thông tin về defect và failure nên được truyền đạt một cách xây dựng."
  },
  {
    id: "1-21", ch: 1, lo: "FL-1.5.2", k: "K1",
    q: "Which statement describes the whole team approach?",
    opts: [
      "Any team member with the necessary knowledge and skills can perform any task, and everyone is responsible for quality",
      "Only testers are responsible for quality",
      "Testers work in a separate team to ensure a high level of independence",
      "The whole team is involved only in acceptance testing"
    ],
    a: 0,
    exp: "Mục 1.5.2: trong whole team approach, bất kỳ thành viên nào có kiến thức và kỹ năng cần thiết đều có thể thực hiện bất kỳ nhiệm vụ nào, và mọi người đều chịu trách nhiệm về chất lượng."
  },
  {
    id: "1-22", ch: 1, lo: "FL-1.5.3", k: "K2",
    q: "Which of the following is a DRAWBACK of independence of testing?",
    opts: [
      "Developers may lose a sense of responsibility for quality",
      "Independent testers are likely to recognize different kinds of failures and defects than developers",
      "Independent testers can verify, challenge or disprove assumptions made by stakeholders",
      "Independent testers have different backgrounds, technical perspectives and biases than the authors"
    ],
    a: 0,
    exp: "Mục 1.5.3: các bất lợi gồm tester độc lập có thể bị cô lập khỏi nhóm phát triển, developer có thể mất ý thức trách nhiệm về chất lượng, tester độc lập có thể bị xem là nút cổ chai hoặc bị đổ lỗi khi chậm release. Ba lựa chọn còn lại là lợi ích."
  },

  // ───────────── Chương 2: Testing Throughout the SDLC ─────────────
  {
    id: "2-01", ch: 2, lo: "FL-2.1.1", k: "K2",
    q: "How does a sequential development model typically affect testing in the early phases?",
    opts: [
      "Testers participate in requirement reviews, test analysis and test design, but dynamic testing cannot be performed early because executable code is created in later phases",
      "Both static and dynamic testing are performed at all test levels in every iteration",
      "Most testing is done with experience-based test techniques and extensive test automation",
      "Testing is limited to automated regression tests in a delivery pipeline"
    ],
    a: 0,
    exp: "Mục 2.1.1: trong mô hình sequential, ở các giai đoạn đầu tester thường tham gia requirement reviews, test analysis, test design. Executable code thường được tạo ở các giai đoạn sau nên dynamic testing không thể thực hiện sớm trong SDLC."
  },
  {
    id: "2-02", ch: 2, lo: "FL-2.1.2", k: "K1",
    q: "Which of the following is a good testing practice that applies to all SDLCs?",
    opts: [
      "For every software development activity, there is a corresponding test activity",
      "Test analysis and design should begin only after the code has been completed",
      "All test levels should share the same test objectives",
      "Testers should start reviewing work products only after they are finalized"
    ],
    a: 0,
    exp: "Mục 2.1.2: với mỗi hoạt động phát triển đều có hoạt động test tương ứng; các test level có test objective riêng và khác nhau; test analysis và design của một test level bắt đầu trong giai đoạn phát triển tương ứng; tester tham gia review work product ngay khi có bản nháp."
  },
  {
    id: "2-03", ch: 2, lo: "FL-2.1.3", k: "K1",
    q: "Which test-first approach directs the coding through test cases, where tests are written first, then code is written to satisfy the tests, and then the tests and code are refactored?",
    opts: [
      "Test-Driven Development (TDD)",
      "Acceptance Test-Driven Development (ATDD)",
      "Behavior-Driven Development (BDD)",
      "Exploratory testing"
    ],
    a: 0,
    exp: "Mục 2.1.3: TDD định hướng việc code thông qua test case (thay cho thiết kế phần mềm chi tiết). Test được viết trước, sau đó viết code để thỏa mãn test, rồi refactor test và code."
  },
  {
    id: "2-04", ch: 2, lo: "FL-2.1.3", k: "K1",
    q: "Which approach expresses the desired behavior of an application with test cases written in a simple form of natural language, usually using the Given/When/Then format?",
    opts: [
      "Behavior-Driven Development (BDD)",
      "Test-Driven Development (TDD)",
      "Component integration testing",
      "Checklist-based testing"
    ],
    a: 0,
    exp: "Mục 2.1.3: BDD diễn đạt hành vi mong muốn của ứng dụng bằng test case viết ở dạng ngôn ngữ tự nhiên đơn giản, dễ hiểu với stakeholders, thường dùng định dạng Given/When/Then. Các test case này sau đó được chuyển tự động thành executable tests."
  },
  {
    id: "2-05", ch: 2, lo: "FL-2.1.4", k: "K2",
    q: "Which of the following is a benefit of DevOps for testing?",
    opts: [
      "Fast feedback on the code quality and on whether changes adversely affect existing code",
      "Manual testing from the user's perspective is no longer needed",
      "The delivery pipeline does not need to be defined or maintained",
      "Test automation requires no additional resources"
    ],
    a: 0,
    exp: "Mục 2.1.4: lợi ích gồm phản hồi nhanh về chất lượng code và về việc thay đổi có ảnh hưởng xấu đến code hiện có hay không. Syllabus cũng nêu: delivery pipeline phải được định nghĩa và thiết lập, test automation cần thêm nguồn lực, và manual testing (nhất là từ góc nhìn người dùng) vẫn cần."
  },
  {
    id: "2-06", ch: 2, lo: "FL-2.1.4", k: "K2",
    q: "Which of the following is a risk or challenge of DevOps from the testing perspective?",
    opts: [
      "Test automation requires additional resources and may be difficult to establish and maintain",
      "The risk in regression is minimized due to the scale and range of automated regression tests",
      "Stable test environments are easier to establish through automated processes such as CI/CD",
      "The view on non-functional quality characteristics is increased"
    ],
    a: 0,
    exp: "Mục 2.1.4: các thách thức gồm phải định nghĩa và thiết lập DevOps delivery pipeline, phải đưa vào và bảo trì công cụ CI/CD, test automation cần thêm nguồn lực và có thể khó thiết lập, bảo trì. Ba lựa chọn còn lại là lợi ích."
  },
  {
    id: "2-07", ch: 2, lo: "FL-2.1.5", k: "K2",
    q: "Which of the following is an example of the shift left approach?",
    opts: [
      "Writing test cases before the code is written and having the code run in a test harness during code implementation",
      "Postponing non-functional testing until system testing is complete",
      "Performing static analysis of source code after dynamic testing has finished",
      "Starting specification reviews after the first release"
    ],
    a: 0,
    exp: "Mục 2.1.5: shift left là thực hiện testing sớm hơn trong SDLC. Ví dụ: review specification từ góc nhìn testing, viết test case trước khi viết code, dùng CI, hoàn thành static analysis trước dynamic testing, thực hiện non-functional testing bắt đầu từ component test level khi có thể."
  },
  {
    id: "2-08", ch: 2, lo: "FL-2.1.6", k: "K2",
    q: "Which of the following is a typical benefit of retrospectives for testing?",
    opts: [
      "Increased test effectiveness and efficiency, for example by implementing suggestions for process improvement",
      "Assigning blame to the team members who caused defects",
      "Removing the need for test planning in the next iteration",
      "Guaranteeing that no defects will occur in the next release"
    ],
    a: 0,
    exp: "Mục 2.1.6: lợi ích điển hình của retrospectives cho testing gồm tăng test effectiveness/efficiency, tăng chất lượng testware, gắn kết và học hỏi trong nhóm, cải thiện chất lượng test basis, hợp tác tốt hơn giữa development và testing."
  },
  {
    id: "2-09", ch: 2, lo: "FL-2.2.1", k: "K2",
    q: "Which test level focuses on testing components in isolation, often requires a test harness or unit test framework, and is normally performed by developers in their development environments?",
    opts: [
      "Component testing",
      "Component integration testing",
      "System testing",
      "Acceptance testing"
    ],
    a: 0,
    exp: "Mục 2.2.1: component testing (unit testing) tập trung kiểm thử component một cách cô lập, thường cần hỗ trợ như test harness hoặc unit test framework, và thường do developer thực hiện trong môi trường phát triển của họ."
  },
  {
    id: "2-10", ch: 2, lo: "FL-2.2.1", k: "K2",
    q: "A team tests the interface between the web shop they develop and an external payment service operated by another company. Which test level is this?",
    opts: [
      "System integration testing",
      "Component integration testing",
      "Component testing",
      "System testing"
    ],
    a: 0,
    exp: "Mục 2.2.1: system integration testing tập trung kiểm thử giao diện giữa hệ thống đang test với các hệ thống khác và dịch vụ bên ngoài. Component integration testing tập trung vào giao diện và tương tác giữa các component."
  },
  {
    id: "2-11", ch: 2, lo: "FL-2.2.1", k: "K2",
    q: "Which of the following lists contains only forms of acceptance testing?",
    opts: [
      "User acceptance testing, operational acceptance testing, contractual and regulatory acceptance testing, alpha testing and beta testing",
      "Component testing, system testing and user acceptance testing",
      "Functional testing, non-functional testing and white-box testing",
      "Confirmation testing, regression testing and maintenance testing"
    ],
    a: 0,
    exp: "Mục 2.2.1: các dạng chính của acceptance testing là user acceptance testing (UAT), operational acceptance testing, contractual and regulatory acceptance testing, alpha testing và beta testing."
  },
  {
    id: "2-12", ch: 2, lo: "FL-2.2.2", k: "K2",
    q: "A tester checks that the search page returns results within two seconds while 500 users are using the system at the same time. Which test type is this?",
    opts: [
      "Non-functional testing",
      "Functional testing",
      "White-box testing",
      "Confirmation testing"
    ],
    a: 0,
    exp: "Mục 2.2.2: non-functional testing đánh giá các thuộc tính ngoài đặc tính chức năng, tức là kiểm thử 'how well the system behaves'. Performance efficiency là một non-functional quality characteristic theo ISO/IEC 25010."
  },
  {
    id: "2-13", ch: 2, lo: "FL-2.2.2", k: "K2",
    q: "Which statement about test types and test levels is correct?",
    opts: [
      "Functional, non-functional, black-box and white-box testing can be applied to all test levels",
      "Non-functional testing can be performed only at the system test level",
      "White-box testing can be performed only at the component test level",
      "Functional testing can be performed only at the acceptance test level"
    ],
    a: 0,
    exp: "Mục 2.2.2: cả bốn test type nêu trong syllabus đều có thể áp dụng cho mọi test level, tuy trọng tâm ở mỗi level sẽ khác nhau."
  },
  {
    id: "2-14", ch: 2, lo: "FL-2.2.3", k: "K2",
    q: "A defect in the login function has been fixed. A tester re-executes the test case that previously failed because of this defect. Which type of testing is this?",
    opts: [
      "Confirmation testing",
      "Regression testing",
      "Maintenance testing",
      "Acceptance testing"
    ],
    a: 0,
    exp: "Mục 2.2.3: confirmation testing xác nhận defect ban đầu đã được sửa thành công, ví dụ bằng cách chạy lại các test case trước đó đã fail vì defect này."
  },
  {
    id: "2-15", ch: 2, lo: "FL-2.2.3", k: "K2",
    q: "Which statement about regression testing is correct?",
    opts: [
      "It confirms that no adverse consequences have been caused by a change, including a fix that has already been confirmation tested",
      "It confirms that an original defect has been successfully fixed",
      "It is performed only at the system test level",
      "It is not a suitable candidate for test automation"
    ],
    a: 0,
    exp: "Mục 2.2.3: regression testing xác nhận thay đổi không gây hậu quả bất lợi, kể cả bản sửa đã được confirmation test. Regression testing áp dụng cho mọi test level và regression test suite là ứng viên mạnh cho automation."
  },
  {
    id: "2-16", ch: 2, lo: "FL-2.3.1", k: "K2",
    q: "A company moves its payroll application from one platform to another. Which trigger for maintenance testing does this represent?",
    opts: [
      "Upgrade or migration of the operational environment",
      "Modification, such as a planned enhancement",
      "Retirement of the application",
      "A hot fix"
    ],
    a: 0,
    exp: "Mục 2.3: các trigger của maintenance gồm modifications (planned enhancements, corrective changes, hot fixes), upgrades or migrations of the operational environment (ví dụ chuyển từ nền tảng này sang nền tảng khác) và retirement."
  },
  {
    id: "2-17", ch: 2, lo: "FL-2.3.1", k: "K2",
    q: "An application reaches the end of its life and is retired, but its data must be kept for a long retention period. What may maintenance testing require in this case?",
    opts: [
      "Testing of data archiving, and of restore and retrieval procedures after archiving",
      "Only confirmation testing of the last hot fix",
      "Component testing of all new features",
      "No testing, because the application is no longer used"
    ],
    a: 0,
    exp: "Mục 2.3: khi một hệ thống retire, có thể cần kiểm thử data archiving nếu cần lưu trữ dữ liệu lâu dài; cũng có thể cần kiểm thử quy trình restore và retrieval sau khi archiving."
  },

  // ───────────── Chương 3: Static Testing ─────────────
  {
    id: "3-01", ch: 3, lo: "FL-3.1.1", k: "K1",
    q: "Which of the following work products can be examined by static testing?",
    opts: [
      "Requirement specifications, source code, test plans, test cases, product backlog items, contracts and models",
      "Only source code",
      "Only work products that can be executed",
      "Only documents written in natural language"
    ],
    a: 0,
    exp: "Mục 3.1.1: hầu như mọi work product đều có thể được kiểm tra bằng static testing, ví dụ requirement specification documents, source code, test plans, test cases, product backlog items, test charters, project documentation, contracts, models."
  },
  {
    id: "3-02", ch: 3, lo: "FL-3.1.2", k: "K2",
    q: "Which of the following describes the value of static testing?",
    opts: [
      "It can detect defects in the earliest phases of the SDLC and can identify defects which cannot be detected by dynamic testing, such as unreachable code",
      "It replaces dynamic testing completely",
      "It measures quality characteristics that depend on executing the code, such as performance efficiency",
      "It can be applied only after the code has been compiled and executed"
    ],
    a: 0,
    exp: "Mục 3.1.2: static testing phát hiện defect ở các giai đoạn sớm nhất của SDLC (đáp ứng nguyên tắc early testing) và xác định được defect mà dynamic testing không phát hiện được, ví dụ unreachable code, design pattern không được cài đặt như mong muốn, defect trong work product không thực thi được."
  },
  {
    id: "3-03", ch: 3, lo: "FL-3.1.3", k: "K2",
    q: "Which statement correctly describes a difference between static testing and dynamic testing?",
    opts: [
      "Static testing finds defects directly, while dynamic testing causes failures from which the associated defects are determined through subsequent analysis",
      "Static testing causes failures, while dynamic testing finds defects directly",
      "Static testing can be applied only to executable work products",
      "Dynamic testing can be applied to non-executable work products"
    ],
    a: 0,
    exp: "Mục 3.1.3: static testing tìm trực tiếp defect, còn dynamic testing gây ra failure, từ đó defect liên quan được xác định qua phân tích tiếp theo. Static testing áp dụng được cho work product không thực thi; dynamic testing chỉ áp dụng cho work product thực thi được."
  },
  {
    id: "3-04", ch: 3, lo: "FL-3.1.3", k: "K2",
    q: "Which of the following defects is typically easier and/or cheaper to find through static testing than through dynamic testing?",
    opts: [
      "A variable that is declared but never used, and code that is unreachable",
      "A response time that exceeds two seconds under load",
      "A crash that occurs after the system has run for 48 hours",
      "A wrong total displayed on the screen for a specific order"
    ],
    a: 0,
    exp: "Mục 3.1.3: các defect điển hình dễ tìm hơn bằng static testing gồm coding defects (biến có giá trị không xác định, biến không khai báo, unreachable hoặc duplicated code, độ phức tạp code quá cao), defect trong requirements, design defects, sai lệch so với standards, đặc tả interface sai, một số loại lỗ hổng bảo mật, khoảng trống trong test basis coverage."
  },
  {
    id: "3-05", ch: 3, lo: "FL-3.2.1", k: "K1",
    q: "What is a benefit of early and frequent stakeholder feedback?",
    opts: [
      "It allows for the early communication of potential quality problems and helps prevent misunderstandings about requirements",
      "It removes the need for acceptance testing",
      "It guarantees that requirements will not change during the project",
      "It replaces the need for reviews of work products"
    ],
    a: 0,
    exp: "Mục 3.2.1: phản hồi sớm và thường xuyên cho phép trao đổi sớm về các vấn đề chất lượng tiềm ẩn, giúp tránh hiểu nhầm về requirements và bảo đảm các thay đổi về requirements được hiểu và triển khai sớm hơn."
  },
  {
    id: "3-06", ch: 3, lo: "FL-3.2.2", k: "K2",
    q: "During which activity of the review process are the anomalies analyzed and discussed, and the decisions on their status, ownership and required actions made?",
    opts: [
      "Communication and analysis",
      "Individual review",
      "Review initiation",
      "Fixing and reporting"
    ],
    a: 0,
    exp: "Mục 3.2.2: trong communication and analysis, vì các anomaly tìm được chưa chắc là defect nên chúng cần được phân tích và thảo luận; với mỗi anomaly cần quyết định status, ownership và hành động cần thiết. Việc này thường diễn ra trong review meeting."
  },
  {
    id: "3-07", ch: 3, lo: "FL-3.2.2", k: "K2",
    q: "What happens during the 'individual review' activity of the review process?",
    opts: [
      "Each reviewer assesses the quality of the work product and identifies and logs anomalies, recommendations and questions",
      "The scope of the review, exit criteria, effort and timeframes are defined",
      "Everyone involved is given access to the work product and understands their role",
      "A defect report is created for every defect and the review results are reported"
    ],
    a: 0,
    exp: "Mục 3.2.2: trong individual review, mỗi reviewer đánh giá chất lượng work product, xác định anomaly, recommendation và question bằng cách áp dụng một hoặc nhiều review technique, rồi ghi lại. Xác định scope là planning; bảo đảm mọi người sẵn sàng là review initiation; tạo defect report là fixing and reporting."
  },
  {
    id: "3-08", ch: 3, lo: "FL-3.2.3", k: "K1",
    q: "Which review role ensures the effective running of review meetings, including mediation, time management and a safe review environment in which everyone can speak freely?",
    opts: [
      "Moderator (facilitator)",
      "Scribe (recorder)",
      "Review leader",
      "Manager"
    ],
    a: 0,
    exp: "Mục 3.2.3: moderator (facilitator) bảo đảm review meeting diễn ra hiệu quả, gồm hòa giải, quản lý thời gian và môi trường review an toàn để mọi người có thể nói thoải mái."
  },
  {
    id: "3-09", ch: 3, lo: "FL-3.2.3", k: "K1",
    q: "Which review role decides what is to be reviewed and provides resources, such as staff and time for the review?",
    opts: [
      "Manager",
      "Review leader",
      "Author",
      "Reviewer"
    ],
    a: 0,
    exp: "Mục 3.2.3: manager quyết định cái gì sẽ được review và cung cấp nguồn lực như nhân sự và thời gian. Review leader chịu trách nhiệm chung về buổi review, ví dụ quyết định ai tham gia và tổ chức thời gian, địa điểm."
  },
  {
    id: "3-10", ch: 3, lo: "FL-3.2.4", k: "K2",
    q: "Which review type is the most formal, follows the complete generic review process, collects metrics to improve the SDLC, and does not allow the author to act as the review leader or scribe?",
    opts: [
      "Inspection",
      "Technical review",
      "Walkthrough",
      "Informal review"
    ],
    a: 0,
    exp: "Mục 3.2.4: inspection là loại review chính thức nhất, tuân theo đầy đủ quy trình chung. Mục tiêu chính là tìm tối đa số anomaly. Metrics được thu thập và dùng để cải tiến SDLC, kể cả quy trình inspection. Trong inspection, author không được làm review leader hoặc scribe."
  },
  {
    id: "3-11", ch: 3, lo: "FL-3.2.4", k: "K2",
    q: "A review is led by the author of the work product. Its objectives include educating reviewers and gaining consensus, and individual review before the meeting is not required. Which review type is this?",
    opts: [
      "Walkthrough",
      "Inspection",
      "Technical review",
      "Informal review"
    ],
    a: 0,
    exp: "Mục 3.2.4: walkthrough do author dẫn dắt, phục vụ nhiều mục tiêu như đánh giá chất lượng, xây dựng niềm tin, đào tạo reviewer, đạt đồng thuận, tạo ý tưởng mới, phát hiện anomaly. Reviewer có thể thực hiện individual review trước walkthrough nhưng không bắt buộc."
  },
  {
    id: "3-12", ch: 3, lo: "FL-3.2.5", k: "K1",
    q: "Which of the following is a success factor for reviews?",
    opts: [
      "Defining clear objectives and measurable exit criteria, where evaluation of participants is never an objective",
      "Reviewing work products in very large chunks so that fewer meetings are needed",
      "Using review results to evaluate the performance of the author",
      "Keeping management out of the review process entirely"
    ],
    a: 0,
    exp: "Mục 3.2.5: các yếu tố thành công gồm xác định mục tiêu rõ ràng và exit criteria đo được (đánh giá người tham gia không bao giờ là mục tiêu), chọn loại review phù hợp, review theo phần nhỏ, phản hồi cho stakeholders và author, đủ thời gian chuẩn bị, sự hỗ trợ của management, đào tạo đầy đủ, facilitating meetings."
  },

  // ───────────── Chương 4: Test Analysis and Design ─────────────
  {
    id: "4-01", ch: 4, lo: "FL-4.1.1", k: "K2",
    q: "Which statement about black-box test techniques is correct?",
    opts: [
      "They are based on an analysis of the specified behavior of the test object without reference to its internal structure",
      "They are based on an analysis of the test object's internal structure and processing",
      "Their test cases can be created only after the design or implementation of the test object",
      "They rely only on the knowledge and experience of testers"
    ],
    a: 0,
    exp: "Mục 4.1: black-box test techniques (specification-based) dựa trên phân tích hành vi được đặc tả của test object mà không tham chiếu cấu trúc bên trong. Test case độc lập với cách phần mềm được cài đặt."
  },
  {
    id: "4-02", ch: 4, lo: "FL-4.1.1", k: "K2",
    q: "The implementation of a component is completely rewritten, but its required behavior stays the same. For which category of test techniques do the existing test cases remain useful?",
    opts: [
      "Black-box test techniques",
      "White-box test techniques",
      "Neither black-box nor white-box test techniques",
      "Only statement testing and branch testing"
    ],
    a: 0,
    exp: "Mục 4.1: test case black-box độc lập với cách phần mềm được cài đặt, nên nếu cài đặt thay đổi mà hành vi yêu cầu giữ nguyên thì test case vẫn dùng được. Test case white-box phụ thuộc vào cách phần mềm được thiết kế."
  },
  {
    id: "4-03", ch: 4, lo: "FL-4.2.1", k: "K3",
    q: "A shop gives a discount based on the order total in whole dollars (minimum order is $1):\n• $1 to $99: no discount\n• $100 to $499: 5% discount\n• $500 and above: 10% discount\n\nWhich set of order totals achieves 100% coverage of the valid equivalence partitions?",
    opts: [
      "$50, $250, $700",
      "$1, $99, $100, $499",
      "$100, $300, $499, $500",
      "$10, $50, $600, $900"
    ],
    a: 0,
    exp: "Mục 4.2.1: có 3 valid partition (1–99, 100–499, ≥500). Để đạt 100% coverage, mỗi partition phải được thực thi ít nhất một lần. {50, 250, 700} phủ cả 3. {1, 99, 100, 499} thiếu ≥500; {100, 300, 499, 500} thiếu 1–99; {10, 50, 600, 900} thiếu 100–499."
  },
  {
    id: "4-04", ch: 4, lo: "FL-4.2.1", k: "K3",
    q: "A fitness app classifies the number of daily steps:\n• 0 to 1000: 'sedentary'\n• 1001 to 5000: 'low active'\n• 5001 to 10000: 'active'\n• more than 10000: 'very active'\n\nTests were executed with the following inputs: 500, 900, 4000 and 12000 steps. What equivalence partition coverage was achieved?",
    opts: [
      "75%",
      "50%",
      "100%",
      "25%"
    ],
    a: 0,
    exp: "Mục 4.2.1: coverage = số partition được thực thi bởi ít nhất một test case chia cho tổng số partition. 500 và 900 cùng thuộc 'sedentary', 4000 thuộc 'low active', 12000 thuộc 'very active'. Partition 'active' chưa được phủ, nên 3/4 = 75%."
  },
  {
    id: "4-05", ch: 4, lo: "FL-4.2.1", k: "K3",
    q: "An order form has three input parameters, each divided into equivalence partitions:\n• Payment type: card, cash, voucher\n• Customer type: new, returning\n• Delivery: standard, express, pickup, locker\n\nWhat is the minimum number of test cases needed to achieve 100% Each Choice coverage?",
    opts: [
      "4",
      "3",
      "9",
      "24"
    ],
    a: 0,
    exp: "Mục 4.2.1: Each Choice coverage yêu cầu test case thực thi mỗi partition của mỗi tập partition ít nhất một lần và không xét đến tổ hợp các partition. Tập lớn nhất có 4 partition (Delivery), nên cần tối thiểu 4 test case. 24 là số tổ hợp đầy đủ (3 × 2 × 4)."
  },
  {
    id: "4-06", ch: 4, lo: "FL-4.2.1", k: "K3",
    q: "An input field accepts an age as a whole number. Ages from 18 to 65 are valid; all other values are rejected.\n\nWhich set of test inputs covers all equivalence partitions, valid and invalid?",
    opts: [
      "10, 40, 70",
      "18, 40, 65",
      "17, 18, 19",
      "0, 17, 66"
    ],
    a: 0,
    exp: "Mục 4.2.1: có 3 partition: nhỏ hơn 18 (invalid), 18–65 (valid), lớn hơn 65 (invalid). {10, 40, 70} phủ cả 3. {18, 40, 65} chỉ phủ partition valid; {17, 18, 19} thiếu partition lớn hơn 65; {0, 17, 66} thiếu partition valid."
  },
  {
    id: "4-07", ch: 4, lo: "FL-4.2.2", k: "K3",
    q: "A quantity field accepts whole numbers from 1 to 100 (inclusive). Using 2-value boundary value analysis, which set of test inputs achieves 100% coverage?",
    opts: [
      "0, 1, 100, 101",
      "1, 2, 99, 100",
      "0, 1, 2, 99, 100, 101",
      "1, 50, 100"
    ],
    a: 0,
    exp: "Mục 4.2.2: với 2-value BVA, mỗi boundary value có hai coverage item: chính boundary value đó và giá trị kề gần nhất thuộc partition liền kề. Với biên 1 là {1, 0}; với biên 100 là {100, 101}. Tập {0, 1, 2, 99, 100, 101} là của 3-value BVA."
  },
  {
    id: "4-08", ch: 4, lo: "FL-4.2.2", k: "K3",
    q: "A password must be between 8 and 20 characters long (inclusive). Using 3-value boundary value analysis on the password length, which set of lengths achieves 100% coverage?",
    opts: [
      "7, 8, 9, 19, 20, 21",
      "7, 8, 20, 21",
      "8, 9, 19, 20",
      "8, 14, 20"
    ],
    a: 0,
    exp: "Mục 4.2.2: với 3-value BVA, mỗi boundary value có ba coverage item: boundary value và hai giá trị kề hai bên. Với biên 8 là {7, 8, 9}; với biên 20 là {19, 20, 21}. Tập {7, 8, 20, 21} là của 2-value BVA."
  },
  {
    id: "4-09", ch: 4, lo: "FL-4.2.2", k: "K3",
    q: "A thermostat accepts a target temperature as a whole number from 15 to 25 (inclusive). The team applies 2-value boundary value analysis. Tests were executed with the inputs 14, 15, 20 and 26. What boundary value coverage was achieved?",
    opts: [
      "75%",
      "50%",
      "80%",
      "100%"
    ],
    a: 0,
    exp: "Mục 4.2.2: coverage item của 2-value BVA là 14, 15, 25, 26. Các test đã thực thi 14, 15 và 26; giá trị 20 không phải coverage item. Coverage = 3/4 = 75% (thiếu 25)."
  },
  {
    id: "4-10", ch: 4, lo: "FL-4.2.2", k: "K3",
    q: "A specification states that an action is performed when x ≤ 10 (x is a whole number). The decision is incorrectly implemented as 'if (x = 10)'. Which test input reveals this defect?",
    opts: [
      "x = 9",
      "x = 10",
      "x = 11",
      "x = 12"
    ],
    a: 0,
    exp: "Mục 4.2.2: đây là ví dụ trong syllabus. Với x = 10 và x = 11 (test data của 2-value BVA), kết quả thực tế trùng kết quả mong đợi nên không phát hiện được defect. Với x = 9 (có được từ 3-value BVA), mong đợi hành động được thực hiện nhưng thực tế thì không, nên defect bị phát hiện."
  },
  {
    id: "4-11", ch: 4, lo: "FL-4.2.3", k: "K3",
    q: "Consider the following decision table for an online shop:",
    pre: "                   R1   R2   R3   R4\nConditions\n  Member?           T    T    F    F\n  Order > $50?      T    F    T    F\nActions\n  Free shipping     X    X    X    -\n  10% discount      X    -    -    -",
    post: "The following test cases were executed:\nTC1: member, order of $30\nTC2: member, order of $45\nTC3: non-member, order of $80\n\nWhat decision table coverage was achieved?",
    opts: [
      "50%",
      "75%",
      "100%",
      "25%"
    ],
    a: 0,
    exp: "Mục 4.2.3: coverage item là các cột chứa tổ hợp điều kiện khả thi; coverage = số cột được thực thi chia cho tổng số cột khả thi. TC1 và TC2 cùng thực thi R2, TC3 thực thi R3. Phủ 2/4 cột = 50%."
  },
  {
    id: "4-12", ch: 4, lo: "FL-4.2.3", k: "K3",
    q: "Consider the following decision table for approving a service request ('–' means the value of the condition is irrelevant):",
    pre: "                          R1   R2   R3   R4\nConditions\n  Age >= 18?               F    T    T    T\n  Has valid ID?            -    F    T    T\n  Account in good standing? -   -    F    T\nActions\n  Reject                   X    -    -    -\n  Request ID               -    X    -    -\n  Refer to manager         -    -    X    -\n  Approve                  -    -    -    X",
    post: "Existing test cases:\nTC1: age 16, valid ID, good standing\nTC2: age 30, valid ID, good standing\nTC3: age 45, no valid ID, good standing\n\nWhich additional test case is needed to achieve 100% decision table coverage?",
    opts: [
      "Age 25, valid ID, account not in good standing",
      "Age 17, no valid ID, account not in good standing",
      "Age 18, no valid ID, account not in good standing",
      "Age 60, valid ID, account in good standing"
    ],
    a: 0,
    exp: "Mục 4.2.3: TC1 thực thi R1, TC2 thực thi R4, TC3 thực thi R2. Còn thiếu R3 (age ≥ 18, có valid ID, account không in good standing). Các lựa chọn khác lần lượt rơi vào R1, R2 và R4, là các cột đã được phủ."
  },
  {
    id: "4-13", ch: 4, lo: "FL-4.2.3", k: "K2",
    q: "In the notation for decision tables described in the syllabus, what does 'N/A' mean for a condition?",
    opts: [
      "The condition is infeasible for the given rule",
      "The value of the condition is irrelevant for the action outcome",
      "The condition is satisfied",
      "The action should occur"
    ],
    a: 0,
    exp: "Mục 4.2.3: với điều kiện, 'T' nghĩa là điều kiện thỏa mãn, 'F' là không thỏa mãn, '–' là giá trị của điều kiện không liên quan đến kết quả action, 'N/A' là điều kiện không khả thi với rule đó. Với action, 'X' nghĩa là action phải xảy ra."
  },
  {
    id: "4-14", ch: 4, lo: "FL-4.2.4", k: "K3",
    q: "A media player has four states and the following valid transitions:",
    pre: "OFF      --power-->  STANDBY\nSTANDBY  --play--->  PLAYING\nPLAYING  --pause-->  PAUSED\nPAUSED   --play--->  PLAYING\nPLAYING  --stop--->  STANDBY\nPAUSED   --stop--->  STANDBY\nSTANDBY  --power-->  OFF",
    post: "One test case starts in OFF and applies the events: power, play, pause, play, stop, power.\n\nWhich coverage does this single test case achieve?",
    opts: [
      "100% all states coverage, but less than 100% valid transitions coverage",
      "100% all states coverage and 100% valid transitions coverage",
      "Less than 100% all states coverage, but 100% valid transitions coverage",
      "Less than 100% all states coverage and less than 100% valid transitions coverage"
    ],
    a: 0,
    exp: "Mục 4.2.4: test case đi qua OFF, STANDBY, PLAYING, PAUSED, PLAYING, STANDBY, OFF nên thăm cả 4 state (100% all states coverage). Nó thực thi 6 trong 7 valid transition; transition PAUSED --stop--> STANDBY chưa được thực thi nên valid transitions coverage chưa đạt 100%."
  },
  {
    id: "4-15", ch: 4, lo: "FL-4.2.4", k: "K3",
    q: "A door has three states (Open, Closed, Locked) and four events (close, open, lock, unlock). The valid transitions are:",
    pre: "Open    --close-->   Closed\nClosed  --open--->   Open\nClosed  --lock--->   Locked\nLocked  --unlock-->  Closed",
    post: "In the state table for this model, how many invalid transitions are there?",
    opts: [
      "8",
      "4",
      "12",
      "9"
    ],
    a: 0,
    exp: "Mục 4.2.4: state table có 3 state × 4 event = 12 ô. Có 4 ô là valid transition, nên 12 − 4 = 8 invalid transition. All transitions coverage yêu cầu thực thi mọi valid transition và thử thực thi các invalid transition."
  },
  {
    id: "4-16", ch: 4, lo: "FL-4.2.4", k: "K3",
    q: "A door has three states (Open, Closed, Locked) and four events (close, open, lock, unlock). The valid transitions are:",
    pre: "Open    --close-->   Closed\nClosed  --open--->   Open\nClosed  --lock--->   Locked\nLocked  --unlock-->  Closed",
    post: "Each test case starts in the state Open. Which sequence of events attempts an invalid transition?",
    opts: [
      "close, lock, open",
      "close, lock, unlock, open",
      "close, open, close, lock",
      "close, lock, unlock, lock"
    ],
    a: 0,
    exp: "Mục 4.2.4: với 'close, lock, open', sau close và lock hệ thống ở state Locked; event 'open' từ Locked không có trong danh sách valid transition nên đây là invalid transition. Ba chuỗi còn lại chỉ gồm valid transition."
  },
  {
    id: "4-17", ch: 4, lo: "FL-4.2.4", k: "K2",
    q: "Which statement about coverage criteria for state transition testing is correct?",
    opts: [
      "Achieving full valid transitions coverage guarantees full all states coverage",
      "Achieving full all states coverage guarantees full valid transitions coverage",
      "All states coverage is stronger than valid transitions coverage",
      "Achieving full valid transitions coverage guarantees full all transitions coverage"
    ],
    a: 0,
    exp: "Mục 4.2.4: all states coverage yếu hơn valid transitions coverage vì thường có thể đạt được mà không cần thực thi mọi transition. Đạt đầy đủ valid transitions coverage (0-switch coverage) bảo đảm đầy đủ all states coverage. Đạt đầy đủ all transitions coverage bảo đảm cả hai tiêu chí kia."
  },
  {
    id: "4-18", ch: 4, lo: "FL-4.3.1", k: "K2",
    q: "A component contains 10 executable statements. The executed test cases exercise 8 of them. What statement coverage has been achieved?",
    opts: [
      "80%",
      "20%",
      "100%",
      "8%"
    ],
    a: 0,
    exp: "Mục 4.3.1: statement coverage = số statement được test case thực thi chia cho tổng số executable statement trong code, tính theo phần trăm. 8/10 = 80%."
  },
  {
    id: "4-19", ch: 4, lo: "FL-4.3.1", k: "K2",
    q: "Which statement about 100% statement coverage is correct?",
    opts: [
      "It ensures that all executable statements have been exercised at least once, but it does not ensure that all the decision logic has been tested",
      "It ensures that all decision logic has been tested",
      "It ensures that every defect in the code has been detected",
      "It ensures that 100% branch coverage has been achieved"
    ],
    a: 0,
    exp: "Mục 4.3.1: khi đạt 100% statement coverage, mọi executable statement đã được thực thi ít nhất một lần. Tuy nhiên nó không phát hiện được mọi defect (ví dụ defect phụ thuộc dữ liệu) và không bảo đảm mọi decision logic đã được kiểm thử, vì có thể chưa thực thi hết các branch."
  },
  {
    id: "4-20", ch: 4, lo: "FL-4.3.2", k: "K2",
    q: "Consider the following pseudocode:",
    pre: "1  read x\n2  if x > 0 then\n3     print \"positive\"\n4  endif\n5  print \"done\"",
    post: "A single test case is executed with x = 5. Which statement is correct?",
    opts: [
      "100% statement coverage is achieved, but 100% branch coverage is not achieved",
      "100% statement coverage and 100% branch coverage are achieved",
      "100% branch coverage is achieved, but 100% statement coverage is not achieved",
      "Neither 100% statement coverage nor 100% branch coverage is achieved"
    ],
    a: 0,
    exp: "Mục 4.3.1 và 4.3.2: với x = 5, mọi statement đều được thực thi (100% statement coverage). Nhánh ứng với kết quả 'false' của decision 'x > 0' chưa được thực thi nên chưa đạt 100% branch coverage. Cần thêm một test với x ≤ 0."
  },
  {
    id: "4-21", ch: 4, lo: "FL-4.3.2", k: "K2",
    q: "Which statement about the relationship between branch coverage and statement coverage is correct?",
    opts: [
      "Any set of test cases achieving 100% branch coverage also achieves 100% statement coverage, but not vice versa",
      "Any set of test cases achieving 100% statement coverage also achieves 100% branch coverage",
      "The two criteria are always equivalent",
      "Neither criterion says anything about the other"
    ],
    a: 0,
    exp: "Mục 4.3.2: branch coverage subsumes statement coverage. Bất kỳ tập test case nào đạt 100% branch coverage cũng đạt 100% statement coverage, nhưng chiều ngược lại không đúng."
  },
  {
    id: "4-22", ch: 4, lo: "FL-4.3.3", k: "K2",
    q: "Which of the following describes a strength of white-box testing?",
    opts: [
      "The entire software implementation is taken into account during testing, which facilitates defect detection even when the software specification is vague, outdated or incomplete",
      "It detects defects resulting from requirements that the software does not implement",
      "It can be applied without any access to the code or design",
      "It does not require any coverage measurement"
    ],
    a: 0,
    exp: "Mục 4.3.3: điểm mạnh cơ bản của white-box là toàn bộ phần cài đặt được xét đến khi kiểm thử, giúp phát hiện defect ngay cả khi specification mơ hồ, lỗi thời hoặc không đầy đủ. Điểm yếu tương ứng: nếu phần mềm không cài đặt một yêu cầu nào đó, white-box testing có thể không phát hiện được defect do thiếu sót (omission)."
  },
  {
    id: "4-23", ch: 4, lo: "FL-4.4.1", k: "K2",
    q: "A tester designs tests by anticipating likely defects based on how the application has worked in the past, the types of errors the developers tend to make, and the failures that have occurred in similar applications. Which test technique is this?",
    opts: [
      "Error guessing",
      "Exploratory testing",
      "Checklist-based testing",
      "Equivalence partitioning"
    ],
    a: 0,
    exp: "Mục 4.4.1: error guessing dùng để dự đoán error, defect và failure dựa trên hiểu biết của tester, gồm cách ứng dụng đã hoạt động trước đây, loại error mà developer hay mắc và loại defect sinh ra từ đó, loại failure đã xảy ra ở các ứng dụng tương tự."
  },
  {
    id: "4-24", ch: 4, lo: "FL-4.4.2", k: "K2",
    q: "Which statement describes exploratory testing?",
    opts: [
      "Tests are simultaneously designed, executed and evaluated while the tester learns about the test object",
      "All tests are designed and documented in detail before test execution starts",
      "Tests are derived only from the internal structure of the code",
      "Tests are executed only by automated scripts"
    ],
    a: 0,
    exp: "Mục 4.4.2: trong exploratory testing, test được thiết kế, thực thi và đánh giá đồng thời trong khi tester tìm hiểu về test object. Kỹ thuật này hữu ích khi specification ít hoặc không đầy đủ, hoặc khi chịu áp lực thời gian lớn."
  },
  {
    id: "4-25", ch: 4, lo: "FL-4.4.2", k: "K2",
    q: "In session-based exploratory testing, what guides the testing within the defined time-box?",
    opts: [
      "A test charter containing test objectives",
      "A complete set of detailed test procedures",
      "A full decision table",
      "A test completion report"
    ],
    a: 0,
    exp: "Mục 4.4.2: trong session-based testing, exploratory testing được thực hiện trong một time-box xác định. Tester dùng test charter chứa test objectives để định hướng việc kiểm thử. Sau test session thường có buổi debriefing."
  },
  {
    id: "4-26", ch: 4, lo: "FL-4.4.3", k: "K2",
    q: "Which statement about checklist-based testing is correct?",
    opts: [
      "Checklists should not contain items that can be checked automatically, items better suited as entry or exit criteria, or items that are too general",
      "Checklists should never be updated once they have been created",
      "High-level checklists increase repeatability and reduce coverage",
      "Checklists can be created only from the source code"
    ],
    a: 0,
    exp: "Mục 4.4.3: checklist không nên chứa các mục có thể kiểm tra tự động, các mục phù hợp hơn làm entry/exit criteria, hoặc các mục quá chung chung. Checklist nên được cập nhật thường xuyên dựa trên phân tích defect. Checklist ở mức cao có thể làm tăng coverage nhưng giảm repeatability."
  },
  {
    id: "4-27", ch: 4, lo: "FL-4.5.1", k: "K2",
    q: "What do the '3 C's' of a user story stand for?",
    opts: [
      "Card, Conversation, Confirmation",
      "Code, Compile, Commit",
      "Condition, Coverage, Criteria",
      "Customer, Contract, Cost"
    ],
    a: 0,
    exp: "Mục 4.5.1: user story có ba khía cạnh then chốt gọi là '3 C's': Card (phương tiện mô tả user story), Conversation (giải thích phần mềm sẽ được dùng thế nào), Confirmation (acceptance criteria)."
  },
  {
    id: "4-28", ch: 4, lo: "FL-4.5.2", k: "K2",
    q: "Which of the following are the two most common formats for writing acceptance criteria?",
    opts: [
      "Scenario-oriented (e.g., Given/When/Then) and rule-oriented (e.g., bullet point verification list or tabulated input-output mapping)",
      "State-oriented and transition-oriented",
      "Statement-oriented and branch-oriented",
      "Card-oriented and conversation-oriented"
    ],
    a: 0,
    exp: "Mục 4.5.2: hai định dạng phổ biến nhất là scenario-oriented (ví dụ Given/When/Then dùng trong BDD) và rule-oriented (ví dụ danh sách kiểm tra dạng gạch đầu dòng, hoặc bảng ánh xạ input-output)."
  },
  {
    id: "4-29", ch: 4, lo: "FL-4.5.3", k: "K3",
    q: "A team applies ATDD to the following user story:\n\nAs a registered customer, I want to reset my password through an email link, so that I can regain access to my account.\n\nAcceptance criteria:\n1. The reset link is sent to the registered email address.\n2. The reset link expires after 30 minutes.\n3. The new password must be at least 8 characters long.\n\nWhich test case should typically be written FIRST?",
    opts: [
      "The customer requests a reset, opens the link after 5 minutes and sets a 10-character password; the password is changed",
      "The customer opens the link after 45 minutes; the link is rejected as expired",
      "The customer sets a 5-character password; the password is rejected",
      "1000 customers request a reset at the same time; each email is sent within 10 seconds"
    ],
    a: 0,
    exp: "Mục 4.5.3: các test case đầu tiên thường là positive, xác nhận hành vi đúng khi không có exception hay error condition. Sau positive test case mới đến negative testing, cuối cùng là các non-functional quality characteristics."
  },
  {
    id: "4-30", ch: 4, lo: "FL-4.5.3", k: "K3",
    q: "A team applies ATDD to the following user story:\n\nAs a library member, I want to renew a borrowed book online, so that I can keep it longer.\n\nAcceptance criteria:\n1. A book can be renewed at most twice.\n2. A book reserved by another member cannot be renewed.\n3. Each renewal extends the due date by 14 days.\n\nWhich test case should NOT be written for this user story?",
    opts: [
      "A member pays an overdue fine by credit card; the fine is cleared",
      "A member renews a book for the first time; the due date is extended by 14 days",
      "A member tries to renew a book for the third time; the renewal is refused",
      "A member tries to renew a book reserved by another member; the renewal is refused"
    ],
    a: 0,
    exp: "Mục 4.5.3: test case phải bao phủ mọi đặc tính của user story và không được vượt ra ngoài story. Việc thanh toán tiền phạt không thuộc user story này. Ba test case còn lại tương ứng với các acceptance criteria."
  },

  // ───────────── Chương 5: Managing the Test Activities ─────────────
  {
    id: "5-01", ch: 5, lo: "FL-5.1.1", k: "K2",
    q: "Which of the following is a purpose of a test plan?",
    opts: [
      "It documents the means and schedule for achieving test objectives and serves as a means of communication with team members and other stakeholders",
      "It records the steps needed to reproduce each failure",
      "It lists the actual results of each executed test case",
      "It replaces the test policy and the test strategy of the organization"
    ],
    a: 0,
    exp: "Mục 5.1.1: test plan ghi lại phương tiện và lịch trình để đạt test objectives, giúp bảo đảm các hoạt động test đáp ứng tiêu chí đã đặt ra, là phương tiện giao tiếp với thành viên nhóm và stakeholders, và cho thấy testing tuân theo test policy và test strategy hiện có (hoặc giải thích vì sao lệch)."
  },
  {
    id: "5-02", ch: 5, lo: "FL-5.1.2", k: "K1",
    q: "Which of the following is a tester's contribution to ITERATION planning (rather than release planning)?",
    opts: [
      "Breaking down user stories into tasks, particularly testing tasks, and estimating the test effort for all testing tasks",
      "Participating in writing testable user stories and acceptance criteria for the product backlog",
      "Determining the test approach and planning the testing for the release",
      "Participating in project and quality risk analyses"
    ],
    a: 0,
    exp: "Mục 5.1.2: trong iteration planning, tester tham gia detailed risk analysis của user stories, xác định testability của user stories, chia user stories thành tasks (đặc biệt là testing tasks), ước lượng test effort cho mọi testing task, xác định và tinh chỉnh các khía cạnh functional và non-functional của test object. Ba lựa chọn còn lại thuộc release planning."
  },
  {
    id: "5-03", ch: 5, lo: "FL-5.1.3", k: "K2",
    q: "Which of the following is a typical ENTRY criterion?",
    opts: [
      "All smoke tests have passed",
      "The planned tests have been executed",
      "The achieved level of coverage has been reached",
      "All defects found have been reported"
    ],
    a: 0,
    exp: "Mục 5.1.3: entry criteria điển hình gồm tính sẵn có của nguồn lực, tính sẵn có của testware và mức chất lượng ban đầu của test object (ví dụ mọi smoke test đã pass). Ba lựa chọn còn lại là exit criteria."
  },
  {
    id: "5-04", ch: 5, lo: "FL-5.1.3", k: "K2",
    q: "In Agile software development, what are the entry criteria that a user story must fulfill to start the development and/or testing activities called?",
    opts: [
      "Definition of Ready",
      "Definition of Done",
      "Acceptance criteria",
      "Test charter"
    ],
    a: 0,
    exp: "Mục 5.1.3: trong Agile, exit criteria thường được gọi là Definition of Done; entry criteria mà một user story phải đáp ứng để bắt đầu hoạt động phát triển và/hoặc kiểm thử được gọi là Definition of Ready."
  },
  {
    id: "5-05", ch: 5, lo: "FL-5.1.4", k: "K3",
    q: "In previous projects of an organization, the development-to-test effort ratio was 5:2. In the current project, the development effort is expected to be 450 person-days. Using estimation based on ratios, what is the estimated test effort?",
    opts: [
      "180 person-days",
      "90 person-days",
      "225 person-days",
      "1125 person-days"
    ],
    a: 0,
    exp: "Mục 5.1.4, estimation based on ratios: tỉ lệ development:test là 5:2, nên test effort = 450 × 2 / 5 = 180 person-days."
  },
  {
    id: "5-06", ch: 5, lo: "FL-5.1.4", k: "K3",
    q: "A team uses extrapolation to estimate the test effort of the next iteration as the average of the last three iterations. The test effort in the last three iterations was 30, 36 and 42 person-hours. What is the estimate for the next iteration?",
    opts: [
      "36 person-hours",
      "42 person-hours",
      "48 person-hours",
      "108 person-hours"
    ],
    a: 0,
    exp: "Mục 5.1.4, extrapolation: nhóm có thể ngoại suy test effort của iteration sắp tới bằng giá trị trung bình của ba iteration gần nhất. (30 + 36 + 42) / 3 = 36 person-hours."
  },
  {
    id: "5-07", ch: 5, lo: "FL-5.1.4", k: "K3",
    q: "Using three-point estimation, experts give the following estimates for a test task: most optimistic (a) = 6 person-hours, most likely (m) = 9 person-hours, most pessimistic (b) = 18 person-hours. What are the final estimate (E) and the standard deviation (SD)?",
    opts: [
      "E = 10, SD = 2",
      "E = 11, SD = 2",
      "E = 10, SD = 4",
      "E = 9, SD = 3"
    ],
    a: 0,
    exp: "Mục 5.1.4, three-point estimation: E = (a + 4×m + b) / 6 = (6 + 36 + 18) / 6 = 10. SD = (b − a) / 6 = (18 − 6) / 6 = 2. Kết quả là 10 ± 2 person-hours."
  },
  {
    id: "5-08", ch: 5, lo: "FL-5.1.4", k: "K2",
    q: "Each expert estimates the effort in isolation. The results are collected, and if there are deviations that are out of the range of the agreed boundaries, the experts discuss their estimates. Each expert then makes a new estimate in isolation, and this is repeated until a consensus is reached. Which estimation technique is this?",
    opts: [
      "Wideband Delphi",
      "Estimation based on ratios",
      "Extrapolation",
      "Three-point estimation"
    ],
    a: 0,
    exp: "Mục 5.1.4: Wideband Delphi là kỹ thuật lặp, dựa trên ý kiến chuyên gia. Mỗi chuyên gia ước lượng độc lập; nếu có sai lệch ngoài giới hạn đã thỏa thuận thì thảo luận rồi ước lượng lại độc lập, lặp đến khi đạt đồng thuận. Planning Poker là một biến thể của Wideband Delphi."
  },
  {
    id: "5-09", ch: 5, lo: "FL-5.1.5", k: "K3",
    q: "The following test cases have priorities (1 = highest) and dependencies:",
    pre: "Test case   Priority   Depends on\nTC1         2          -\nTC2         1          TC3\nTC3         3          -\nTC4         1          -\nTC5         2          TC1",
    post: "Which test execution order best follows the priorities while respecting the dependencies?",
    opts: [
      "TC4, TC3, TC2, TC1, TC5",
      "TC2, TC4, TC1, TC5, TC3",
      "TC4, TC2, TC1, TC5, TC3",
      "TC3, TC1, TC4, TC2, TC5"
    ],
    a: 0,
    exp: "Mục 5.1.5: nếu test case ưu tiên cao phụ thuộc vào test case ưu tiên thấp hơn thì test case ưu tiên thấp hơn phải chạy trước. TC4 (ưu tiên 1, không phụ thuộc) chạy đầu; TC2 (ưu tiên 1) cần TC3 nên TC3 rồi TC2; sau đó các test ưu tiên 2: TC1 rồi TC5 (TC5 phụ thuộc TC1)."
  },
  {
    id: "5-10", ch: 5, lo: "FL-5.1.5", k: "K3",
    q: "Four test cases cover the following requirements:",
    pre: "TC1: R1, R2, R3, R4, R5, R6\nTC2: R1, R2, R3, R7\nTC3: R7, R8, R9\nTC4: R5, R6, R10",
    post: "Using additional coverage prioritization, in which order should the test cases be executed?",
    opts: [
      "TC1, TC3, TC4, TC2",
      "TC1, TC2, TC3, TC4",
      "TC3, TC4, TC2, TC1",
      "TC2, TC1, TC3, TC4"
    ],
    a: 0,
    exp: "Mục 5.1.5: với additional coverage prioritization, test case đạt coverage cao nhất chạy trước; mỗi test case tiếp theo là test case đạt coverage bổ sung cao nhất. TC1 phủ 6 requirement. Sau đó TC3 thêm 3 (R7, R8, R9), TC2 chỉ thêm 1 (R7), TC4 thêm 1 (R10). Tiếp theo TC4 thêm R10, còn TC2 không thêm gì."
  },
  {
    id: "5-11", ch: 5, lo: "FL-5.1.6", k: "K1",
    q: "Which statement about the test pyramid is correct?",
    opts: [
      "Tests in the bottom layer are small, isolated and fast, and check a small piece of functionality, so usually a lot of them are needed",
      "Tests in the top layer are small, isolated and fast, so usually a lot of them are needed",
      "The higher the layer, the higher the test isolation and the lower the test execution time",
      "All layers should contain the same number of tests"
    ],
    a: 0,
    exp: "Mục 5.1.6: tầng càng cao thì test granularity càng thấp, test isolation càng thấp và thời gian thực thi càng cao. Test ở tầng đáy nhỏ, cô lập, nhanh và kiểm tra một phần nhỏ chức năng nên thường cần nhiều. Tầng đỉnh là các test phức tạp, mức cao, end-to-end, chậm hơn, nên thường chỉ cần ít."
  },
  {
    id: "5-12", ch: 5, lo: "FL-5.1.7", k: "K2",
    q: "Which testing quadrant contains exploratory testing, usability testing and user acceptance testing?",
    opts: [
      "Quadrant Q3 (business facing, critique the product)",
      "Quadrant Q1 (technology facing, support the team)",
      "Quadrant Q2 (business facing, support the team)",
      "Quadrant Q4 (technology facing, critique the product)"
    ],
    a: 0,
    exp: "Mục 5.1.7: Q3 (business facing, critique the product) chứa exploratory testing, usability testing, user acceptance testing; các test này hướng người dùng và thường là manual. Q1 chứa component và component integration tests; Q2 chứa functional tests, examples, user story tests; Q4 chứa smoke tests và non-functional tests (trừ usability tests)."
  },
  {
    id: "5-13", ch: 5, lo: "FL-5.2.1", k: "K1",
    q: "Which two factors determine the risk level?",
    opts: [
      "Risk likelihood and risk impact",
      "Risk identification and risk assessment",
      "Risk mitigation and risk monitoring",
      "Project risk and product risk"
    ],
    a: 0,
    exp: "Mục 5.2.1: risk được đặc trưng bởi hai yếu tố: risk likelihood (xác suất rủi ro xảy ra) và risk impact (hậu quả khi xảy ra). Hai yếu tố này thể hiện risk level."
  },
  {
    id: "5-14", ch: 5, lo: "FL-5.2.2", k: "K2",
    q: "Which of the following is a PRODUCT risk?",
    opts: [
      "The response time of the search function may be inadequate",
      "A key tester may leave the company during the project",
      "The third-party supplier may fail to deliver a component on time",
      "The test effort may have been estimated inaccurately"
    ],
    a: 0,
    exp: "Mục 5.2.2: product risk liên quan đến các đặc tính chất lượng của sản phẩm, ví dụ thiếu hoặc sai chức năng, tính toán sai, thời gian phản hồi không đạt, trải nghiệm người dùng kém, lỗ hổng bảo mật. Ba lựa chọn còn lại là project risk (people issues, supplier issues, organizational issues)."
  },
  {
    id: "5-15", ch: 5, lo: "FL-5.2.3", k: "K2",
    q: "How can the results of product risk analysis influence testing?",
    opts: [
      "They can be used to determine the scope of testing, the test levels and test types, the test techniques and the coverage to be achieved",
      "They remove the need for regression testing",
      "They guarantee that all high-risk defects will be found",
      "They determine the salaries of the test team"
    ],
    a: 0,
    exp: "Mục 5.2.3: product risk analysis có thể ảnh hưởng đến mức độ kỹ lưỡng và phạm vi kiểm thử: xác định scope of testing, test levels và test types, test techniques và coverage cần đạt, ước lượng test effort cho từng task, ưu tiên testing để tìm sớm các defect nghiêm trọng, xác định có cần hoạt động bổ sung ngoài testing để giảm rủi ro hay không."
  },
  {
    id: "5-16", ch: 5, lo: "FL-5.2.4", k: "K2",
    q: "Which of the following is an action that can be taken to mitigate product risks by testing?",
    opts: [
      "Selecting testers with the right level of experience and skills, suitable for the given risk type",
      "Transferring the risk to a third party",
      "Accepting the risk without further action",
      "Removing the risk from the risk register"
    ],
    a: 0,
    exp: "Mục 5.2.4: các hành động giảm thiểu product risk bằng testing gồm chọn tester có kinh nghiệm và kỹ năng phù hợp, áp dụng mức độc lập phù hợp, thực hiện review và static analysis, áp dụng test techniques và coverage level phù hợp, áp dụng test types phù hợp, thực hiện dynamic testing gồm cả regression testing. Risk transfer và risk acceptance là các lựa chọn ứng phó khác."
  },
  {
    id: "5-17", ch: 5, lo: "FL-5.3.1", k: "K1",
    q: "Which of the following is a defect metric?",
    opts: [
      "Defect density",
      "Requirements coverage",
      "Test environment preparation progress",
      "Cost of testing"
    ],
    a: 0,
    exp: "Mục 5.3.1: defect metrics gồm số lượng và mức ưu tiên của defect tìm thấy/đã sửa, defect density, defect detection percentage. Requirements coverage là coverage metric; test environment preparation progress là test progress metric; cost of testing là cost metric."
  },
  {
    id: "5-18", ch: 5, lo: "FL-5.3.2", k: "K2",
    q: "Which of the following is typically included in a test COMPLETION report but not in a test progress report?",
    opts: [
      "Lessons learned that are relevant to the testing",
      "Testing planned for the next period",
      "New and changed risks within the testing period",
      "Impediments for testing and their workarounds"
    ],
    a: 0,
    exp: "Mục 5.3.2: test completion report thường gồm test summary, đánh giá testing và chất lượng sản phẩm so với test plan ban đầu, các sai lệch so với test plan, impediments và workarounds, test metrics, unmitigated risks và defect chưa sửa, lessons learned. 'Testing planned for the next period' và 'new and changed risks within the testing period' thuộc test progress report; impediments có ở cả hai."
  },
  {
    id: "5-19", ch: 5, lo: "FL-5.3.3", k: "K2",
    q: "A test team is distributed over several countries and time zones. According to the syllabus, which statement about communicating the status of testing applies?",
    opts: [
      "More formal communication may be more appropriate, because direct face-to-face communication is not always possible",
      "Only verbal communication should be used",
      "Dashboards must not be used for distributed teams",
      "The status of testing does not need to be communicated"
    ],
    a: 0,
    exp: "Mục 5.3.3: giao tiếp chính thức hơn có thể phù hợp hơn với các nhóm phân tán, nơi không phải lúc nào cũng giao tiếp trực tiếp được do khoảng cách địa lý hoặc chênh lệch múi giờ. Các lựa chọn giao tiếp gồm verbal communication, dashboards, electronic communication channels, online documentation, formal test reports."
  },
  {
    id: "5-20", ch: 5, lo: "FL-5.4.1", k: "K2",
    q: "How does configuration management support testing?",
    opts: [
      "It ensures that all configuration items, including test items, are uniquely identified, version controlled, tracked for changes and related to other configuration items so that traceability can be maintained",
      "It designs the test cases needed to reach the required coverage",
      "It estimates the test effort for each iteration",
      "It decides which defects must be fixed before the release"
    ],
    a: 0,
    exp: "Mục 5.4: để hỗ trợ testing, configuration management bảo đảm mọi configuration item, gồm cả test item, được định danh duy nhất, quản lý phiên bản, theo dõi thay đổi và liên kết với các configuration item khác để duy trì traceability; và mọi tài liệu, software item được tham chiếu rõ ràng trong test documentation."
  },
  {
    id: "5-21", ch: 5, lo: "FL-5.5.1", k: "K3",
    q: "A tester submits the following defect report:",
    pre: "ID:           DR-0412\nTitle:        Checkout fails after clicking 'Pay'\nDate/Author:  12 January, test team (tester)\nTest object:  WebShop v2.3, build 118, staging environment\nSteps:        1. Add one item to the cart\n              2. Go to checkout\n              3. Click 'Pay'\nActual result: An 'Error 500' page is displayed\nSeverity:     High\nPriority:     High\nStatus:       Open",
    post: "Which important information is MISSING from this defect report?",
    opts: [
      "The expected result",
      "The identification of the test object and test environment",
      "The severity of the defect",
      "The steps that detect the anomaly"
    ],
    a: 0,
    exp: "Mục 5.5: defect report thường gồm unique identifier, title, ngày và author, test object và test environment, context, mô tả failure kèm các bước tái hiện, expected results và actual results, severity, priority, status, references. Báo cáo này không có expected result."
  },
  {
    id: "5-22", ch: 5, lo: "FL-5.5.1", k: "K3",
    q: "A tester submits the following defect report:",
    pre: "ID:            DR-0733\nTitle:         Monthly report shows wrong total\nDate/Author:   3 March, tester\nSteps:         1. Log in as accountant\n               2. Open 'Monthly report' for February\nExpected result: Total = 12,450.00\nActual result:   Total = 12,405.00\nSeverity:      Medium\nPriority:      Medium\nStatus:        Open",
    post: "Which important information is MISSING from this defect report?",
    opts: [
      "The identification of the test object and test environment",
      "The expected result and the actual result",
      "The title with a short summary of the anomaly",
      "The status of the defect"
    ],
    a: 0,
    exp: "Mục 5.5: defect report cần có identification of the test object and test environment. Báo cáo này có title, steps, expected và actual results, severity, priority, status nhưng không nêu test object (phiên bản) và test environment."
  },
  {
    id: "5-23", ch: 5, lo: "FL-5.5.1", k: "K2",
    q: "Which of the following is a typical objective of a defect report?",
    opts: [
      "Providing those responsible for handling and resolving reported defects with sufficient information to resolve the issue",
      "Identifying the developer who should be blamed for the defect",
      "Replacing the test completion report",
      "Proving that the test object has no remaining defects"
    ],
    a: 0,
    exp: "Mục 5.5: mục tiêu điển hình của defect report là cung cấp đủ thông tin cho người xử lý và giải quyết defect, cung cấp phương tiện theo dõi chất lượng work product, và cung cấp ý tưởng cải tiến quy trình phát triển và kiểm thử."
  },

  // ───────────── Chương 6: Test Tools ─────────────
  {
    id: "6-01", ch: 6, lo: "FL-6.1.1", k: "K2",
    q: "Which type of tool supports the tester in performing reviews and static analysis?",
    opts: [
      "Static testing tools",
      "Test execution and coverage tools",
      "DevOps tools",
      "Collaboration tools"
    ],
    a: 0,
    exp: "Mục 6.1: static testing tools hỗ trợ tester thực hiện review và static analysis. Test execution and coverage tools hỗ trợ automated test execution và coverage measurement."
  },
  {
    id: "6-02", ch: 6, lo: "FL-6.1.1", k: "K2",
    q: "Virtual machines and containerization tools are examples of which type of tool support for testing?",
    opts: [
      "Tools supporting scalability and deployment standardization",
      "Test design and implementation tools",
      "Non-functional testing tools",
      "Test management tools"
    ],
    a: 0,
    exp: "Mục 6.1: tools supporting scalability and deployment standardization gồm ví dụ như virtual machines và containerization tools."
  },
  {
    id: "6-03", ch: 6, lo: "FL-6.1.1", k: "K2",
    q: "Which type of tool supports the DevOps delivery pipeline, workflow tracking, automated build process(es) and CI/CD?",
    opts: [
      "DevOps tools",
      "Static testing tools",
      "Test design and implementation tools",
      "Collaboration tools"
    ],
    a: 0,
    exp: "Mục 6.1: DevOps tools hỗ trợ DevOps delivery pipeline, workflow tracking, automated build process(es), CI/CD."
  },
  {
    id: "6-04", ch: 6, lo: "FL-6.2.1", k: "K1",
    q: "Which of the following is a potential benefit of test automation?",
    opts: [
      "Time saved by reducing repetitive manual work, such as executing regression tests and re-entering the same test data",
      "The need for human critical thinking is removed",
      "The effort to maintain test scripts is eliminated",
      "The tool vendor guarantees support for the whole life of the product"
    ],
    a: 0,
    exp: "Mục 6.2: lợi ích tiềm năng gồm tiết kiệm thời gian nhờ giảm công việc thủ công lặp lại, ngăn lỗi đơn giản của con người nhờ tính nhất quán và lặp lại được, đánh giá khách quan hơn, truy cập thông tin về testing dễ hơn, giảm thời gian thực thi test, có thêm thời gian để tester thiết kế test mới, sâu hơn và hiệu quả hơn."
  },
  {
    id: "6-05", ch: 6, lo: "FL-6.2.1", k: "K1",
    q: "Which of the following is a potential RISK of test automation?",
    opts: [
      "Inaccurate estimations of the time, costs and effort required to introduce a tool, maintain test scripts and change the existing manual test process",
      "Prevention of simple human errors through greater consistency and repeatability",
      "Reduced test execution times that provide earlier defect detection and faster feedback",
      "More objective assessment, such as coverage measurement"
    ],
    a: 0,
    exp: "Mục 6.2: rủi ro tiềm ẩn gồm kỳ vọng không thực tế về lợi ích của tool, ước lượng không chính xác về thời gian, chi phí, công sức để đưa tool vào và bảo trì test script, dùng tool khi manual testing phù hợp hơn, phụ thuộc quá nhiều vào tool, phụ thuộc vào nhà cung cấp tool. Ba lựa chọn còn lại là lợi ích."
  },
  {
    id: "6-06", ch: 6, lo: "FL-6.2.1", k: "K1",
    q: "A team relies on its automated tests so much that testers stop analysing results and exploring the product themselves. Which risk of test automation does this illustrate?",
    opts: [
      "Relying on a tool too much, e.g., ignoring the need of human critical thinking",
      "Dependency on the tool vendor, which may go out of business",
      "Using an open-source tool which may be abandoned",
      "The automation tool not being compatible with the development platform"
    ],
    a: 0,
    exp: "Mục 6.2: một rủi ro của test automation là phụ thuộc quá nhiều vào tool, ví dụ bỏ qua nhu cầu về tư duy phản biện của con người."
  }
];
