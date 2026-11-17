# AI-enabled QA Program: Theo dõi tiến độ

Nguồn: `AI-enabled QA Program (1).xlsx` (sheets: Capability Framework, TimeTracking, Beginner,
Intermediate_bk, Intermediate, Intermediate_Manual, Advanced).
Người theo dõi: Vinh Nguyen (track **Automation**). Cập nhật lần đầu: 2026-11-17.

Quy ước trạng thái: `[x]` xong · `[~]` đang làm / làm dở · `[ ]` chưa làm · `[?]` file không ghi rõ, cần Vinh xác nhận.
Trạng thái chỉ lấy từ cột Status/Notes và TimeTracking trong file Excel; mục nào không có bằng chứng thì để `[ ]` hoặc `[?]`.

---

## 1. Capability Framework (đích của chương trình)

| Level | Core competencies | Expected outcome |
|---|---|---|
| Beginner | AI Fundamentals; Prompt Engineering | Dùng AI hiệu quả cho công việc QA hằng ngày |
| Intermediate | Requirements Analysis; Test Design; Test Case Generation; Test Data Generation; Automation Development; Test Maintenance; Defect Analysis & Reporting; AI Output Evaluation & Validation; QA Decision Making | Dùng AI xuyên suốt các hoạt động QA, đánh giá/validate output, giữ human ownership |
| Advanced | Knowledge Management; Responsible AI & Governance; AI Coaching & Best Practices | Xây standard, framework tái sử dụng, governance, thúc đẩy adoption toàn tổ chức |

---

## 2. Roadmap theo tuần (Sheet "Capability Framework")

- [~] **Week 1 (18-Aug): Định nghĩa courses & assessment cho Beginner.** Ghi chú: "Almost Done", cần học hết các course rồi chốt courses + assessment.
  - [x] Research AI courses cho Beginner (Vinh 3h, Van 3h, W01)
  - [?] Học hết các course Beginner (Section 3.2)
  - [?] Chốt danh sách courses + assessment Beginner
- [?] **Week 2 (8-Sep): Thảo luận Input/Output (Requirements/Deliverables) cho Assessment; định nghĩa Knowledge Sharing scope/Best Practice.**
  Phân công: Manual = Tùng, Văn, Thạnh, a.Thuyên · Automation = Vinh, Đạt, Phúc, a.Thuyên.
  - [?] Chốt Input/Output của assessment (track Automation)
  - [?] Chốt Knowledge Sharing scope / Best Practice
- [~] **Week 3, 4 & 5: Chia sẻ slide theory; tiếp tục thảo luận Input/Output cho Assessment.**
  - [x] Theory: Manual Done
  - [x] Theory: Automation Done
  - [x] Exercise: Manual Done
  - [x] Exercise: Automation Done
  - [~] Assessment: In Progress
- [ ] **Week 6 (08-Oct):** Review các assessment đề xuất cho từng competency; định nghĩa final output cho cả course.
- [ ] **Week 7 (15-Oct):** Demo assessment cho competencies + course; wrap up theory, exercises, assessment.
- [ ] **Week 8 (22-Oct):** POC assessment.
- [ ] **Week 9 (28-Oct):** Final toàn bộ tài liệu và gửi Training team.
- [ ] **Week 10:** Launch course (Intermediate).

> Lưu ý: ngày hôm nay là 2026-11-17, đã qua mốc Week 9 (28-Oct) và Week 10. Trạng thái Week 6 trở đi trong file Excel đang để trống, cần cập nhật thực tế.

---

## 3. Beginner level

