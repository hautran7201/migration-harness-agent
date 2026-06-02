Nếu bạn muốn **tận dụng Copilot tối đa thông qua VSCode Chat API**, thì tôi sẽ thiết kế khác với kiến trúc "agent tự quản lý knowledge base" ở trên.

Lúc này Harness đóng vai trò:

```text id="u3sctm"
Orchestrator
```

Copilot đóng vai trò:

```text id="p7j6jg"
Researcher
Planner
Contract Generator
Code Migration Agent
```

---

# Kiến trúc mới

```text id="iwlt5w"
User Query
    ↓

Harness

    ↓

VSCode Chat API
    ↓

Copilot

    ↓

Proposal
    ↓

Human Review
    ↓

Contract
    ↓

Human Approval
    ↓

Migration
    ↓

Build
    ↓

Repair Loop
```

---

# Tư tưởng thiết kế

Thay vì:

```text id="lj72gg"
Knowledge Base
Rule Packs
Migration Guides
```

do Harness quản lý.

Ta chuyển thành:

```text id="j4jg4n"
Copilot Research
```

---

Ví dụ user:

```text id="yvqw7n"
Upgrade React Query lên latest
```

Harness không biết gì về React Query.

Harness hỏi Copilot:

```text id="0cd5ce"
Analyze the repository and propose a migration
for React Query to the latest supported version.

Find:

- current version
- target version
- breaking changes
- migration strategy
- affected files
- risk level
```

---

# Phase 1 — Discovery

Harness thu thập:

```text id="v22r1u"
package.json

pnpm-lock.yaml

workspace files
```

---

Rồi gửi cho Copilot.

Prompt:

```text id="hjkmxv"
Analyze the project.

Current dependencies:

...

User request:

Upgrade React Query to latest.

Determine:

- current version
- latest version
- migration scope
- risk
```

---

# Copilot sử dụng Internet Search

Copilot sẽ tự:

```text id="0ecny4"
search docs

search release notes

search migration guides
```

---

Output:

```json id="pjlwmh"
{
  "library": "react-query",
  "currentVersion": "3.39.0",
  "targetVersion": "5.52.2",
  "risk": "medium"
}
```

---

# Phase 2 — Breaking Change Discovery

Harness tiếp tục gọi Copilot.

Prompt:

```text id="2bkqg5"
Identify all breaking changes between:

3.39.0
and
5.52.2

Return structured JSON.
```

---

Output:

```json id="wp4n0u"
{
  "breakingChanges": [
    {
      "type": "import",
      "description": "react-query renamed"
    },
    {
      "type": "api",
      "description": "useQuery signature changed"
    }
  ]
}
```

---

# Phase 3 — Contract Generation

Harness gửi:

```json id="e7mh2u"
project info

breaking changes

repository analysis
```

---

Prompt:

```text id="6b6q94"
Generate a migration contract.
```

---

Output:

```yaml id="z30v70"
name: React Query v3 to v5 Migration
library: react-query
from: 3.39.0
to: 5.52.2

allowed_imports:
  - "@tanstack/react-query"

forbidden_imports:
  - "react-query"

allowed_packages:
  "@tanstack/react-query": "5.52.2"

breaking_changes:
  - old: "cacheTime"
    new: "gcTime"
    description: "cacheTime option is renamed to gcTime"
  - old: "useQuery(key, fn)"
    new: "useQuery({ queryKey, queryFn })"
    description: "useQuery now only accepts an options object"
  - old: "useMutation(fn)"
    new: "useMutation({ mutationFn })"
    description: "useMutation now only accepts an options object"

affected_patterns:
  - "useQuery"
  - "useMutation"
  - "QueryClientProvider"
  - "cacheTime"

success_criteria:
  - name: build
    type: build
    required: true
  - name: imports
    type: import_check
    required: true

constraints:
  - rule: "Do not introduce any new external libraries"
    type: forbidden
```

---

# Phase 4 — Contract Explanation

Tiếp tục dùng Copilot.

Prompt:

```text id="wjlwmj"
Explain this contract
for a developer review.
```

---

Output:

```text id="y70t3l"
This migration will:

- upgrade React Query
- rewrite imports
- update useQuery usage

Expected risk:
medium

Affected files:
37
```

---

# Human Review

UI:

```text id="6k2tk5"
Migration Proposal

Current:
3.39.0

Target:
5.52.2

Risk:
Medium

Breaking Changes:
...
```

---

Actions:

```text id="jlwmm3"
Approve

Edit

Reject
```

---

