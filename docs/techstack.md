# Tech stack tôi sẽ dùng năm 2026 cho bài toán của bạn

## Core

```text
TypeScript
Node 22+
```

---

## IDE

```text
VSCode Extension API
VSCode Chat API
```

---

## Agent Runtime

```text
LangGraphJS
```

hoặc tự viết state machine.

Thực ra với migration tôi còn thích state machine hơn LangGraph.

```text
ANALYZE
PLAN
PATCH
BUILD
VERIFY
REPAIR
DONE
```

---

## Context Engine

```text
Git Nexus
Tree-sitter
```

Tree-sitter cực kỳ hữu ích để cắt context chính xác.

---

## Deterministic Migration

```text
Grit
jscodeshift
ts-morph
```

---

## MCP

```text
Filesystem MCP
Git MCP
Build MCP
Documentation MCP
Package MCP
```

---

## Build Validation

```text
pnpm
tsc
eslint
vitest
playwright
```

---

## Knowledge Base

```text
SQLite
```

hoặc

```text
DuckDB
```

để lưu:

```text
migration rules
build failures
successful fixes
```

---

# Kiến trúc tôi đánh giá tối ưu nhất

```text
VSCode Extension (TS)

    ↓

Agent State Machine

    ↓

Git Nexus
Grit
MCP

    ↓

Copilot Chat API

    ↓

Patch

    ↓

Build Runner

    ↓

Repair Loop
```

Không cần Python.

Chỉ cân nhắc Python nếu tương lai bạn muốn biến hệ thống thành một **platform agent độc lập ngoài IDE**, chạy trên server, có nhiều agent cộng tác và workflow nghiên cứu/phân tích phức tạp. Với mục tiêu hiện tại là harness cho migration sử dụng Copilot trong VSCode, TypeScript là lựa chọn phù hợp hơn.