### 3.1 Khóa học đề xuất
| Category | Provider | Course | Mức |
|---|---|---|---|
| AI Foundation | OpenAI Academy | AI Foundations | Mandatory |
| AI Foundation | Anthropic Academy | AI Fluency: Framework & Foundations | Mandatory |
| AI Tool Fluency | Anthropic Academy | Claude 101 | Mandatory |
| AI Application | OpenAI Academy | Applied AI Foundations | Mandatory |
| AI Application | Coursera | Generative AI in Software Testing Training (cần đăng ký tài khoản + thực hành với testRigor) | Optional |
| Optional Deepening | Google Skills | Google Cloud Skills Boost (5 course, ~5h) | Optional |
| Optional Deepening | Microsoft Learn | Introduction to AI Concepts (+ gen AI & agents, Responsible AI, AI basics) | Optional |
| Optional Deepening | DeepLearning.AI | AI Prompting for Everyone | Optional |

Learning path: AI Literacy & Fluency → (ChatGPT: AI Foundations → Applied AI Foundations) và (Claude: AI Fluency → Claude 101) → AI-Assisted QA (Generative AI in Software Testing) → Intermediate.

### 3.2 Đầu việc cho từng course bắt buộc
Mỗi course cần 3 bằng chứng: (a) Practice evidence = link public chứa prompts đã dùng, (b) Certificate/badge hoàn thành, (c) áp dụng vào 1 task thật (chọn task, áp dụng, chia sẻ prompts + output).

| # | Course | Thời lượng | Prompts cần share | Học xong | Prompts link | Certificate | Real task |
|---|---|---|---|---|---|---|---|
| 1 | OpenAI Academy: AI Foundations | 70 phút | bài 1.2, 2.5, 3.4, 4.3, 4.5, 5.4 | [?] | [ ] | [ ] | [ ] |
| 2 | Anthropic: AI Fluency: Framework & Foundations | 4 giờ | bài 3, 6, 7, 10, 11 | [?] | [ ] | [ ] | [ ] |
| 3 | Anthropic: Claude 101 | 80 phút | toàn bộ prompts trong course | [?] | [ ] | [ ] | [ ] |
| 4 | OpenAI Academy: Applied AI Foundations | 2.5 giờ | toàn bộ prompts trong course | [?] | [ ] | [ ] | [ ] |

Nội dung phải nắm theo course:
- AI Foundations: LLM là gì, ChatGPT hoạt động ra sao, prompt rõ + context, review/refine output, dùng AI có trách nhiệm.
- AI Fluency: 4D (Delegation, Description, Discernment, Diligence), Automation/Augmentation/Agency, năng lực/giới hạn LLM, vòng Description-Discernment, Diligence (Creation, Transparency, Deployment).
- Claude 101: first conversation, prompt + refine, 3 kiểu làm việc trong Claude desktop, Projects/Skills/Artifacts, Connectors/Research, Claude Code/Claude in Chrome...
- Applied AI Foundations: plan workflow nhiều bước, reasoning, chọn building block (Projects, ChatGPT Work, Agents and Workflows, Skills & Scheduled Tasks), chia nhỏ mục tiêu, grounding, review, tạo AI Workflow Plan tái dùng được.

### 3.3 Đầu việc chương trình cho Beginner
- [~] Chốt danh sách course + assessment (xem Week 1)
- [ ] Làm rõ mục "Assessment / Certification Completion / Prompts used in the courses" trong sheet Beginner (hiện chỉ là tiêu đề, chưa có nội dung)
- [ ] Hoàn thiện sơ đồ Learning Path (sheet có 2 phiên bản lặp, cần thống nhất 1 bản)
- [ ] Xác nhận tổng thời lượng Beginner (ô công thức `=(70+240+80+150)/6` = ~90 phút/course, 4 course = 540 phút = 9 giờ)

---

## 4. Intermediate level (trọng tâm hiện tại)

### 4.1 Cấu trúc assessment và trọng số
| # | Nhóm | Trọng số | Tiêu chí |
|---|---|---|---|
| 1 | Skill Standard | 0.2 | A1 Naming Convention, A2 Structure Compliance, A3 Instruction Quality, A4 Reusability & Maintainability |
| 2 | AI Application & Enablement | 0.5 | B1 Task Decomposition, B2 Context & Knowledge Mgmt, B3 Skill Execution & Repeatability, B4 Exception Handling & Recovery, B5 AI Integration & Workflow Coverage, B6 Usability & Execution Efficiency |
| 3 | QA Output Quality | 0.3 | C1 Accuracy, C2 Completeness & Coverage, C3 Usability & Format, C4 Human Validation & Improvement |
| 4 | AI Safety & Responsible Use | 0 (gate) | Mandatory Pass/Fail |

