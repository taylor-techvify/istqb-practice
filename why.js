// Lý do từng lựa chọn SAI của các câu trong questions.js.
// Mỗi mảng có 3 phần tử, ứng với các lựa chọn sai theo đúng thứ tự trong "opts" (bỏ qua đáp án đúng).
window.WHY = {
  // ───────────── Chương 1 ─────────────
  "1-01": [
    "Testing không thể chứng minh test object không có defect (nguyên tắc 1, mục 1.3).",
    "Sửa defect là việc của debugging, không phải test objective (mục 1.1.2).",
    "Quyết định phạm vi release không nằm trong danh sách test objectives; testing chỉ cung cấp thông tin để stakeholders ra quyết định."
  ],
  "1-02": [
    "Đảo ngược vai trò: testing mới là hoạt động trigger failure, còn debugging tìm nguyên nhân.",
    "Mục 1.1.2 nêu testing và debugging là hai hoạt động riêng biệt.",
    "Debugging diễn ra sau khi testing phát hiện failure hoặc defect, và debugging mới là hoạt động loại bỏ defect."
  ],
  "1-03": [
    "Reproduction, diagnosis, fixing là quy trình debugging khi dynamic testing trigger failure, không phải khi static testing tìm ra defect.",
    "Confirmation testing kiểm tra bản sửa nên diễn ra sau khi defect được sửa, không phải trước.",
    "Static testing đã tìm trực tiếp defect nên không cần thực thi code để trigger failure."
  ],
  "1-04": [
    "Testing không bảo đảm phần mềm đáp ứng mọi nhu cầu người dùng (xem absence-of-defects fallacy, mục 1.3).",
    "Testing chỉ là đại diện gián tiếp cho người dùng; nó không thay thế sự tham gia của họ.",
    "Testing phát hiện defect; nó không ngăn được con người mắc error."
  ],
  "1-05": [
    "Mục 1.2.2 nêu 'testing' và 'QA' không giống nhau, dù hai thuật ngữ hay bị dùng lẫn.",
    "Đảo ngược: QA mới hướng quy trình và preventive; testing hướng sản phẩm và corrective.",
    "Testing mới là một dạng quality control; QA tập trung vào quy trình."
  ],
  "1-06": [
    "Đọc nhầm quy tắc là error (mistake) của con người.",
    "Công thức sai trong code là defect, kết quả của error.",
    "Quy tắc khó đọc là tình huống dẫn đến error, không phải failure."
  ],
  "1-07": [
    "Acceptance criterion sai là defect trong work product, không phải root cause.",
    "Phép tính sai trong code là defect, hệ quả của acceptance criterion sai.",
    "Khách bị tính sai lãi là failure, không phải nguyên nhân."
  ],
  "1-08": [
    "Nguyên tắc này nói về việc defect tập trung ở một số ít thành phần, không nói về kết luận 'không còn defect'.",
    "Nguyên tắc này nói về việc lặp lại cùng các test làm chúng kém hiệu quả dần.",
    "Nguyên tắc này nói về thời điểm bắt đầu testing, không nói về kết luận 'không còn defect'."
  ],
  "1-09": [
    "Nguyên tắc này nói rằng không thể kiểm thử mọi thứ; nó không giải thích vì sao tập trung vào ba component cụ thể.",
    "Nguyên tắc này nói về việc verification không bảo đảm hệ thống đáp ứng nhu cầu người dùng.",
    "Nguyên tắc này nói về việc lặp lại cùng các test làm chúng kém hiệu quả dần."
  ],
  "1-10": [
    "Chạy thường xuyên hơn cùng các test cũ không làm chúng tìm được defect mới.",
    "Không tìm thấy defect không chứng minh được phần mềm hết defect (nguyên tắc 1).",
    "Đổi người chạy mà test không đổi thì vẫn là cùng các test lặp lại."
  ],
  "1-11": [
    "Nguyên tắc này nói về việc kiểm thử được thực hiện khác nhau tùy bối cảnh.",
    "Nguyên tắc này nói về việc defect tập trung ở một số ít thành phần.",
    "Nguyên tắc này nói về việc không thể kiểm thử mọi thứ."
  ],
  "1-12": [
    "Chỉ dùng automated regression test không phải cách tập trung nỗ lực mà nguyên tắc này nêu.",
    "Lặp lại cùng các test dẫn đến 'tests wear out' (nguyên tắc 5).",
    "Trái với nguyên tắc 'early testing saves time and money'."
  ],
  "1-13": [
    "Test design chuyển test conditions thành test cases và testware khác; nó trả lời 'how to test?'.",
    "Test implementation tạo hoặc thu thập testware cần cho test execution.",
    "Test planning xác định test objectives và chọn cách tiếp cận để đạt chúng."
  ],
  "1-14": [
    "Chuyển test conditions thành test cases và xác định coverage items thuộc test design.",
    "So sánh actual results với expected results và ghi log thuộc test execution.",
    "Xác định test objectives và chọn test approach thuộc test planning."
  ],
  "1-15": [
    "Đảo ngược định nghĩa của test monitoring và test control.",
    "Test monitoring là việc kiểm tra liên tục (ongoing), không phải chỉ thực hiện một lần ở cuối.",
    "Xác định test objectives thuộc test planning; test completion report thuộc test completion."
  ],
  "1-16": [
    "Test process cần được điều chỉnh theo bối cảnh, trong đó có SDLC.",
    "Mục 1.4.2 nêu testing không được thực hiện tách biệt mà là một phần của quy trình phát triển.",
    "Tools chỉ là một trong nhiều yếu tố bối cảnh."
  ],
  "1-17": [
    "Đây là work products của test planning.",
    "Đây là work products của test implementation.",
    "Đây là work products của test execution."
  ],
  "1-18": [
    "Mục 1.4.4 không nêu traceability làm giảm số test case; nó hỗ trợ đánh giá coverage và residual risk.",
    "Traceability không thay thế test plan.",
    "Không gì bảo đảm đã tìm hết defect (nguyên tắc 1, mục 1.3)."
  ],
  "1-19": [
    "Đây là trọng tâm của testing role, không phải test management role.",
    "Viết code và sửa defect không phải trọng tâm của hai vai trò trong testing nêu ở mục 1.4.5.",
    "Xác định business requirements không phải trọng tâm của test management role."
  ],
  "1-20": [
    "Syllabus yêu cầu truyền đạt thông tin về defect một cách xây dựng, không phải đổ lỗi.",
    "Mục 1.5.1 không nêu việc đàm phán ngân sách là lý do.",
    "Technical knowledge và domain knowledge vẫn nằm trong các kỹ năng tester cần có."
  ],
  "1-21": [
    "Trong whole team approach, mọi người đều chịu trách nhiệm về chất lượng.",
    "Whole team approach là các thành viên làm việc cùng nhau trong chung workspace; tách nhóm riêng không phải đặc điểm của nó.",
    "Cách tiếp cận này áp dụng cho mọi nhiệm vụ của nhóm, không riêng acceptance testing."
  ],
  "1-22": [
    "Đây là lợi ích: tester độc lập nhận ra các loại failure và defect khác với developer.",
    "Đây là lợi ích: tester độc lập có thể kiểm chứng, phản biện hoặc bác bỏ giả định của stakeholders.",
    "Đây là lý do tạo nên lợi ích của independence, không phải bất lợi."
  ],

  // ───────────── Chương 2 ─────────────
  "2-01": [
    "Đây là đặc điểm của một số mô hình iterative và incremental.",
    "Đây là đặc điểm của Agile software development.",
    "Đây là đặc điểm gắn với DevOps và delivery pipeline, không phải mô hình sequential."
  ],
  "2-02": [
    "Test analysis và design của một test level bắt đầu ngay trong giai đoạn phát triển tương ứng, không đợi code xong.",
    "Các test level có test objective riêng và khác nhau.",
    "Tester tham gia review work product ngay khi có bản nháp."
  ],
  "2-03": [
    "ATDD lấy test từ acceptance criteria như một phần của quá trình thiết kế hệ thống.",
    "BDD diễn đạt hành vi mong muốn bằng test case ở dạng ngôn ngữ tự nhiên đơn giản.",
    "Exploratory testing là experience-based test technique, không phải test-first approach."
  ],
  "2-04": [
    "TDD định hướng việc code thông qua test case; nó không gắn với định dạng Given/When/Then.",
    "Component integration testing là một test level.",
    "Checklist-based testing là experience-based test technique (mục 4.4.3)."
  ],
  "2-05": [
    "Mục 2.1.4 nêu manual testing, nhất là từ góc nhìn người dùng, vẫn cần.",
    "Delivery pipeline phải được định nghĩa và thiết lập; đây là một thách thức của DevOps.",
    "Test automation cần thêm nguồn lực; đây là một thách thức của DevOps."
  ],
  "2-06": [
    "Đây là lợi ích: rủi ro regression giảm nhờ quy mô và phạm vi của automated regression test.",
    "Đây là lợi ích: các quy trình tự động như CI/CD giúp thiết lập test environment ổn định.",
    "Đây là lợi ích: DevOps làm tăng sự chú ý đến non-functional quality characteristics."
  ],
  "2-07": [
    "Shift left khuyến khích non-functional testing bắt đầu từ component test level khi có thể, không hoãn lại.",
    "Trong shift left, static analysis được hoàn thành trước dynamic testing.",
    "Shift left là review specification sớm, từ góc nhìn testing."
  ],
  "2-08": [
    "Đổ lỗi không nằm trong các lợi ích nêu ở mục 2.1.6; retrospective nhằm tìm điểm cần cải tiến.",
    "Retrospective không thay thế test planning.",
    "Không hoạt động nào bảo đảm release sau không có defect."
  ],
  "2-09": [
    "Component integration testing tập trung vào giao diện và tương tác giữa các component.",
    "System testing tập trung vào hành vi tổng thể của cả hệ thống.",
    "Acceptance testing tập trung vào validation và sự sẵn sàng triển khai."
  ],
  "2-10": [
    "Component integration testing kiểm thử giao diện giữa các component, không phải với dịch vụ bên ngoài của công ty khác.",
    "Component testing kiểm thử component một cách cô lập.",
    "System testing tập trung vào hành vi tổng thể của hệ thống, không riêng giao diện với hệ thống bên ngoài."
  ],
  "2-11": [
    "Component testing và system testing là các test level khác, không phải dạng của acceptance testing.",
    "Đây là các test type (mục 2.2.2), không phải dạng của acceptance testing.",
    "Confirmation, regression (mục 2.2.3) và maintenance testing (mục 2.3) không phải dạng của acceptance testing."
  ],
  "2-12": [
    "Functional testing đánh giá chức năng hệ thống phải thực hiện ('what'); ở đây đo thời gian phản hồi dưới tải.",
    "White-box testing dựa trên cấu trúc bên trong; tình huống không dựa trên cấu trúc.",
    "Confirmation testing kiểm tra một defect đã được sửa; tình huống không nêu defect nào."
  ],
  "2-13": [
    "Non-functional testing áp dụng được cho mọi test level.",
    "White-box testing áp dụng được cho mọi test level.",
    "Functional testing áp dụng được cho mọi test level."
  ],
  "2-14": [
    "Regression testing kiểm tra thay đổi không gây hậu quả bất lợi ở chỗ khác; ở đây chạy lại đúng test đã fail vì defect.",
    "Maintenance testing gắn với thay đổi của hệ thống đang vận hành; tình huống không nêu điều đó.",
    "Acceptance testing là một test level, không phải loại test gắn với việc sửa defect."
  ],
  "2-15": [
    "Đây là định nghĩa của confirmation testing.",
    "Regression testing áp dụng cho mọi test level.",
    "Regression test suite là ứng viên mạnh cho automation."
  ],
  "2-16": [
    "Modification là thay đổi phần mềm, ví dụ planned enhancement; ở đây là chuyển nền tảng.",
    "Retirement là khi ứng dụng hết vòng đời; ở đây ứng dụng vẫn được dùng.",
    "Hot fix là một dạng modification, không phải migration."
  ],
  "2-17": [
    "Tình huống là retirement, không phải kiểm tra một hot fix.",
    "Retirement không thêm tính năng mới.",
    "Mục 2.3 nêu retirement có thể cần kiểm thử data archiving, restore và retrieval."
  ],

  // ───────────── Chương 3 ─────────────
  "3-01": [
    "Static testing áp dụng cho hầu hết work product, không chỉ source code.",
    "Static testing không cần thực thi và áp dụng được cho work product không thực thi.",
    "Source code và model cũng có thể được kiểm tra bằng static testing."
  ],
  "3-02": [
    "Static testing và dynamic testing bổ sung cho nhau (mục 3.1.3).",
    "Đặc tính phụ thuộc việc chạy code được đo bằng dynamic testing.",
    "Static testing không cần thực thi phần mềm."
  ],
  "3-03": [
    "Đảo ngược: static testing tìm trực tiếp defect, dynamic testing gây ra failure.",
    "Static testing áp dụng được cho cả work product không thực thi.",
    "Dynamic testing chỉ áp dụng cho work product thực thi được."
  ],
  "3-04": [
    "Thời gian phản hồi phụ thuộc việc chạy code nên cần dynamic testing.",
    "Failure sau thời gian chạy dài chỉ lộ ra khi thực thi phần mềm.",
    "Kết quả sai hiển thị với một đơn hàng cụ thể là failure, quan sát được khi thực thi."
  ],
  "3-05": [
    "Phản hồi sớm không thay thế acceptance testing.",
    "Phản hồi sớm giúp thay đổi về requirements được hiểu và triển khai sớm hơn; nó không ngăn requirements thay đổi.",
    "Phản hồi của stakeholder không thay thế review."
  ],
  "3-06": [
    "Trong individual review, mỗi reviewer tự đánh giá work product và ghi lại anomaly.",
    "Review initiation bảo đảm mọi người và mọi thứ sẵn sàng để bắt đầu review.",
    "Fixing and reporting tạo defect report và báo cáo kết quả review."
  ],
  "3-07": [
    "Xác định scope, exit criteria, effort và timeframes thuộc planning.",
    "Bảo đảm mọi người có quyền truy cập work product và hiểu vai trò thuộc review initiation.",
    "Tạo defect report và báo cáo kết quả thuộc fixing and reporting."
  ],
  "3-08": [
    "Scribe tập hợp anomaly từ reviewer và ghi lại thông tin review.",
    "Review leader chịu trách nhiệm chung về review, ví dụ quyết định ai tham gia.",
    "Manager quyết định cái gì được review và cung cấp nguồn lực."
  ],
  "3-09": [
    "Review leader chịu trách nhiệm chung về review, ví dụ quyết định ai tham gia và tổ chức thời gian, địa điểm.",
    "Author tạo và sửa work product được review.",
    "Reviewer thực hiện review."
  ],
  "3-10": [
    "Technical review do moderator dẫn dắt, nhằm đạt đồng thuận về vấn đề kỹ thuật; nó không phải loại chính thức nhất.",
    "Walkthrough do author dẫn dắt.",
    "Informal review không theo quy trình xác định."
  ],
  "3-11": [
    "Trong inspection, author không được làm review leader.",
    "Technical review do moderator dẫn dắt, không phải author.",
    "Informal review không theo quy trình xác định và mục tiêu chính là phát hiện anomaly."
  ],
  "3-12": [
    "Yếu tố thành công là review theo từng phần nhỏ để reviewer không mất tập trung.",
    "Đánh giá người tham gia không bao giờ là mục tiêu của review.",
    "Sự hỗ trợ của management là một yếu tố thành công."
  ],

  // ───────────── Chương 4 ─────────────
  "4-01": [
    "Dựa trên cấu trúc và xử lý bên trong là đặc điểm của white-box test techniques.",
    "Chỉ tạo được sau khi có design hoặc implementation là đặc điểm của white-box test techniques.",
    "Dựa vào kiến thức và kinh nghiệm của tester là đặc điểm của experience-based test techniques."
  ],
  "4-02": [
    "Test case white-box phụ thuộc cách phần mềm được thiết kế nên có thể không còn phù hợp khi cài đặt được viết lại.",
    "Test case black-box vẫn dùng được vì hành vi yêu cầu không đổi.",
    "Statement testing và branch testing là white-box, phụ thuộc cấu trúc code."
  ],
  "4-03": [
    "Tập này không có giá trị nào thuộc partition từ $500 trở lên.",
    "Tập này không có giá trị nào thuộc partition $1 đến $99.",
    "Tập này không có giá trị nào thuộc partition $100 đến $499."
  ],
  "4-04": [
    "50% ứng với 2 partition được phủ; ở đây có 3 partition được phủ.",
    "Partition 'active' (5001 đến 10000) chưa được phủ.",
    "25% ứng với 1 partition được phủ; ở đây có 3."
  ],
  "4-05": [
    "Delivery có 4 partition nên 3 test case không thể phủ hết.",
    "9 là tổng số partition (3 + 2 + 4); một test case phủ được một partition của mỗi tham số cùng lúc.",
    "24 là số tổ hợp đầy đủ (3 × 2 × 4); Each Choice coverage không xét tổ hợp."
  ],
  "4-06": [
    "Cả ba giá trị đều thuộc partition valid (18 đến 65); hai partition invalid chưa được phủ.",
    "Không có giá trị nào thuộc partition lớn hơn 65.",
    "Không có giá trị nào thuộc partition valid (18 đến 65)."
  ],
  "4-07": [
    "Thiếu 0 và 101, là các giá trị kề thuộc partition liền kề.",
    "Đây là tập của 3-value BVA.",
    "50 không phải coverage item; thiếu 0 và 101."
  ],
  "4-08": [
    "Đây là tập của 2-value BVA; thiếu 9 và 19.",
    "Thiếu 7 và 21, là các giá trị kề phía ngoài của hai biên.",
    "14 không phải coverage item; thiếu các giá trị kề hai bên của mỗi biên."
  ],
  "4-09": [
    "Có 3 trong 4 coverage item đã được thực thi, không phải 2.",
    "80% là 4/5; BVA ở đây chỉ có 4 coverage item và 20 không phải một trong số đó.",
    "Coverage item 25 chưa được thực thi."
  ],
  "4-10": [
    "Với x = 10, kết quả mong đợi và thực tế đều là thực hiện hành động, nên không lộ defect.",
    "Với x = 11, kết quả mong đợi và thực tế đều là không thực hiện, nên không lộ defect.",
    "Với x = 12, kết quả mong đợi và thực tế đều là không thực hiện, nên không lộ defect."
  ],
  "4-11": [
    "75% cần 3 cột khác nhau; TC1 và TC2 cùng thực thi R2.",
    "R1 và R4 chưa được thực thi.",
    "Có hai cột (R2 và R3) đã được thực thi, không phải một."
  ],
  "4-12": [
    "Test này ứng với R1, đã được TC1 phủ.",
    "Test này ứng với R2, đã được TC3 phủ.",
    "Test này ứng với R4, đã được TC2 phủ."
  ],
  "4-13": [
    "Đây là nghĩa của ký hiệu '–'.",
    "Đây là nghĩa của ký hiệu 'T'.",
    "Đây là nghĩa của ký hiệu 'X' ở phần action."
  ],
  "4-14": [
    "Transition PAUSED --stop--> STANDBY chưa được thực thi nên valid transitions coverage chưa đạt 100%.",
    "Cả 4 state đều được thăm, và valid transitions coverage chưa đạt 100%.",
    "Cả 4 state đều được thăm nên all states coverage đạt 100%."
  ],
  "4-15": [
    "4 là số valid transition.",
    "12 là tổng số ô của state table (3 state × 4 event).",
    "9 là 3 × 3; model có 4 event nên state table có 12 ô."
  ],
  "4-16": [
    "Chuỗi này chỉ gồm valid transition: Open → Closed → Locked → Closed → Open.",
    "Chuỗi này chỉ gồm valid transition: Open → Closed → Open → Closed → Locked.",
    "Chuỗi này chỉ gồm valid transition: Open → Closed → Locked → Closed → Locked."
  ],
  "4-17": [
    "All states coverage thường đạt được mà không cần thực thi mọi transition.",
    "All states coverage yếu hơn valid transitions coverage.",
    "All transitions coverage còn yêu cầu thử thực thi các invalid transition."
  ],
  "4-18": [
    "20% là phần statement chưa được thực thi.",
    "Còn 2 statement chưa được thực thi.",
    "Phải chia cho tổng số 10 executable statement: 8/10 = 80%."
  ],
  "4-19": [
    "100% statement coverage không bảo đảm mọi decision logic đã được kiểm thử.",
    "Statement testing có thể không phát hiện defect phụ thuộc dữ liệu.",
    "Chiều ngược lại mới đúng: 100% branch coverage kéo theo 100% statement coverage."
  ],
  "4-20": [
    "Nhánh ứng với kết quả false của decision chưa được thực thi.",
    "Mọi statement đã được thực thi nên đạt 100% statement coverage; phần chưa đạt là branch coverage.",
    "Mọi statement đã được thực thi nên đạt 100% statement coverage."
  ],
  "4-21": [
    "Đảo ngược: 100% statement coverage không kéo theo 100% branch coverage.",
    "Hai tiêu chí không tương đương; branch coverage subsumes statement coverage.",
    "Có quan hệ: branch coverage subsumes statement coverage."
  ],
  "4-22": [
    "Đây là điểm yếu: white-box testing có thể không phát hiện defects of omission.",
    "White-box testing dựa trên cấu trúc bên trong nên cần truy cập code hoặc design.",
    "White-box testing chính là nguồn cung cấp phép đo coverage khách quan."
  ],
  "4-23": [
    "Exploratory testing là thiết kế, thực thi và đánh giá test đồng thời trong khi tìm hiểu test object.",
    "Checklist-based testing dùng checklist các điều kiện cần kiểm tra.",
    "Equivalence partitioning là black-box test technique chia dữ liệu thành các partition."
  ],
  "4-24": [
    "Trong exploratory testing, test được thiết kế đồng thời với lúc thực thi, không phải thiết kế chi tiết từ trước.",
    "Dựa trên cấu trúc bên trong của code là white-box test technique.",
    "Exploratory testing dựa vào tester; mục 4.4.2 không giới hạn nó ở script tự động."
  ],
  "4-25": [
    "Session-based testing dùng test charter, không dùng bộ test procedure chi tiết.",
    "Decision table thuộc một black-box test technique (mục 4.2.3).",
    "Test completion report được tạo trong test completion (mục 5.3.2)."
  ],
  "4-26": [
    "Checklist nên được cập nhật thường xuyên dựa trên phân tích defect.",
    "Đảo ngược: checklist mức cao cho coverage có thể lớn hơn và repeatability thấp hơn.",
    "Checklist có thể dựa trên kinh nghiệm, hiểu biết về điều quan trọng với người dùng, hoặc về lý do phần mềm fail."
  ],
  "4-27": [
    "Đây không phải '3 C's' nêu trong mục 4.5.1.",
    "Đây không phải '3 C's' nêu trong mục 4.5.1.",
    "Đây không phải '3 C's' nêu trong mục 4.5.1."
  ],
  "4-28": [
    "State và transition thuộc state transition testing (mục 4.2.4), không phải định dạng acceptance criteria.",
    "Statement và branch thuộc white-box test techniques (mục 4.3).",
    "Card và Conversation là hai trong '3 C's' của user story (mục 4.5.1)."
  ],
  "4-29": [
    "Đây là negative test (link hết hạn); negative test được viết sau positive test.",
    "Đây là negative test (mật khẩu quá ngắn); negative test được viết sau positive test.",
    "Đây là non-functional test; non-functional quality characteristics được phủ sau cùng."
  ],
  "4-30": [
    "Test này ứng với acceptance criterion 3 nên thuộc user story.",
    "Test này ứng với acceptance criterion 1 nên thuộc user story.",
    "Test này ứng với acceptance criterion 2 nên thuộc user story."
  ],

  // ───────────── Chương 5 ─────────────
  "5-01": [
    "Các bước tái hiện failure nằm trong defect report (mục 5.5).",
    "Kết quả thực tế của test case được ghi khi thực thi test, không phải trong test plan.",
    "Test plan cho thấy testing tuân theo test policy và test strategy; nó không thay thế chúng."
  ],
  "5-02": [
    "Đây là đóng góp của tester trong release planning.",
    "Đây là đóng góp của tester trong release planning.",
    "Đây là đóng góp của tester trong release planning."
  ],
  "5-03": [
    "Đây là exit criterion (completion criteria).",
    "Đây là exit criterion (measure of thoroughness).",
    "Đây là exit criterion (completion criteria)."
  ],
  "5-04": [
    "Definition of Done là tên gọi của exit criteria trong Agile.",
    "Acceptance criteria là điều kiện để user story được stakeholders chấp nhận (mục 4.5.2).",
    "Test charter dùng trong session-based exploratory testing (mục 4.4.2)."
  ],
  "5-05": [
    "90 là 450 / 5, mới chỉ là một phần của tỉ lệ; phải nhân với 2.",
    "225 là một nửa của 450, không theo tỉ lệ 5:2.",
    "1125 là 450 × 5 / 2, tức đảo ngược tỉ lệ."
  ],
  "5-06": [
    "42 là giá trị của iteration gần nhất, không phải trung bình.",
    "48 là kéo dài xu hướng tăng; đề bài nêu dùng trung bình của ba iteration.",
    "108 là tổng của ba iteration, chưa chia 3."
  ],
  "5-07": [
    "E = 11 là trung bình cộng đơn giản (6 + 9 + 18) / 3; công thức đúng nhân m với 4 và chia 6.",
    "SD = 4 là (18 − 6) / 3; công thức đúng là (b − a) / 6.",
    "E = 9 chỉ là giá trị most likely, chưa áp dụng công thức."
  ],
  "5-08": [
    "Estimation based on ratios dùng tỉ lệ rút ra từ các dự án trước.",
    "Extrapolation ngoại suy từ số liệu đo sớm trong chính dự án hiện tại.",
    "Three-point estimation dùng ba ước lượng a, m, b và một công thức."
  ],
  "5-09": [
    "TC2 phụ thuộc TC3 nên không thể chạy đầu tiên.",
    "TC2 được chạy trước TC3, vi phạm dependency.",
    "TC4 (ưu tiên 1, không phụ thuộc) bị chạy sau TC3 và TC1 có ưu tiên thấp hơn."
  ],
  "5-10": [
    "Đây là thứ tự theo tổng coverage; sau TC1, TC2 chỉ thêm 1 requirement còn TC3 thêm 3.",
    "TC3 không phải test case có coverage cao nhất nên không chạy đầu.",
    "TC2 không phải test case có coverage cao nhất nên không chạy đầu."
  ],
  "5-11": [
    "Đảo ngược: test nhỏ, cô lập, nhanh nằm ở tầng đáy.",
    "Tầng càng cao thì test isolation càng thấp và thời gian thực thi càng cao.",
    "Tầng đáy thường cần nhiều test, tầng đỉnh chỉ cần ít."
  ],
  "5-12": [
    "Q1 chứa component tests và component integration tests.",
    "Q2 chứa functional tests, examples, user story tests, UX prototypes, API testing, simulations.",
    "Q4 chứa smoke tests và non-functional tests (trừ usability tests)."
  ],
  "5-13": [
    "Đây là hai hoạt động của risk analysis (mục 5.2.3).",
    "Đây là hai phần của risk control (mục 5.2.4).",
    "Đây là hai loại rủi ro (mục 5.2.2)."
  ],
  "5-14": [
    "Đây là project risk (people issues).",
    "Đây là project risk (supplier issues).",
    "Đây là project risk (organizational issues)."
  ],
  "5-15": [
    "Regression testing là một phần của việc giảm thiểu rủi ro bằng testing (mục 5.2.4).",
    "Không gì bảo đảm tìm được mọi defect.",
    "Mục 5.2.3 không nêu điều này."
  ],
  "5-16": [
    "Risk transfer là một lựa chọn ứng phó khác, không phải giảm thiểu bằng testing.",
    "Risk acceptance là một lựa chọn ứng phó khác, không phải giảm thiểu bằng testing.",
    "Xóa rủi ro khỏi risk register không phải hành động giảm thiểu rủi ro."
  ],
  "5-17": [
    "Requirements coverage là coverage metric.",
    "Test environment preparation progress là test progress metric.",
    "Cost of testing là cost metric."
  ],
  "5-18": [
    "Đây là nội dung của test progress report.",
    "Đây là nội dung của test progress report.",
    "Impediments và workarounds có trong cả hai loại báo cáo."
  ],
  "5-19": [
    "Verbal communication chỉ là một trong các lựa chọn và khó áp dụng khi nhóm cách xa nhau.",
    "Dashboard là một lựa chọn giao tiếp được nêu trong mục 5.3.3.",
    "Trạng thái testing cần được truyền đạt tới stakeholders."
  ],
  "5-20": [
    "Thiết kế test case thuộc test design.",
    "Ước lượng test effort thuộc test planning (mục 5.1.4).",
    "Mục 5.4 không nêu đây là việc của configuration management."
  ],
  "5-21": [
    "Đã có: WebShop v2.3, build 118, staging environment.",
    "Đã có: Severity High.",
    "Đã có ba bước thực hiện."
  ],
  "5-22": [
    "Đã có cả expected result và actual result.",
    "Đã có title tóm tắt anomaly.",
    "Đã có: Status Open."
  ],
  "5-23": [
    "Mục 5.5 không nêu đổ lỗi là mục tiêu của defect report.",
    "Defect report không thay thế test completion report.",
    "Không thể chứng minh test object hết defect (nguyên tắc 1, mục 1.3)."
  ],

  // ───────────── Chương 6 ─────────────
  "6-01": [
    "Test execution and coverage tools hỗ trợ automated test execution và coverage measurement.",
    "DevOps tools hỗ trợ delivery pipeline, workflow tracking, automated build, CI/CD.",
    "Collaboration tools hỗ trợ giao tiếp."
  ],
  "6-02": [
    "Test design and implementation tools hỗ trợ tạo test case, test data và test procedure.",
    "Non-functional testing tools cho phép thực hiện non-functional testing khó hoặc không thể làm thủ công.",
    "Test management tools hỗ trợ quản lý SDLC, requirements, tests, defects, configuration."
  ],
  "6-03": [
    "Static testing tools hỗ trợ review và static analysis.",
    "Test design and implementation tools hỗ trợ tạo test case, test data và test procedure.",
    "Collaboration tools hỗ trợ giao tiếp."
  ],
  "6-04": [
    "Bỏ qua tư duy phản biện của con người là một rủi ro, không phải lợi ích.",
    "Việc bảo trì test script vẫn tốn công; ước lượng sai công này là một rủi ro.",
    "Nhà cung cấp tool có thể ngừng kinh doanh, ngừng tool hoặc hỗ trợ kém; đây là một rủi ro."
  ],
  "6-05": [
    "Đây là một lợi ích của test automation.",
    "Đây là một lợi ích của test automation.",
    "Đây là một lợi ích của test automation."
  ],
  "6-06": [
    "Tình huống không nói gì về nhà cung cấp tool.",
    "Tình huống không nói gì về tool mã nguồn mở bị bỏ rơi.",
    "Tình huống không nói gì về tính tương thích với development platform."
  ]
};
