// Phần bổ sung của ngân hàng câu hỏi, để đủ 160 câu cho 4 đề thi thử (mỗi đề 40 câu).
// Câu hỏi tự soạn theo syllabus CTFL v4.0.1, KHÔNG phải đề chính thức của ISTQB.
// "why" là lý do từng lựa chọn sai (theo thứ tự các lựa chọn sai trong "opts").
window.QUESTIONS.push(
  // ───────────── Chương 1 ─────────────
  {
    id: "1-23", ch: 1, lo: "FL-1.1.1", k: "K1",
    q: "Which of the following is a typical test objective?",
    opts: [
      "Evaluating work products such as requirements, user stories, designs and code",
      "Locating and removing the cause of a failure in the code",
      "Assigning priorities to the items in the product backlog",
      "Ensuring that developers keep to the coding schedule"
    ],
    a: 0,
    exp: "Mục 1.1.1 liệt kê 'evaluating work products such as requirements, user stories, designs, and code' là một test objective điển hình.",
    why: [
      "Tìm và loại bỏ nguyên nhân của failure là debugging, không phải testing (mục 1.1.2).",
      "Việc ưu tiên product backlog không nằm trong danh sách test objectives ở mục 1.1.1.",
      "Theo dõi tiến độ code của developer không nằm trong danh sách test objectives ở mục 1.1.1."
    ]
  },
  {
    id: "1-24", ch: 1, lo: "FL-1.1.1", k: "K1",
    q: "Which of the following is a typical test objective?",
    opts: [
      "Providing information to stakeholders to allow them to make informed decisions",
      "Making the release decision on behalf of the stakeholders",
      "Demonstrating that all defects have been removed from the test object",
      "Eliminating the causes of the failures that were triggered"
    ],
    a: 0,
    exp: "Mục 1.1.1: một test objective điển hình là cung cấp thông tin cho stakeholders để họ ra quyết định có cơ sở.",
    why: [
      "Testing cung cấp thông tin để stakeholders quyết định; testing không quyết định thay họ.",
      "Testing không thể chứng minh là không còn defect (nguyên tắc 1, mục 1.3).",
      "Loại bỏ nguyên nhân của failure là việc của debugging (mục 1.1.2)."
    ]
  },
  {
    id: "1-25", ch: 1, lo: "FL-1.2.2", k: "K1",
    q: "According to the syllabus, how are test results used in quality assurance (QA)?",
    opts: [
      "They provide feedback on how well the development and test processes are performing",
      "They are used to fix defects",
      "They are not used in QA, only in quality control",
      "They are used to evaluate the individual performance of testers"
    ],
    a: 0,
    exp: "Mục 1.2.2: test results được cả QA và QC sử dụng. Trong QC chúng được dùng để sửa defect; trong QA chúng cung cấp phản hồi về mức độ hiệu quả của quy trình phát triển và kiểm thử.",
    why: [
      "Dùng test results để sửa defect là cách dùng trong QC, không phải QA.",
      "Mục 1.2.2 nêu test results được cả QA và QC sử dụng.",
      "Mục 1.2.2 không nêu việc đánh giá cá nhân tester là cách dùng test results."
    ]
  },
  {
    id: "1-26", ch: 1, lo: "FL-1.2.2", k: "K1",
    q: "Which statement about quality assurance (QA) is correct?",
    opts: [
      "QA applies to both the development and testing processes, and is the responsibility of everyone on a project",
      "QA is the responsibility of the test team only",
      "QA applies only to the testing process",
      "QA is a corrective approach that focuses on the product"
    ],
    a: 0,
    exp: "Mục 1.2.2: QA áp dụng cho cả quy trình phát triển lẫn quy trình kiểm thử, và là trách nhiệm của mọi người trong dự án.",
    why: [
      "QA là trách nhiệm của mọi người trong dự án, không riêng test team.",
      "QA áp dụng cho cả quy trình phát triển và quy trình kiểm thử.",
      "Corrective và hướng sản phẩm là đặc điểm của QC; QA là preventive và hướng quy trình."
    ]
  },
  {
    id: "1-27", ch: 1, lo: "FL-1.5.2", k: "K1",
    q: "Which statement about the whole team approach is correct?",
    opts: [
      "It may not always be appropriate; in some situations, such as safety-critical, a high level of test independence may be needed",
      "It is appropriate in every context, including safety-critical systems",
      "It requires team members to work in separate locations to preserve independence",
      "It means that testers keep their testing knowledge within the test team"
    ],
    a: 0,
    exp: "Mục 1.5.2: tùy bối cảnh, whole team approach không phải lúc nào cũng phù hợp. Ví dụ trong một số tình huống như safety-critical, có thể cần mức test independence cao.",
    why: [
      "Mục 1.5.2 nêu rõ cách tiếp cận này không phải lúc nào cũng phù hợp, ví dụ với safety-critical.",
      "Trong whole team approach các thành viên dùng chung workspace (vật lý hoặc ảo) vì co-location hỗ trợ giao tiếp.",
      "Tester có thể chuyển giao kiến thức testing cho các thành viên khác và ảnh hưởng đến việc phát triển sản phẩm."
    ]
  },
  {
    id: "1-28", ch: 1, lo: "FL-1.2.1", k: "K2",
    q: "How does testing contribute to higher quality test objects?",
    opts: [
      "Indirectly: testing detects defects, which can then be removed by debugging, a non-testing activity",
      "Directly: testing removes the defects from the test object",
      "By ensuring that no new defects are introduced when code is changed",
      "By replacing the need for reviews of requirements"
    ],
    a: 0,
    exp: "Mục 1.2.1: testing là phương tiện hiệu quả về chi phí để phát hiện defect. Các defect này sau đó có thể được loại bỏ (bằng debugging, một hoạt động không thuộc testing), nên testing đóng góp gián tiếp vào chất lượng cao hơn của test object.",
    why: [
      "Testing phát hiện defect chứ không loại bỏ; việc loại bỏ là debugging.",
      "Testing không bảo đảm thay đổi không sinh ra defect mới; nó chỉ có thể phát hiện.",
      "Review là static testing, tức là một phần của testing; testing không thay thế review."
    ]
  },
  {
    id: "1-29", ch: 1, lo: "FL-1.3.1", k: "K2",
    q: "A team reviews the requirements before design starts and finds an ambiguity that would have led to an incorrect design and incorrect code. Which testing principle does this illustrate?",
    opts: [
      "Early testing saves time and money",
      "Tests wear out",
      "Defects cluster together",
      "Testing is context dependent"
    ],
    a: 0,
    exp: "Mục 1.3, nguyên tắc 3: defect được loại bỏ sớm sẽ không gây ra các defect tiếp theo trong work product dẫn xuất. Cost of quality giảm vì ít failure xảy ra về sau trong SDLC. Nên bắt đầu cả static và dynamic testing sớm nhất có thể.",
    why: [
      "Nguyên tắc này nói về việc lặp lại cùng các test làm chúng kém hiệu quả dần.",
      "Nguyên tắc này nói về việc defect tập trung ở một số ít thành phần.",
      "Nguyên tắc này nói về việc kiểm thử được thực hiện khác nhau trong các bối cảnh khác nhau."
    ]
  },
  {
    id: "1-30", ch: 1, lo: "FL-1.3.1", k: "K2",
    q: "A test manager moves from a safety-critical avionics project to an e-commerce mobile app project and plans to apply exactly the same test approach without any change. Which testing principle is being ignored?",
    opts: [
      "Testing is context dependent",
      "Exhaustive testing is impossible",
      "Absence-of-defects fallacy",
      "Defects cluster together"
    ],
    a: 0,
    exp: "Mục 1.3, nguyên tắc 6: không có một cách tiếp cận kiểm thử duy nhất áp dụng được cho mọi trường hợp. Kiểm thử được thực hiện khác nhau trong các bối cảnh khác nhau.",
    why: [
      "Nguyên tắc này nói về việc không thể kiểm thử mọi thứ, không nói về bối cảnh dự án.",
      "Nguyên tắc này nói về việc verification không bảo đảm hệ thống đáp ứng nhu cầu người dùng.",
      "Nguyên tắc này nói về việc defect tập trung ở một số ít thành phần."
    ]
  },
  {
    id: "1-31", ch: 1, lo: "FL-1.4.1", k: "K2",
    q: "Which of the following is performed during test completion?",
    opts: [
      "Testware that may be useful in the future is identified and archived or handed over to the appropriate teams, and the test environment is shut down to an agreed state",
      "The test environment is built and verified to be set up correctly",
      "Anomalies are analyzed to identify their likely causes",
      "Test conditions are defined and prioritized"
    ],
    a: 0,
    exp: "Mục 1.4.1: trong test completion, testware có thể hữu ích về sau được xác định và lưu trữ hoặc bàn giao; test environment được tắt về trạng thái đã thỏa thuận; các hoạt động test được phân tích để rút ra lessons learned; test completion report được tạo và gửi cho stakeholders.",
    why: [
      "Dựng và kiểm tra test environment thuộc test implementation.",
      "Phân tích anomaly để xác định nguyên nhân có thể thuộc test execution.",
      "Định nghĩa và ưu tiên test conditions thuộc test analysis."
    ]
  },
  {
    id: "1-32", ch: 1, lo: "FL-1.5.3", k: "K2",
    q: "Which of the following provides the HIGHEST level of independence of testing?",
    opts: [
      "The work product is tested by testers from outside the organization",
      "The work product is tested by its author",
      "The work product is tested by the author's peers from the same team",
      "The work product is tested by testers from outside the author's team but within the organization"
    ],
    a: 0,
    exp: "Mục 1.5.3: work product có thể được kiểm thử bởi author (no independence), bởi peers của author trong cùng team (some independence), bởi tester ngoài team nhưng trong tổ chức (high independence), hoặc bởi tester ngoài tổ chức (very high independence).",
    why: [
      "Author tự kiểm thử là không có independence.",
      "Peers trong cùng team chỉ cho 'some independence'.",
      "Tester ngoài team nhưng trong tổ chức cho 'high independence', thấp hơn tester ngoài tổ chức."
    ]
  },

  // ───────────── Chương 2 ─────────────
  {
    id: "2-18", ch: 2, lo: "FL-2.1.2", k: "K1",
    q: "According to the good testing practices, why do different test levels have specific and different test objectives?",
    opts: [
      "To allow testing to be appropriately comprehensive while avoiding redundancy",
      "So that every test level can reuse the same test cases",
      "So that test levels can be skipped when time is short",
      "So that each test level is performed by a different organization"
    ],
    a: 0,
    exp: "Mục 2.1.2: các test level có test objective riêng và khác nhau, nhờ đó testing đủ toàn diện một cách phù hợp mà tránh trùng lặp.",
    why: [
      "Mục tiêu khác nhau là để tránh trùng lặp, không phải để dùng lại cùng test case ở mọi level.",
      "Mục 2.1.2 không nêu việc bỏ qua test level; mục đích là toàn diện và tránh trùng lặp.",
      "Mục 2.1.2 không yêu cầu mỗi level do một tổ chức khác thực hiện."
    ]
  },
  {
    id: "2-19", ch: 2, lo: "FL-2.1.2", k: "K1",
    q: "According to the good testing practices, when should test analysis and design for a given test level begin?",
    opts: [
      "During the corresponding development phase of the SDLC",
      "After the test object has been delivered to that test level",
      "After the previous test level has been completed",
      "Only once executable code is available"
    ],
    a: 0,
    exp: "Mục 2.1.2: test analysis và design cho một test level bắt đầu trong giai đoạn phát triển tương ứng của SDLC, để testing tuân theo nguyên tắc early testing.",
    why: [
      "Đợi đến khi test object được bàn giao là trái với nguyên tắc early testing.",
      "Không cần đợi test level trước kết thúc; việc này gắn với giai đoạn phát triển tương ứng.",
      "Test analysis và design dựa trên test basis nên không cần đợi có executable code."
    ]
  },
  {
    id: "2-20", ch: 2, lo: "FL-2.1.2", k: "K1",
    q: "According to the good testing practices, when should testers be involved in reviewing work products?",
    opts: [
      "As soon as drafts of the work products are available",
      "After the work products have been formally approved",
      "Only after the code has been implemented",
      "Only when a failure has been reported by users"
    ],
    a: 0,
    exp: "Mục 2.1.2: tester tham gia review work product ngay khi có bản nháp, để việc kiểm thử và phát hiện defect sớm hơn này hỗ trợ chiến lược shift left.",
    why: [
      "Đợi đến khi work product được phê duyệt là muộn; syllabus nêu ngay khi có bản nháp.",
      "Review work product không cần đợi code được viết xong.",
      "Đợi người dùng báo failure là quá muộn, trái với early testing."
    ]
  },
  {
    id: "2-21", ch: 2, lo: "FL-2.1.3", k: "K1",
    q: "Which approach derives tests from acceptance criteria as part of the system design process, with the tests written before the part of the application is developed to satisfy the tests?",
    opts: [
      "Acceptance Test-Driven Development (ATDD)",
      "Test-Driven Development (TDD)",
      "Behavior-Driven Development (BDD)",
      "Session-based testing"
    ],
    a: 0,
    exp: "Mục 2.1.3: ATDD lấy test từ acceptance criteria như một phần của quá trình thiết kế hệ thống. Test được viết trước khi phần ứng dụng tương ứng được phát triển để thỏa mãn test.",
    why: [
      "TDD định hướng việc code thông qua test case, không xuất phát từ acceptance criteria.",
      "BDD diễn đạt hành vi mong muốn bằng test case ở dạng ngôn ngữ tự nhiên đơn giản, thường là Given/When/Then.",
      "Session-based testing là một cách tổ chức exploratory testing (mục 4.4.2), không phải test-first approach."
    ]
  },
  {
    id: "2-22", ch: 2, lo: "FL-2.1.3", k: "K1",
    q: "Which statement applies to TDD, ATDD and BDD alike?",
    opts: [
      "The tests are defined before the code is written, and the tests may persist as automated tests to ensure the code quality in future adaptations and refactoring",
      "The tests are written after the code to confirm that it works",
      "They can be used only in sequential development models",
      "They remove the need for acceptance criteria"
    ],
    a: 0,
    exp: "Mục 2.1.3: TDD, ATDD và BDD là các cách tiếp cận tương tự nhau, trong đó test được định nghĩa để định hướng việc phát triển. Test được định nghĩa trước khi viết code (early testing, shift left). Test có thể được giữ lại làm automated test để bảo đảm chất lượng code khi điều chỉnh, refactor về sau.",
    why: [
      "Cả ba đều là test-first: test được định nghĩa trước khi viết code.",
      "Mục 2.1.3 nêu cả ba hỗ trợ mô hình phát triển iterative.",
      "ATDD lấy test chính từ acceptance criteria, nên acceptance criteria vẫn cần."
    ]
  },
  {
    id: "2-23", ch: 2, lo: "FL-2.2.1", k: "K2",
    q: "Which test level focuses on the overall behavior and capabilities of an entire system or product, often including functional testing of end-to-end tasks and non-functional testing of quality characteristics?",
    opts: [
      "System testing",
      "Component integration testing",
      "Component testing",
      "System integration testing"
    ],
    a: 0,
    exp: "Mục 2.2.1: system testing tập trung vào hành vi và năng lực tổng thể của cả hệ thống hoặc sản phẩm, thường gồm functional testing các tác vụ end-to-end và non-functional testing các quality characteristic.",
    why: [
      "Component integration testing tập trung vào giao diện và tương tác giữa các component.",
      "Component testing kiểm thử component một cách cô lập.",
      "System integration testing tập trung vào giao diện với các hệ thống khác và dịch vụ bên ngoài."
    ]
  },
  {
    id: "2-24", ch: 2, lo: "FL-2.2.1", k: "K2",
    q: "Which statement describes acceptance testing?",
    opts: [
      "It focuses on validation and on demonstrating readiness for deployment, and ideally it should be performed by the intended users",
      "It focuses on testing components in isolation and is normally performed by developers",
      "It focuses on testing the interfaces and interactions between components",
      "It focuses on testing the interfaces of the system under test with other systems and external services"
    ],
    a: 0,
    exp: "Mục 2.2.1: acceptance testing tập trung vào validation và chứng minh sự sẵn sàng triển khai, nghĩa là hệ thống đáp ứng nhu cầu nghiệp vụ của người dùng. Lý tưởng nhất, acceptance testing do người dùng dự kiến thực hiện.",
    why: [
      "Đây là mô tả của component testing.",
      "Đây là mô tả của component integration testing.",
      "Đây là mô tả của system integration testing."
    ]
  },

  // ───────────── Chương 3 ─────────────
  {
    id: "3-13", ch: 3, lo: "FL-3.1.1", k: "K1",
    q: "Which of the following work products is NOT appropriate for static testing?",
    opts: [
      "Third-party executable code that should not be analyzed by tools due to legal reasons",
      "A test charter",
      "A product backlog item",
      "A contract"
    ],
    a: 0,
    exp: "Mục 3.1.1: work product không phù hợp cho static testing là những thứ con người khó diễn giải và không nên được phân tích bằng tool, ví dụ executable code của bên thứ ba vì lý do pháp lý.",
    why: [
      "Test charter nằm trong danh sách ví dụ work product có thể kiểm tra bằng static testing.",
      "Product backlog item nằm trong danh sách ví dụ work product có thể kiểm tra bằng static testing.",
      "Contract nằm trong danh sách ví dụ work product có thể kiểm tra bằng static testing."
    ]
  },
  {
    id: "3-14", ch: 3, lo: "FL-3.2.1", k: "K1",
    q: "According to the syllabus, what can a failure to deliver what the stakeholder wants result in?",
    opts: [
      "Costly rework, missed deadlines, blame games, and possibly complete project failure",
      "A lower cost of quality",
      "Fewer change requests later in the project",
      "A higher level of test independence"
    ],
    a: 0,
    exp: "Mục 3.2.1: không giao được thứ stakeholder muốn có thể dẫn đến làm lại tốn kém, trễ hạn, đổ lỗi qua lại, thậm chí thất bại toàn bộ dự án. Phản hồi sớm và thường xuyên của stakeholder giúp tránh điều này.",
    why: [
      "Làm lại tốn kém làm tăng chi phí, không làm giảm cost of quality.",
      "Giao sai thứ stakeholder muốn dẫn đến làm lại, không làm giảm change request.",
      "Test independence (mục 1.5.3) không liên quan đến hậu quả này."
    ]
  },
  {
    id: "3-15", ch: 3, lo: "FL-3.2.5", k: "K1",
    q: "Which of the following is a success factor for reviews?",
    opts: [
      "Conducting reviews on small chunks, so that reviewers do not lose concentration during an individual review and/or the review meeting",
      "Giving participants no time to prepare, so that their first impressions are captured",
      "Using the same review type for every work product",
      "Withholding the review results from the author"
    ],
    a: 0,
    exp: "Mục 3.2.5: một yếu tố thành công là thực hiện review theo từng phần nhỏ để reviewer không mất tập trung trong individual review và/hoặc review meeting.",
    why: [
      "Yếu tố thành công là cho người tham gia đủ thời gian chuẩn bị cho review.",
      "Yếu tố thành công là chọn loại review phù hợp để đạt mục tiêu, phù hợp với loại work product, người tham gia và bối cảnh.",
      "Yếu tố thành công là cung cấp phản hồi từ review cho stakeholders và author để họ cải tiến."
    ]
  },
  {
    id: "3-16", ch: 3, lo: "FL-3.2.4", k: "K2",
    q: "A review is performed by technically qualified reviewers and led by a moderator. Its objectives are to gain consensus and make decisions regarding a technical problem. Which review type is this?",
    opts: [
      "Technical review",
      "Walkthrough",
      "Inspection",
      "Informal review"
    ],
    a: 0,
    exp: "Mục 3.2.4: technical review do các reviewer có trình độ kỹ thuật thực hiện và do moderator dẫn dắt. Mục tiêu là đạt đồng thuận và ra quyết định về một vấn đề kỹ thuật, ngoài ra còn phát hiện anomaly, đánh giá chất lượng, xây dựng niềm tin.",
    why: [
      "Walkthrough do author dẫn dắt, không phải moderator.",
      "Inspection là loại chính thức nhất, mục tiêu chính là tìm tối đa số anomaly.",
      "Informal review không theo quy trình xác định và không yêu cầu đầu ra chính thức."
    ]
  },

  // ───────────── Chương 4 ─────────────
  {
    id: "4-31", ch: 4, lo: "FL-4.2.3", k: "K3",
    q: "Consider the following decision table for a car park:",
    pre: "                      R1     R2     R3     R4\nConditions\n  Weekend?             T      T      F      F\n  Parked > 2 hours?    T      F      T      F\nAction\n  Fee                  $5     Free   $10    $5",
    post: "Driver 1 parks on a Tuesday for 3 hours. Driver 2 parks on a Sunday for 1 hour.\n\nWhat are the expected fees for Driver 1 and Driver 2?",
    opts: [
      "Driver 1: $10; Driver 2: free",
      "Driver 1: $5; Driver 2: free",
      "Driver 1: $10; Driver 2: $5",
      "Driver 1: $5; Driver 2: $5"
    ],
    a: 0,
    exp: "Mục 4.2.3: Driver 1 (không phải weekend, đỗ hơn 2 giờ) ứng với R3, phí $10. Driver 2 (weekend, không quá 2 giờ) ứng với R2, miễn phí.",
    why: [
      "Driver 1 ứng với R3 ($10); $5 là của R1 hoặc R4.",
      "Driver 2 ứng với R2 (free); $5 là của R1 (weekend và đỗ hơn 2 giờ).",
      "Cả hai đều sai: Driver 1 ứng với R3 ($10), Driver 2 ứng với R2 (free)."
    ]
  },
  {
    id: "4-32", ch: 4, lo: "FL-4.2.3", k: "K3",
    q: "A decision table has three conditions, each of which is either true or false. The full decision table contains every combination of conditions. The team finds that two of the combinations are infeasible and deletes those columns. The executed test cases exercise three different columns.\n\nWhat decision table coverage has been achieved?",
    opts: [
      "50%",
      "37.5%",
      "60%",
      "75%"
    ],
    a: 0,
    exp: "Mục 4.2.3: ba điều kiện boolean cho 2 × 2 × 2 = 8 cột; bỏ 2 cột không khả thi còn 6 cột. Coverage = số cột được thực thi chia cho tổng số cột khả thi = 3/6 = 50%.",
    why: [
      "37.5% là 3/8, tức tính cả 2 cột không khả thi; coverage chỉ tính trên các cột khả thi.",
      "60% là 3/5; số cột khả thi là 6, không phải 5.",
      "75% là 3/4; số cột khả thi là 6, không phải 4."
    ]
  },
  {
    id: "4-33", ch: 4, lo: "FL-4.2.4", k: "K3",
    q: "An order has the following states and valid transitions. CANCELLED and DELIVERED are final states.",
    pre: "NEW      --pay----->  PAID\nNEW      --cancel-->  CANCELLED\nPAID     --ship---->  SHIPPED\nPAID     --cancel-->  CANCELLED\nSHIPPED  --deliver->  DELIVERED",
    post: "Each test case starts in the state NEW and ends when a final state is reached.\n\nWhat is the minimum number of test cases needed to achieve 100% valid transitions coverage?",
    opts: [
      "3",
      "2",
      "5",
      "1"
    ],
    a: 0,
    exp: "Mục 4.2.4: có 5 valid transition. Ba transition dẫn vào final state (NEW→CANCELLED, PAID→CANCELLED, SHIPPED→DELIVERED) và mỗi test case kết thúc ở final state nên chỉ chứa được một trong số đó. Cần ít nhất 3 test case: (cancel), (pay, cancel), (pay, ship, deliver).",
    why: [
      "Có 3 transition dẫn vào final state và mỗi test case chỉ chứa được một, nên 2 test case là không đủ.",
      "5 là số valid transition; một test case có thể thực thi nhiều transition nên không cần 5 test case.",
      "Một test case kết thúc ngay khi tới final state nên không thể đi qua cả 5 transition."
    ]
  },
  {
    id: "4-34", ch: 4, lo: "FL-4.5.3", k: "K3",
    q: "A team applies ATDD to the following user story:\n\nAs a shop customer, I want to apply a discount code at checkout, so that I pay less.\n\nAcceptance criteria:\n1. A valid code reduces the order total by the percentage of the code.\n2. An expired code is rejected with a message.\n3. Only one code can be applied per order.\n\nThe team has written two test cases:\nT1: a valid 10% code is applied to a $100 order; the total becomes $90.\nT2: an expired code is applied; it is rejected with a message.\n\nWhich additional test case is needed so that all acceptance criteria are covered?",
    opts: [
      "A second valid code is applied to an order that already has a code; the second code is refused",
      "A valid 20% code is applied to a $50 order; the total becomes $40",
      "A valid code is applied and the order is paid by gift card; the payment succeeds",
      "An expired code is applied to a $200 order; it is rejected with a message"
    ],
    a: 0,
    exp: "Mục 4.5.3: test case phải bao phủ mọi đặc tính của user story. T1 phủ acceptance criterion 1, T2 phủ criterion 2; criterion 3 (mỗi đơn chỉ một code) chưa được phủ.",
    why: [
      "Test này mô tả cùng đặc tính với T1 (criterion 1); không nên có hai test case mô tả cùng một đặc tính.",
      "Thanh toán bằng gift card nằm ngoài user story; test case không được vượt ra ngoài story.",
      "Test này mô tả cùng đặc tính với T2 (criterion 2)."
    ]
  },
  {
    id: "4-35", ch: 4, lo: "FL-4.5.3", k: "K3",
    q: "A team applies ATDD to a user story about uploading documents. The following test cases have been identified:\n\nP: a 2 MB PDF file is uploaded; the file is accepted.\nN: a 12 MB PDF file is uploaded; the file is rejected because it exceeds the 10 MB limit.\nQ: a 10 MB file is uploaded; the upload completes within 5 seconds.\n\nIn which order are these test cases typically written?",
    opts: [
      "P, N, Q",
      "N, P, Q",
      "Q, P, N",
      "P, Q, N"
    ],
    a: 0,
    exp: "Mục 4.5.3: các test case đầu tiên thường là positive (P). Sau positive test case, nhóm thực hiện negative testing (N). Cuối cùng nhóm phủ các non-functional quality characteristics (Q, ở đây là performance efficiency).",
    why: [
      "Negative test (N) được viết sau positive test (P), không phải trước.",
      "Non-functional test (Q) được viết sau cùng, không phải đầu tiên.",
      "Negative test (N) được viết trước non-functional test (Q)."
    ]
  },
  {
    id: "4-36", ch: 4, lo: "FL-4.1.1", k: "K2",
    q: "Which statement about experience-based test techniques is correct?",
    opts: [
      "They effectively use the knowledge and experience of testers and are complementary to black-box and white-box test techniques",
      "They replace black-box and white-box test techniques",
      "They are based on an analysis of the internal structure of the test object",
      "Their effectiveness does not depend on the tester's skills"
    ],
    a: 0,
    exp: "Mục 4.1: experience-based test techniques sử dụng hiệu quả kiến thức và kinh nghiệm của tester để thiết kế và thực thi test case. Chúng có thể phát hiện defect mà black-box và white-box bỏ sót, nên bổ sung cho hai nhóm kỹ thuật này.",
    why: [
      "Chúng bổ sung (complementary) cho black-box và white-box, không thay thế.",
      "Dựa trên cấu trúc bên trong là đặc điểm của white-box test techniques.",
      "Hiệu quả của các kỹ thuật này phụ thuộc nhiều vào kỹ năng của tester."
    ]
  },
  {
    id: "4-37", ch: 4, lo: "FL-4.3.1", k: "K2",
    q: "What are the coverage items in statement testing?",
    opts: [
      "Executable statements",
      "Branches",
      "Equivalence partitions",
      "Valid transitions"
    ],
    a: 0,
    exp: "Mục 4.3.1: trong statement testing, coverage item là các executable statement. Mục đích là thiết kế test case thực thi các statement trong code cho đến khi đạt mức coverage chấp nhận được.",
    why: [
      "Branch là coverage item của branch testing (mục 4.3.2).",
      "Equivalence partition là coverage item của equivalence partitioning (mục 4.2.1).",
      "Valid transition là coverage item của valid transitions coverage trong state transition testing (mục 4.2.4)."
    ]
  },
  {
    id: "4-38", ch: 4, lo: "FL-4.3.2", k: "K2",
    q: "Which statement correctly describes a branch?",
    opts: [
      "A transfer of control between two nodes in the control flow graph, which can be either unconditional or conditional",
      "A single executable statement in the code",
      "Only the 'true' outcome of a decision",
      "A set of input values that are processed in the same way"
    ],
    a: 0,
    exp: "Mục 4.3.2: branch là sự chuyển điều khiển giữa hai node trong control flow graph. Mỗi lần chuyển điều khiển có thể là unconditional (straight-line code) hoặc conditional (kết quả của một decision).",
    why: [
      "Executable statement là coverage item của statement testing, không phải branch.",
      "Branch gồm mọi kết quả của decision (cả true lẫn false) và cả các chuyển điều khiển unconditional.",
      "Đây là mô tả của equivalence partition (mục 4.2.1)."
    ]
  },
  {
    id: "4-39", ch: 4, lo: "FL-4.3.3", k: "K2",
    q: "Why is white-box testing valuable in addition to black-box testing?",
    opts: [
      "White-box coverage measures provide an objective measurement of coverage and the information needed to generate additional tests to increase this coverage",
      "White-box testing guarantees that all requirements have been implemented",
      "White-box testing can be performed without any knowledge of the code",
      "White-box testing makes black-box testing unnecessary"
    ],
    a: 0,
    exp: "Mục 4.3.3: chỉ thực hiện black-box testing thì không có phép đo code coverage thực tế. Các phép đo white-box coverage cung cấp phép đo khách quan và thông tin cần thiết để tạo thêm test nhằm tăng coverage, qua đó tăng niềm tin vào code.",
    why: [
      "Nếu phần mềm không cài đặt một yêu cầu, white-box testing có thể không phát hiện được defect do thiếu sót (omission).",
      "White-box testing dựa trên cấu trúc và xử lý bên trong của test object nên cần hiểu biết về code.",
      "Syllabus không nêu white-box thay thế black-box; white-box có điểm yếu với defects of omission."
    ]
  },
  {
    id: "4-40", ch: 4, lo: "FL-4.4.1", k: "K2",
    q: "What are fault attacks?",
    opts: [
      "A methodical approach to the implementation of error guessing, in which the tester creates or acquires a list of possible errors, defects and failures, and designs tests based on that list",
      "Time-boxed test sessions guided by a test charter",
      "Tests derived from the boundary values of equivalence partitions",
      "Tests that follow a checklist of conditions to verify"
    ],
    a: 0,
    exp: "Mục 4.4.1: fault attacks là cách tiếp cận có phương pháp để thực hiện error guessing. Tester tạo hoặc thu thập danh sách các error, defect, failure có thể xảy ra, rồi thiết kế test để xác định defect, làm lộ defect hoặc gây ra failure.",
    why: [
      "Đây là mô tả của session-based testing trong exploratory testing (mục 4.4.2).",
      "Đây là boundary value analysis (mục 4.2.2), một black-box test technique.",
      "Đây là checklist-based testing (mục 4.4.3)."
    ]
  },
  {
    id: "4-41", ch: 4, lo: "FL-4.4.2", k: "K2",
    q: "In which situation is exploratory testing most useful?",
    opts: [
      "When there are few or inadequate specifications, or there is significant time pressure on the testing",
      "When the tester has little experience and no knowledge of the domain",
      "When no other test technique may be used on the project",
      "When all tests must be designed and documented before the test object is available"
    ],
    a: 0,
    exp: "Mục 4.4.2: exploratory testing hữu ích khi có ít hoặc không đủ specification, hoặc khi testing chịu áp lực thời gian lớn. Nó cũng hữu ích để bổ sung cho các test technique chính thức hơn.",
    why: [
      "Exploratory testing hiệu quả hơn khi tester có kinh nghiệm, có domain knowledge và kỹ năng thiết yếu ở mức cao.",
      "Exploratory testing bổ sung cho các test technique khác và có thể kết hợp chúng; nó không đòi hỏi loại trừ kỹ thuật khác.",
      "Trong exploratory testing, test được thiết kế, thực thi và đánh giá đồng thời, không phải thiết kế hết từ trước."
    ]
  },
  {
    id: "4-42", ch: 4, lo: "FL-4.4.3", k: "K2",
    q: "Which statement about high-level checklists in checklist-based testing is correct?",
    opts: [
      "Some variability in the actual testing is likely to occur, resulting in potentially greater coverage but less repeatability",
      "They result in less coverage but greater repeatability",
      "They can support functional testing only",
      "They must be phrased as automated checks"
    ],
    a: 0,
    exp: "Mục 4.4.3: nếu checklist ở mức cao, việc kiểm thử thực tế có thể biến thiên, dẫn đến coverage có thể lớn hơn nhưng repeatability thấp hơn.",
    why: [
      "Đảo ngược: checklist mức cao cho coverage có thể lớn hơn và repeatability thấp hơn.",
      "Checklist có thể hỗ trợ nhiều test type, gồm cả functional và non-functional testing.",
      "Checklist không nên chứa các mục có thể kiểm tra tự động."
    ]
  },
  {
    id: "4-43", ch: 4, lo: "FL-4.5.1", k: "K2",
    q: "Which of the following is the most common format for a user story?",
    opts: [
      "As a [role], I want [goal to be accomplished], so that I can [resulting business value for the role]",
      "Given [context], When [event], Then [outcome]",
      "The system shall [requirement]",
      "If [condition] then [action] else [other action]"
    ],
    a: 0,
    exp: "Mục 4.5.1: định dạng phổ biến nhất của user story là 'As a [role], I want [goal to be accomplished], so that I can [resulting business value for the role]', theo sau là acceptance criteria.",
    why: [
      "Given/When/Then là định dạng scenario-oriented của acceptance criteria (mục 4.5.2), không phải của user story.",
      "Mục 4.5.1 không nêu đây là định dạng của user story.",
      "Mục 4.5.1 không nêu đây là định dạng của user story."
    ]
  },
  {
    id: "4-44", ch: 4, lo: "FL-4.5.2", k: "K2",
    q: "Which of the following is a use of acceptance criteria?",
    opts: [
      "To define the scope of the user story and to serve as a basis for the user story acceptance testing",
      "To describe positive scenarios only",
      "To define the internal design of the code",
      "To replace the conversation between stakeholders"
    ],
    a: 0,
    exp: "Mục 4.5.2: acceptance criteria được dùng để xác định scope của user story, đạt đồng thuận giữa stakeholders, mô tả cả positive và negative scenarios, làm cơ sở cho user story acceptance testing, và cho phép lập kế hoạch, ước lượng chính xác.",
    why: [
      "Acceptance criteria mô tả cả positive lẫn negative scenarios.",
      "Acceptance criteria là điều kiện để stakeholders chấp nhận user story; chúng không định nghĩa thiết kế bên trong của code.",
      "Acceptance criteria thường là kết quả của Conversation (mục 4.5.1); chúng không thay thế nó."
    ]
  },

  // ───────────── Chương 5 ─────────────
  {
    id: "5-24", ch: 5, lo: "FL-5.1.4", k: "K3",
    q: "Using three-point estimation, experts give the following estimates for a test task: most optimistic (a) = 4 person-days, most likely (m) = 7 person-days, most pessimistic (b) = 16 person-days. What is the final estimate with its standard deviation?",
    opts: [
      "8 ± 2 person-days",
      "9 ± 2 person-days",
      "8 ± 12 person-days",
      "7 ± 2 person-days"
    ],
    a: 0,
    exp: "Mục 5.1.4, three-point estimation: E = (a + 4×m + b) / 6 = (4 + 28 + 16) / 6 = 8. SD = (b − a) / 6 = (16 − 4) / 6 = 2.",
    why: [
      "9 là trung bình cộng đơn giản (4 + 7 + 16) / 3; công thức đúng nhân m với 4 và chia cho 6.",
      "12 là b − a; standard deviation phải chia tiếp cho 6.",
      "7 chỉ là giá trị most likely (m), chưa áp dụng công thức."
    ]
  },
  {
    id: "5-25", ch: 5, lo: "FL-5.1.5", k: "K3",
    q: "A team uses risk-based prioritization. The test cases cover risks with the following risk levels and have the following dependencies:",
    pre: "Test case   Risk level covered   Depends on\nTC1         Low                  -\nTC2         High                 TC1\nTC3         Medium               -\nTC4         Very high            -",
    post: "In which order should the test cases be executed?",
    opts: [
      "TC4, TC1, TC2, TC3",
      "TC4, TC2, TC3, TC1",
      "TC1, TC2, TC3, TC4",
      "TC4, TC3, TC1, TC2"
    ],
    a: 0,
    exp: "Mục 5.1.5: với risk-based prioritization, test case phủ rủi ro quan trọng nhất được chạy trước. Nếu test case ưu tiên cao phụ thuộc test case ưu tiên thấp hơn thì test case ưu tiên thấp hơn phải chạy trước. TC4 (very high) chạy đầu; TC2 (high) cần TC1 nên TC1 rồi TC2; cuối cùng TC3 (medium).",
    why: [
      "TC2 phụ thuộc TC1 nên không thể chạy trước TC1.",
      "Thứ tự này để TC4 (very high) chạy cuối cùng, trái với risk-based prioritization.",
      "TC3 (medium) được chạy trước TC2 (high) dù TC2 chỉ cần TC1 chạy trước."
    ]
  },
  {
    id: "5-26", ch: 5, lo: "FL-5.1.5", k: "K3",
    q: "A team uses requirements-based prioritization. Stakeholders have assigned the following priorities to the requirements (1 = highest), and each test case traces to one requirement:",
    pre: "Requirement   Priority   Test case\nREQ-A         3          TC1\nREQ-B         1          TC2\nREQ-C         2          TC3\nREQ-D         4          TC4",
    post: "In which order should the test cases be executed?",
    opts: [
      "TC2, TC3, TC1, TC4",
      "TC1, TC2, TC3, TC4",
      "TC4, TC1, TC3, TC2",
      "TC2, TC1, TC3, TC4"
    ],
    a: 0,
    exp: "Mục 5.1.5: với requirements-based prioritization, thứ tự thực thi dựa trên mức ưu tiên của requirement mà test case truy vết tới; test case liên quan đến requirement quan trọng nhất chạy trước. REQ-B (1) → TC2, REQ-C (2) → TC3, REQ-A (3) → TC1, REQ-D (4) → TC4.",
    why: [
      "Đây là thứ tự theo số hiệu test case, không theo mức ưu tiên của requirement.",
      "Đây là thứ tự ngược: requirement ưu tiên thấp nhất được chạy trước.",
      "TC1 (REQ-A, ưu tiên 3) được chạy trước TC3 (REQ-C, ưu tiên 2)."
    ]
  },
  {
    id: "5-27", ch: 5, lo: "FL-5.5.1", k: "K3",
    q: "A tester submits the following defect report:",
    pre: "ID:            DR-1108\nTitle:         App closes unexpectedly during money transfer\nDate/Author:   21 May, tester\nTest object:   MobileBank 5.1, Android 14, Pixel 8\nExpected result: The transfer confirmation screen is displayed\nActual result:   The app closes and returns to the home screen\nSeverity:      High\nPriority:      High\nStatus:        Open",
    post: "Which important information is MISSING from this defect report?",
    opts: [
      "The steps that detect the anomaly, to enable reproduction of the failure",
      "The identification of the test object and test environment",
      "The expected results and actual results",
      "The severity and the priority to fix"
    ],
    a: 0,
    exp: "Mục 5.5: defect report cần có mô tả failure đủ để tái hiện và xử lý, gồm các bước phát hiện anomaly. Báo cáo này không có các bước thực hiện.",
    why: [
      "Đã có: MobileBank 5.1, Android 14, Pixel 8.",
      "Đã có cả expected result và actual result.",
      "Đã có: Severity High, Priority High."
    ]
  },
  {
    id: "5-28", ch: 5, lo: "FL-5.5.1", k: "K3",
    q: "A tester submits the following defect report:",
    pre: "ID:            DR-2045\nTitle:         Search ignores the 'in stock only' filter\nDate/Author:   9 September, tester\nTest object:   Catalog service v3.4, test environment T2\nSteps:         1. Open the product search\n               2. Tick 'in stock only'\n               3. Search for 'lamp'\nExpected result: Only products that are in stock are listed\nActual result:   Out-of-stock products are also listed\nPriority:      Medium\nStatus:        Open",
    post: "Which important information is MISSING from this defect report?",
    opts: [
      "The severity of the defect (degree of impact)",
      "The priority to fix",
      "The steps that detect the anomaly",
      "The title with a short summary of the anomaly"
    ],
    a: 0,
    exp: "Mục 5.5: defect report cần có severity của defect (mức độ tác động đến lợi ích của stakeholders hoặc requirements). Báo cáo này có priority nhưng không có severity.",
    why: [
      "Đã có: Priority Medium.",
      "Đã có ba bước thực hiện.",
      "Đã có title tóm tắt anomaly."
    ]
  },
  {
    id: "5-29", ch: 5, lo: "FL-5.1.1", k: "K2",
    q: "Which of the following is typical content of a test plan?",
    opts: [
      "The test approach, including test levels, test types, test techniques, entry criteria and exit criteria",
      "The actual results of the executed test cases",
      "The source code of the automated test scripts",
      "The steps needed to reproduce each defect"
    ],
    a: 0,
    exp: "Mục 5.1.1: nội dung điển hình của test plan gồm context of testing, assumptions and constraints, stakeholders, communication, risk register, test approach (test levels, test types, test techniques, test deliverables, entry và exit criteria, independence, metrics, yêu cầu về test data và test environment), budget and schedule.",
    why: [
      "Kết quả thực tế được ghi trong test log khi thực thi test, không nằm trong test plan.",
      "Automated test script là testware của test implementation.",
      "Các bước tái hiện nằm trong defect report (mục 5.5)."
    ]
  },
  {
    id: "5-30", ch: 5, lo: "FL-5.1.3", k: "K2",
    q: "Which statement about exit criteria is correct?",
    opts: [
      "Running out of time or budget can also be viewed as valid exit criteria, if the stakeholders have reviewed and accepted the risk to go live without further testing",
      "Testing may end only when no unresolved defects remain",
      "Exit criteria define the preconditions for starting a given activity",
      "Exit criteria are the same for every test level and every project"
    ],
    a: 0,
    exp: "Mục 5.1.3: hết thời gian hoặc ngân sách cũng có thể được xem là exit criteria hợp lệ. Dù các exit criteria khác chưa đạt, vẫn có thể chấp nhận kết thúc testing nếu stakeholders đã xem xét và chấp nhận rủi ro go live mà không test thêm.",
    why: [
      "Số defect chưa xử lý chỉ là một thước đo trong exit criteria; syllabus không yêu cầu phải bằng không.",
      "Điều kiện tiên quyết để bắt đầu một hoạt động là entry criteria.",
      "Entry và exit criteria nên được định nghĩa cho từng test level và sẽ khác nhau tùy test objectives."
    ]
  },
  {
    id: "5-31", ch: 5, lo: "FL-5.1.7", k: "K2",
    q: "Which testing quadrant contains component tests and component integration tests, which should be automated and included in the CI process?",
    opts: [
      "Quadrant Q1 (technology facing, support the team)",
      "Quadrant Q2 (business facing, support the team)",
      "Quadrant Q3 (business facing, critique the product)",
      "Quadrant Q4 (technology facing, critique the product)"
    ],
    a: 0,
    exp: "Mục 5.1.7: Q1 (technology facing, support the team) chứa component tests và component integration tests. Các test này nên được tự động hóa và đưa vào quy trình CI.",
    why: [
      "Q2 chứa functional tests, examples, user story tests, UX prototypes, API testing, simulations.",
      "Q3 chứa exploratory testing, usability testing, user acceptance testing.",
      "Q4 chứa smoke tests và non-functional tests (trừ usability tests)."
    ]
  },
  {
    id: "5-32", ch: 5, lo: "FL-5.2.2", k: "K2",
    q: "Which of the following is a PROJECT risk?",
    opts: [
      "There may be a shortage of staff with the required test automation skills",
      "The system may calculate interest incorrectly",
      "The user interface may provide a poor user experience",
      "The software may contain security vulnerabilities"
    ],
    a: 0,
    exp: "Mục 5.2.2: project risk liên quan đến việc quản lý và kiểm soát dự án, gồm organizational issues, people issues (ví dụ thiếu kỹ năng, thiếu nhân sự), technical issues, supplier issues.",
    why: [
      "Tính toán sai là product risk (liên quan đến quality characteristics của sản phẩm).",
      "Trải nghiệm người dùng kém là product risk.",
      "Lỗ hổng bảo mật là product risk."
    ]
  },
  {
    id: "5-33", ch: 5, lo: "FL-5.2.3", k: "K2",
    q: "Which of the following describes risk assessment?",
    opts: [
      "Categorizing the identified risks, determining their risk likelihood, risk impact and risk level, prioritizing them and proposing ways to handle them",
      "Generating a comprehensive list of risks",
      "Implementing the actions proposed to reduce the risk level",
      "Ensuring that the mitigation actions are effective and identifying emerging risks"
    ],
    a: 0,
    exp: "Mục 5.2.3: risk analysis gồm risk identification và risk assessment. Risk assessment gồm phân loại rủi ro đã xác định, xác định risk likelihood, risk impact và risk level, ưu tiên và đề xuất cách xử lý.",
    why: [
      "Tạo danh sách rủi ro đầy đủ là risk identification.",
      "Thực hiện các hành động để giảm risk level là risk mitigation (mục 5.2.4).",
      "Đây là mục đích của risk monitoring (mục 5.2.4)."
    ]
  },
  {
    id: "5-34", ch: 5, lo: "FL-5.2.4", k: "K2",
    q: "What does product risk control consist of?",
    opts: [
      "Risk mitigation and risk monitoring",
      "Risk identification and risk assessment",
      "Risk likelihood and risk impact",
      "Risk acceptance and risk transfer only"
    ],
    a: 0,
    exp: "Mục 5.2.4: risk control gồm mọi biện pháp được thực hiện để ứng phó với các rủi ro đã xác định và đánh giá. Risk control gồm risk mitigation và risk monitoring.",
    why: [
      "Risk identification và risk assessment là hai phần của risk analysis (mục 5.2.3).",
      "Likelihood và impact là hai yếu tố đặc trưng cho một rủi ro (mục 5.2.1), không phải hoạt động kiểm soát.",
      "Acceptance và transfer là các lựa chọn ứng phó rủi ro, không phải cấu phần của risk control."
    ]
  },
  {
    id: "5-35", ch: 5, lo: "FL-5.3.2", k: "K2",
    q: "What is the purpose of a test progress report?",
    opts: [
      "To support the ongoing control of the testing by providing enough information to make modifications to the test schedule, resources or test plan when needed",
      "To summarize a specific stage of testing once it has been completed",
      "To define the test approach before testing starts",
      "To record the steps needed to reproduce a failure"
    ],
    a: 0,
    exp: "Mục 5.3.2: test progress report hỗ trợ việc kiểm soát testing đang diễn ra và phải cung cấp đủ thông tin để điều chỉnh test schedule, resources hoặc test plan khi cần, do lệch kế hoạch hoặc hoàn cảnh thay đổi.",
    why: [
      "Tóm tắt một giai đoạn testing đã hoàn thành là việc của test completion report.",
      "Test approach được định nghĩa trong test plan (mục 5.1.1).",
      "Các bước tái hiện failure nằm trong defect report (mục 5.5)."
    ]
  },
  {
    id: "5-36", ch: 5, lo: "FL-5.4.1", k: "K2",
    q: "What happens when a configuration item is approved for testing?",
    opts: [
      "It becomes a baseline and can only be changed through a formal change control process",
      "It can be changed freely by any tester",
      "It is removed from the configuration management system",
      "It no longer needs to be version controlled"
    ],
    a: 0,
    exp: "Mục 5.4: nếu một configuration item được phê duyệt để test, nó trở thành baseline và chỉ có thể thay đổi thông qua quy trình change control chính thức.",
    why: [
      "Baseline chỉ được thay đổi qua quy trình change control chính thức.",
      "Configuration item vẫn do configuration management quản lý; CM giữ bản ghi các item thay đổi khi tạo baseline mới.",
      "CM bảo đảm mọi configuration item được version controlled."
    ]
  },

  // ───────────── Chương 6 ─────────────
  {
    id: "6-07", ch: 6, lo: "FL-6.1.1", k: "K2",
    q: "Which type of tool increases the test process efficiency by facilitating management of the SDLC, requirements, tests, defects and configuration?",
    opts: [
      "Test management tools",
      "Static testing tools",
      "Test execution and coverage tools",
      "Non-functional testing tools"
    ],
    a: 0,
    exp: "Mục 6.1: test management tools làm tăng hiệu quả của test process bằng cách hỗ trợ quản lý SDLC, requirements, tests, defects, configuration.",
    why: [
      "Static testing tools hỗ trợ tester thực hiện review và static analysis.",
      "Test execution and coverage tools hỗ trợ automated test execution và coverage measurement.",
      "Non-functional testing tools cho phép thực hiện non-functional testing khó hoặc không thể làm thủ công."
    ]
  },
  {
    id: "6-08", ch: 6, lo: "FL-6.2.1", k: "K1",
    q: "Which of the following is a potential benefit of test automation?",
    opts: [
      "More objective assessment (e.g., coverage) and measures that are too complicated for humans to derive",
      "Unrealistic expectations about what the tool can do",
      "Dependency on the tool vendor",
      "Choosing an unsuitable tool that does not comply with regulatory requirements"
    ],
    a: 0,
    exp: "Mục 6.2: một lợi ích tiềm năng của test automation là đánh giá khách quan hơn (ví dụ coverage) và cung cấp các phép đo quá phức tạp để con người tự tính.",
    why: [
      "Kỳ vọng không thực tế về lợi ích của tool là một rủi ro.",
      "Phụ thuộc vào nhà cung cấp tool là một rủi ro.",
      "Chọn tool không phù hợp, không đáp ứng yêu cầu pháp lý hoặc tiêu chuẩn an toàn là một rủi ro."
    ]
  }
);