Thang điểm: 1 Not Demonstrated · 2 Below Expectation · 3 Meets Intermediate Expectations · 4 Exceeds · 5 Exceptional.

### 4.2 Trạng thái định nghĩa rubric theo sheet
| Tiêu chí | Intermediate_bk (thang 1-5) | Intermediate_Manual (Pass/Fail) | Intermediate (Automation) |
|---|---|---|---|
| A1-A4 Skill Standard | [x] có mô tả mức 1/2/3/4/5 (A4 chỉ có mức 3 và 5) | [x] đã có điều kiện Đạt/Không đạt | [ ] cột Assessment trống |
| B1-B6 AI Application | [x] mô tả mức 1-5 | [x] đã có điều kiện Đạt/Không đạt | [ ] cột Assessment trống |
| C1-C4 QA Output | [~] chỉ có mức 3 và 5 (mức 1,2,4 trống) | [~] có Đạt/Không đạt, nhưng C1 đang viết riêng cho bài "tìm điểm mơ hồ" (Must ask / Nice to confirm) | [ ] cột Assessment trống |
| AI Safety & Responsible Use | [ ] chỉ có "Mandatory Pass/Fail Gate" | [ ] cột Pass/Fail trống | [ ] trống |

### 4.3 Đầu việc chi tiết (rút từ ghi chú cuối sheet + khoảng trống phát hiện được)

**Đã ghi trong file là việc cần làm:**
- [ ] 1. Áp dụng mô hình rubric cho các competency khác nhau (POC) → chọn mô hình phù hợp → dùng 1 rubric duy nhất
- [ ] 2. Review lại tiêu chí trong từng nhóm; chuyển thành dạng AI Assessor đánh giá được (Pre-condition: skill standard definition)
- [ ] 3. Chốt công thức tính điểm (2 option):
  - Option 1: Skill Standard = trung bình mọi skill; AI Application / QA Output = trung bình mọi competency; Final = 0.2·Skill + 0.5·AI App + 0.3·QA Output; Đạt khi Final > 3 và AI Safety = Pass
  - Option 2: tính điểm theo từng competency; Đạt khi không competency nào < 3 và AI Safety = Pass
- [ ] 4. Định nghĩa chi tiết AI Safety & Responsible Use (nội dung Đạt/Không đạt, cột đang trống ở mọi sheet)

**Khoảng trống phát hiện khi đọc file (đề xuất, cần Vinh xác nhận có làm không):**
- [ ] 5. Sheet `Intermediate` (bản Automation) chưa có tiêu chí Pass/Fail: cần viết A1-A4, B1-B6, C1-C4 cho track Automation (script, test maintenance, test data...), tham khảo bản `Intermediate_Manual`
- [ ] 6. Viết lại C1-C4 trong `Intermediate_Manual` theo hướng chung cho mọi competency (C1 hiện gắn riêng với bài ambiguity detection)
- [ ] 7. Điền các mức còn trống: A4 mức 1,2,4 và C1-C4 mức 1,2,4 ở sheet `Intermediate_bk` (nếu vẫn dùng thang 1-5)
- [ ] 8. Thống nhất thang đánh giá: 1-5 (bk) hay Pass/Fail (Manual) để không lệch với công thức điểm ở 4.3 mục 3
- [ ] 9. Dọn sheet: ký tự lạ "`" ở ô cạnh công thức, tiêu đề "Creteria" (đúng là Criteria), "Scoring Formular"
- [ ] 10. Xác định baseline công sức cho B6 (giảng viên đề xuất baseline từng bài tập)

