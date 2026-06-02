Bài toán của bạn thực ra không phải là "migration code", mà là xây dựng một **Migration Execution Harness** có khả năng:

1. Hiểu migration spec.
2. Ép Copilot chỉ sử dụng đúng version/package được yêu cầu.
3. Giảm hallucination khi sửa code.
4. Quản lý context lớn.
5. Validate liên tục bằng build/test.
6. Tận dụng Grit, Git Nexus, MCP, VSCode Chat API và khả năng agentic của Copilot.

Tôi sẽ thiết kế theo hướng giống một hệ thống CI-driven autonomous migration agent hơn là chat agent đơn thuần.

---

# Kiến trúc tổng thể

```text
                   ┌─────────────────┐
                   │ Migration Spec  │
                   └────────┬────────┘
                            │
                            ▼
                ┌─────────────────────┐
                │ Migration Planner   │
                │ (Grit + Rules)      │
                └────────┬────────────┘
                         │
         ┌───────────────┼────────────────┐
         ▼               ▼                ▼

   Dependency      Code Analysis      Knowledge
   Resolver         (Git Nexus)         Layer

         └───────────────┬────────────────┘
                         ▼

              ┌───────────────────┐
              │ Execution Harness │
              └─────────┬─────────┘
                        │
                        ▼

               VSCode Chat API
                    Copilot

                        │
                        ▼

              Patch / Code Edit

                        │
                        ▼

                Build Validator

                        │
         ┌──────────────┼─────────────┐
         ▼                            ▼

    Success                    Failure Analysis

         ▲                            │
         └──────── Retry Loop ────────┘
```

---

# Nguyên tắc số 1: Không để Copilot tự quyết version

Đây là nguồn hallucination lớn nhất.

Sai:

```text
Migrate React Query v3 -> v5
```

Copilot sẽ tự đoán.

Đúng:

```json
{
  "migration": "react-query",
  "from": "3.39.0",
  "to": "5.52.2",
  "allowedPackages": {
    "@tanstack/react-query": "5.52.2"
  },
  "forbiddenPackages": [
    "react-query"
  ]
}
```

Harness phải inject context này vào mọi prompt.

---

# Tạo Migration Contract

Trước khi gọi Copilot:

```yaml
migration_contract:
  library: react-query

  target_version: 5.52.2

  allowed_imports:
    - "@tanstack/react-query"

  forbidden_imports:
    - "react-query"

  success_criteria:
    - npm build passes
    - no TS errors
    - all imports migrated

  constraints:
    - do not introduce new libraries
    - do not change business logic
```

Contract này là nguồn sự thật duy nhất.

Không cho Copilot tự suy luận.

---

# Sử dụng Grit làm deterministic transformation

Tôi sẽ chia:

### Grit

80%

* import rewrite
* API rename
* codemod

### Copilot

20%

* semantic fixes
* business code adjustments
* edge cases

Ví dụ:

```text
Grit:
useQuery(key, fn)

=>

useQuery({
 queryKey:key,
 queryFn:fn
})
```

Copilot chỉ xử lý:

```text
custom wrapper
```

mà Grit không hiểu.

---

# Tận dụng Git Nexus

Git Nexus nên đóng vai trò:

## Dependency Graph

```text
Affected files
Affected packages
Affected modules
```

Thay vì đưa cả repo.

Ví dụ:

```json
{
  "changed_packages": [
    "ui",
    "dashboard"
  ],

  "affected_files": [
    "src/hooks/useUser.ts",
    "src/pages/Home.tsx"
  ]
}
```

Copilot chỉ nhận đúng vùng ảnh hưởng.

---

# Context Compression Layer

Đây là phần quan trọng nhất.

Không gửi source code hàng ngàn file.

Tạo:

```text
Migration Memory
```

ví dụ:

```yaml
repo_summary:
  framework: nextjs
  package_manager: pnpm

migration:
  react-query-v5

affected_patterns:
  - useQuery
  - useMutation
  - QueryClientProvider

current_progress:
  completed:
    - hooks/*
  pending:
    - pages/*
```

Copilot chỉ cần summary.

---

# Retrieval Layer

Harness nên có MCP retrieval.

Không gửi toàn bộ docs.

Thay vào đó:

```text
retrieve:
 react-query migration guide
```

trả về:

```text
Rule 1:
queryKey required

Rule 2:
queryFn required

Rule 3:
cacheTime renamed
```

Rồi inject.

---

# MCP Tooling