# Phase 5 — Execution Plan Generation

Sau khi approve.

Harness gọi Copilot.

Prompt:

```text id="s1gqkt"
Generate execution plan
for this contract.
```

---

Output:

```yaml id="zhkfoi"
steps:

  - update dependency

  - rewrite imports

  - migrate useQuery

  - migrate useMutation

  - build

  - repair
```

---

# Human Approval lần 2

Quan trọng.

Người dùng phải thấy:

```text id="pk7n5k"
Agent will perform:

1.
2.
3.
...
```

---

# Phase 6 — Migration Execution (Phase này đã được build)


Nếu xác định **Copilot là brain**, tôi sẽ:

### Không build

```text id="n3r0m4"
Rule Packs
Breaking Change DB
Migration KB
```

trong giai đoạn đầu.

---

Tận dụng:

```text id="it4bnv"
Copilot Internet Search

Copilot Reasoning

Copilot Code Generation
```

---

Harness chỉ giữ:

```text id="l0bz4s"
Contract

Execution Plan

Build Oracle

Human Approval
```

Đây là MVP tốt nhất để ra sản phẩm nhanh vì phần khó nhất (nghiên cứu migration guide, tìm breaking changes, lập kế hoạch) được đẩy sang Copilot, còn Harness tập trung vào orchestration, kiểm soát phạm vi, human-in-the-loop và xác thực bằng build/test thực tế.

---

# Chi tiết thiết kế và triển khai (Bổ sung)

Để hiện thực hóa tài liệu trên, chúng ta cần thiết kế và chỉnh sửa các thành phần chi tiết sau:

## 1. Thành phần mới: `ContractGenerator` (`hauth2/src/contract/generator.ts`)
Lớp này chịu trách nhiệm điều phối việc sinh contract tự động qua VS Code Language Model API:
- **`discoverCurrentVersion(library: string)`**: Đọc file `package.json` của workspace để tự động phát hiện phiên bản hiện tại của thư viện cần migrate.
- **`discoverTargetVersion(library: string, currentVersion: string)`**: Gửi prompt yêu cầu Copilot xác định phiên bản đích ổn định nhất (latest stable) hoặc nâng cấp lớn (major update) phù hợp.
- **`discoverBreakingChanges(library: string, from: string, to: string)`**: Gửi prompt yêu cầu Copilot phân tích các thay đổi lớn giữa hai phiên bản (API, imports, syntax).
- **`generateContract(library: string, from: string, to: string, breakingChanges: any)`**: Yêu cầu Copilot sinh ra file migration contract theo đúng định dạng YAML mà `ContractLoader` hỗ trợ.
- **`explainContract(contractYaml: string)`**: Yêu cầu Copilot giải thích tóm tắt về contract bằng tiếng Việt hoặc tiếng Anh để nhà phát triển review.
- **`generateExecutionPlan(contract: MigrationContract)`**: Sinh danh sách các bước thực thi chi tiết dựa trên contract được phê duyệt.

## 2. Giao diện Chat & Tương tác người dùng
- Thêm lệnh mới trong Copilot Chat: `/generate [library]`
- Nếu không truyền `library`, Harness sẽ đọc `package.json` và hiển thị danh sách các thư viện phụ thuộc để người dùng chọn hoặc hướng dẫn nhập liệu.
- Sau khi hoàn thành các Phase 1-4, Harness sẽ hiển thị trong khung chat:
  - Tóm tắt đề xuất nâng cấp (Thư viện, Bản cũ ➔ Bản mới, Mức độ rủi ro, Breaking Changes chính).
  - Đường dẫn đến file contract vừa sinh (lưu ở `migration/generated-<library>.yaml`).
  - Các nút hành động (dùng Markdown Command Links):
    - `[Approve Proposal](command:hauth2.approveContract?...)`
    - `[Edit Contract File](command:vscode.open?...)` để mở trực tiếp file contract và chỉnh sửa.
    - `[Reject Proposal](command:hauth2.rejectContract)`

## 3. Quy trình Phê duyệt & Lập kế hoạch thực thi (Phase 5)
Khi người dùng bấm **Approve**:
- Đăng ký contract này làm `activeContract` của Harness.
- Gửi yêu cầu sinh Execution Plan đến Copilot.
- Hiển thị danh sách các bước thực thi chi tiết.
- Hiển thị hộp thoại xác nhận lần 2 (Human Approval):
  - Nút `[Start Migration]` để bắt đầu chạy State Machine thực hiện nâng cấp.
  - Nút `[Cancel]`.