### 4.4 Deliverables Intermediate theo kế hoạch tuần
- [x] Theory slides (Manual, Automation)
- [x] Exercises (Manual, Automation)
- [~] Assessment (In Progress)
- [ ] Final output cho toàn course (W6)
- [ ] Demo assessment (W7)
- [ ] POC assessment (W8)
- [ ] Tổng hợp tài liệu gửi Training team (W9)
- [ ] Launch course Intermediate (W10)

---

## 5. Advanced level: Expert capstone (7 stage)

Bài toán: xây AI-driven workflow + Agentic AI phân tích 1 website từ input hạn chế, sinh bộ deliverables manual + automation hoàn chỉnh và tự đánh giá chất lượng bằng metric độc lập.
Điểm cốt lõi: các deliverable phải giữ được liên kết logic (traceability), không chỉ sinh nội dung.

Input: Website URL + quyền truy cập, tài khoản test (nếu cần), business context, tài liệu có sẵn.
Sample URLs: `https://actp1.csc.edu.vn/` · `http://railwaysg1.somee.com/Page/HomePage.cshtml`

Ràng buộc:
- Sau khi tạo test case, AI tự upload lên Test Management Tool được chỉ định.
- Sau khi sinh automation script, user review/approve; sau approve AI tự commit và push lên repo.

Trạng thái chung: [ ] chưa bắt đầu (file không ghi tiến độ cho Advanced).

| Stage | Loại | Deliverables | Expert challenge | Trạng thái |
|---|---|---|---|---|
| 1. AI-powered Website Exploration | AI Workflow + Agentic AI | Website Sitemap; Page Inventory; UI Component Inventory; User Role & Access Matrix; Exploration Log | Agent biết đã khám phá đủ khi nào, không chỉ dừng khi hết link mới? | [ ] |
| 2. Intelligent Functional & Business Analysis | AI Workflow + Testing Eng. | Functional Inventory; Business Workflow Diagrams; Business Rules Catalog; Feature Dependency Matrix; Assumptions & Open Questions | Phân biệt được fact xác nhận và suy luận? | [ ] |
| 3. AI-driven Test Requirement Engineering | AI Workflow + Testing Eng. | Test Requirement Specification; Testing Scope & Exclusion; Test Risk Assessment; Requirement Priority Matrix; Requirement Source Mapping | Tìm được test requirement quan trọng không thể hiện trực tiếp trên UI? | [ ] |
| 4. Intelligent Test Design & Test Data | AI Workflow + Testing Eng. | Test Scenario Spec; Test Case Spec; Test Data Set; Test Design Technique Mapping; Test Case Review Report | Test case đủ tốt và đủ khả năng phát hiện defect? | [ ] |
| 5. Agentic Test Engineering | Agentic AI Core | Agent Architecture Diagram; Agent Workflow; Prompt/Agent Instructions; Shared Knowledge Structure; Execution Logs | Nhiều agent phối hợp mà không mâu thuẫn hay lặp việc? | [ ] |
| 6. AI-powered Test Automation | Agentic AI + Automation Eng. | Automation Feasibility Assessment; Automation Coverage Matrix; Automation Scripts; Execution Results; Automation Maintenance Recommendations | Script ổn định, maintainable, không chỉ chạy được 1 lần demo? | [ ] |
| 7. AI QA & Continuous Improvement | Expert Validation | Requirements Traceability Matrix; Test Coverage Report; Test Quality Assessment; AI Output Validation Report; Lessons Learned & Improvement Recommendations | Chứng minh bộ deliverable đáng tin bằng evidence/metric nào? | [ ] |

### 5.1 Checklist chi tiết từng stage
**Stage 1: Exploration**
- [ ] Crawl và khám phá các page
- [ ] Phân tích navigation, menu, form, button, link
- [ ] Nhận diện user role và chức năng truy cập được
- [ ] Chạy thử các user journey được phép
- [ ] Phát hiện page/chức năng chưa khám phá được
- [ ] Xuất 5 deliverables; định nghĩa tiêu chí "đã khám phá đủ"