Tôi sẽ dùng 4 MCP.

## 1. Filesystem MCP

```text
read_file
write_file
search_code
```

---

## 2. Package MCP

```text
npm view
pnpm why
package graph
```

Ví dụ:

```text
@tanstack/react-query@5.52.2
```

được verify trước.

---

## 3. Build MCP

```text
npm build
pnpm build

npm test

tsc
```

Copilot không được nói build pass.

Harness tự verify.

---

## 4. Documentation MCP

Truy xuất:

* official migration guide
* release notes
* API docs

không dùng web search chung chung.

---

# Workflow Agent Loop

## Phase 1

Analyze

```text
Git Nexus
```

↓

```text
Affected files
```

---

## Phase 2

Plan

```text
Grit
```

↓

```text
Migration plan
```

---

## Phase 3

Execute

```text
VSCode Chat API
```

↓

```text
Copilot generates patch
```

---

## Phase 4

Validate

```text
build
lint
test
```

---

## Phase 5

Root Cause Analysis

Nếu fail:

```text
Collect:
- compile errors
- stack traces
- failing files
```

↓

Copilot receives only failures.

Ví dụ:

```text
Build failed:

src/hooks/useUser.ts

Error:
Property cacheTime does not exist.

Migration contract:
cacheTime => gcTime

Fix only this error.
```

Không gửi toàn bộ repo lần nữa.

---

# Error-Driven Repair Loop

Thay vì:

```text
Fix migration
```

Dùng:

```text
Objective:
Fix exactly 3 TypeScript errors.

Constraints:
- Target version 5.52.2
- Do not modify unrelated files

Errors:
...
```

Hallucination giảm rất mạnh.

---

# Skill-based Prompting

Tạo skill riêng.

## Dependency Skill

```text
You are dependency migration specialist.
```

---

## TypeScript Skill

```text
You are TypeScript compiler error fixer.
```

---

## Build Skill

```text
You are build failure analyzer.
```

---

## Test Skill

```text
You are test migration specialist.
```

Copilot chuyển role theo phase.

---

# State Machine

Không dùng agent tự do.

```text
ANALYZE
   ↓
PLAN
   ↓
PATCH
   ↓
BUILD
   ↓
VERIFY
   ↓
DONE
```

Nếu fail:

```text
VERIFY
   ↓
ERROR_ANALYSIS
   ↓
PATCH
```

Không cho nhảy lung tung.

---

# Context Window Strategy

Không gửi:

```text
50 files
```

Gửi:

```text
Current file
Related interfaces
Migration contract
Compiler errors
```

Ví dụ:

```text
File:
useUser.ts

Related Type:
UserQueryOptions

Migration Rules:
...

Errors:
...
```

---

# Một cải tiến rất mạnh: Migration Knowledge Base

Sinh tự động:

```text
migration/
   react-query-v5.yaml
   next15.yaml
   angular18.yaml
```

Ví dụ:

```yaml
breaking_changes:

- old: cacheTime
  new: gcTime

- old: useQuery(key, fn)
  new: useQuery({
      queryKey,
      queryFn
    })
```

Harness luôn inject.

Không để Copilot nhớ từ training.

---

# Prompt cuối cùng tôi sẽ dùng

```text
TASK:
Migrate code to React Query 5.52.2

CONTRACT:
- Only use @tanstack/react-query@5.52.2
- No new dependencies
- Preserve business logic

MIGRATION RULES:
- cacheTime -> gcTime
- queryKey required
- queryFn required

TARGET FILE:
src/hooks/useUser.ts

BUILD ERRORS:
...

OUTPUT:
Provide minimal patch only.
```

Đây là kiểu prompt có tỷ lệ thành công cao hơn nhiều so với "please migrate this project".

# Kết luận

Nếu mục tiêu là **migration agent production-grade**, tôi sẽ dùng chiến lược:

**Grit (deterministic codemod) → Git Nexus (impact analysis) → MCP Documentation (official migration rules) → VSCode Chat API/Copilot (semantic fixes) → Build MCP (ground truth) → Error-driven repair loop.**

Điểm quan trọng nhất để giảm hallucination là:

1. **Migration Contract** (nguồn sự thật duy nhất).
2. **Official migration knowledge base** thay vì để Copilot nhớ.
3. **Build/Test làm oracle**, không tin lời Copilot.
4. **Context tối thiểu theo file + compiler error**, không nhồi cả repo.
5. **State machine cố định**, không cho agent tự do suy luận workflow.