**Stage 2: Functional & Business Analysis**
- [ ] Functional decomposition (module, feature, sub-feature)
- [ ] Xây business workflow
- [ ] Suy luận business rule và validation rule
- [ ] Xác định dependency giữa feature
- [ ] Gắn nhãn confirmed fact vs inferred assumption
- [ ] Xuất 5 deliverables

**Stage 3: Test Requirement Engineering**
- [ ] Xác định testing scope
- [ ] Phân tích positive / negative / boundary
- [ ] Xác định business rule cần verify
- [ ] Xem xét UI, API, integration, security, compatibility, performance
- [ ] Phân tích risk và ưu tiên
- [ ] Phát hiện requirement thiếu thông tin
- [ ] Xuất 5 deliverables

**Stage 4: Test Design & Test Data**
- [ ] Sinh test scenario
- [ ] Thiết kế test case chi tiết
- [ ] Áp dụng EP, BVA, decision table, state transition
- [ ] Sinh test data
- [ ] Xác định precondition và expected result
- [ ] Phát hiện duplicate/redundant test case
- [ ] Upload test case lên Test Management Tool
- [ ] Xuất 5 deliverables

**Stage 5: Agentic Test Engineering**
- [ ] Thiết kế role: Explorer, Analyst, Test Designer, Reviewer, Traceability Agent
- [ ] Thiết kế workflow và handoff giữa agent
- [ ] Quản lý shared context và artifacts
- [ ] Xây feedback loop
- [ ] Xử lý lỗi, retry, escalation sang người
- [ ] Xuất 5 deliverables

**Stage 6: Test Automation**
- [ ] Đánh giá automation candidate
- [ ] Chọn tool/framework (ví dụ Playwright, API testing tool, AI coding agent)
- [ ] Sinh script, xây reusable component
- [ ] Chạy test trên môi trường được cấp phép
- [ ] Phân tích kết quả và lỗi; đề xuất cải thiện script (self-healing/maintenance)
- [ ] User review/approve script, rồi AI commit và push lên repo
- [ ] Xuất 5 deliverables

**Stage 7: AI QA & Improvement**
- [ ] Kiểm tra traceability, requirement coverage
- [ ] Phát hiện missing scenario
- [ ] Kiểm tra hallucination và unsupported assumption
- [ ] Đánh giá chất lượng test case và độ tin cậy automation
- [ ] Đề xuất cải thiện toàn bộ testing package
- [ ] Xuất 5 deliverables

---

## 6. Time tracking của Vinh Nguyen (sheet TimeTracking)

| Week | Công việc | Giờ | Approved |
|---|---|---|---|
| W01 | Research AI courses cho Beginner | 3 | chưa |
| W03 | Create skill middle course_automation | 3 | chưa |
| W04 | Work on skill evaluator | 10 | chưa |
| W05 | Continued working on skill evaluator | 10 | chưa |
| W06 | Create template cho trainee (gồm safety gates & responsible usage) | 5 | chưa |
| | **Tổng** | **31** | |

- Ghi chú: Vinh không có dòng nào cho W02 (dù Week 2 có phân công track Automation) và cho W07 trở đi.
- [ ] Bổ sung giờ W02, W07+ nếu có làm
- [ ] Xin Approved cho các dòng trên

Tham chiếu: Van Phung (track Manual) ghi 7 dòng W01-W07, 18.5 giờ, cũng chưa có Approved.

---

## 7. Việc ưu tiên tiếp theo (đề xuất)
1. Cập nhật trạng thái thực tế Week 6-10 (file Excel đang trống).
2. Viết tiêu chí Pass/Fail cho track Automation (4.3 mục 5), vì bản Manual đã có sẵn làm mẫu.
3. Định nghĩa AI Safety & Responsible Use (4.3 mục 4), liên quan trực tiếp template trainee Vinh đã làm ở W06.
4. Chốt công thức điểm (4.3 mục 3) rồi mới POC.
5. Lên kế hoạch cho Advanced capstone (Stage 1-7).
