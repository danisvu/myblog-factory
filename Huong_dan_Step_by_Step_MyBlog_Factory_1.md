# The Factory Model — Hướng dẫn XÂY DỰNG Step-by-Step cho Newbie

> **Dự án thực hành: Personal Blog**
> Áp dụng toàn bộ 6 stages của Factory Model để xây một blog cá nhân từ A-Z

---

## 📖 Mục lục

- [Phần 0: Tổng quan trước khi bắt đầu](#phần-0-tổng-quan-trước-khi-bắt-đầu)
- [Phần 1: Giới thiệu dự án Personal Blog](#phần-1-giới-thiệu-dự-án-personal-blog)
- [Phần 2: Bản đồ 90 ngày — bạn sẽ đi qua gì?](#phần-2-bản-đồ-90-ngày)
- [STAGE 0: Audit & Foundations](#stage-0-audit--foundations-tuần-1)
- [STAGE 1: Single Agent Mastery](#stage-1-single-agent-mastery-tuần-12)
- [STAGE 2: Spec Discipline](#stage-2-spec-discipline-tuần-23)
- [STAGE 3: Quality Gates](#stage-3-quality-gates-tuần-34)
- [STAGE 4: Parallel Agents](#stage-4-parallel-agents-tuần-46)
- [STAGE 5: Compound Learning](#stage-5-compound-learning-tuần-6)
- [STAGE 6: Scale & Specialization](#stage-6-scale--specialization-tháng-3)
- [Bảng thuật ngữ cho newbie](#bảng-thuật-ngữ-cho-newbie)
- [Troubleshooting thường gặp](#troubleshooting-thường-gặp)

---

## Phần 0: Tổng quan trước khi bắt đầu

### Bạn là ai trong mô hình này?

Hãy tưởng tượng bạn là **giám đốc một nhà máy ô tô**, không phải công nhân lắp ráp.

- **Ngày xưa** (coding truyền thống): Bạn tự tay lắp từng con ốc — viết từng dòng code.
- **Bây giờ** (Factory Model): Bạn **thiết kế dây chuyền sản xuất**. Robot (AI agents) làm lắp ráp. Bạn:
  1. Viết bản vẽ thiết kế (spec)
  2. Giao task cho robot
  3. Kiểm tra sản phẩm (review)
  4. Cải tiến dây chuyền khi thấy lỗi (quality gates)

**3 nguyên tắc vàng đọc trước khi bắt đầu:**

| Nguyên tắc | Ý nghĩa thực tế |
|---|---|
| **Đừng nhảy stage** | Stage 1 → 2 → 3... Không được bỏ qua. Nhảy là chết. |
| **Component sinh ra từ pain point thực** | Không viết AGENTS.md khi chưa có lỗi. Không setup hook khi chưa gặp bug. |
| **Trust but verify** | AI làm rất nhanh, nhưng sai rất tự tin. Bạn phải review. |

### Trước khi bắt đầu — những thứ cần cài đặt

Vì bạn biết git/terminal cơ bản rồi, đây là checklist nhanh:

**Công cụ bắt buộc:**
- [ ] Node.js v20+ (kiểm tra: `node -v`)
- [ ] Git (kiểm tra: `git --version`)
- [ ] VS Code hoặc IDE bạn thích
- [ ] Tài khoản GitHub

**Cài Claude Code (đây là AI agent chính bạn sẽ dùng):**

```bash
npm install -g @anthropic-ai/claude-code
```

Sau đó mở terminal, gõ `claude` để xác nhận cài đặt ổn.

> 💡 **Giải thích cho newbie:** Claude Code là một CLI tool (command-line interface). Nó chạy trong terminal, không có giao diện đẹp như ChatGPT. Nhưng nó mạnh hơn nhiều — nó có thể đọc file, sửa file, chạy lệnh trong máy bạn. Nghĩ về nó như một junior developer làm việc cùng bạn.

**Đăng ký tài khoản:**
- Mua Claude Code subscription ($20-100/tháng tuỳ plan) tại https://claude.com
- Lần đầu chạy `claude`, nó sẽ hỏi login — làm theo hướng dẫn

**Cài GitHub CLI (để agent tạo PRs):**

```bash
# macOS
brew install gh

# Ubuntu/Debian
sudo apt install gh

# Windows: download từ https://cli.github.com/
```

Login: `gh auth login`

---

## Phần 1: Giới thiệu dự án Personal Blog

### Dự án là gì?

Chúng ta sẽ xây **"MyBlog"** — một blog cá nhân đơn giản nhưng đủ thực tế để học tất cả các stage.

**Tính năng dự kiến (theo thứ tự ship):**

| Stage | Feature |
|---|---|
| Stage 0 | Setup project rỗng |
| Stage 1 | Health endpoint đầu tiên (task nhỏ nhất) |
| Stage 2 | CRUD bài viết (Create/Read/Update/Delete posts) |
| Stage 3 | Comments trên bài viết |
| Stage 4 | Tags + Search + Pagination (3 features parallel) |
| Stage 5 | Draft posts + Rich editor (sử dụng compound learning) |
| Stage 6 | Mobile companion app (scale cross-platform) |

### Tech stack

Đơn giản, dễ hiểu cho newbie:

- **Backend:** Node.js + Express (framework web phổ biến nhất)
- **Database:** SQLite với better-sqlite3 (không cần cài server database)
- **Testing:** Node built-in test runner (không cần Jest/Vitest)
- **Frontend (Stage 5+):** HTML/JS đơn giản, sau đó React
- **Mobile (Stage 6):** React Native + Expo

> 💡 **Tại sao chọn stack này?** SQLite = 1 file, không cần cài server. Express = quen thuộc. Node test = không cần cài thêm gì. Mục tiêu là học Factory Model, không phải đấu vật với infrastructure.

### Kiến trúc cuối cùng (để bạn hình dung)

```
MyBlog/
├── apps/
│   ├── web/          (Node.js + Express + SQLite)
│   └── mobile/       (React Native - chỉ Stage 6)
├── packages/
│   └── shared/       (types, validation)
├── specs/            (specs cho mọi feature)
├── CLAUDE.md         (chỉ dẫn cho AI)
├── AGENTS.md         (memory của factory)
└── .github/
    └── workflows/    (CI/CD)
```

---

## Phần 2: Bản đồ 90 ngày

Đây là timeline thực tế. Đừng sợ — không cần làm full-time.

```
┌──────────────────────────────────────────────────────────────┐
│  TUẦN 1:     Stage 0 — Setup môi trường, tools, repo         │
│              Deliverable: Repo rỗng chạy được `npm test`     │
│                                                              │
│  TUẦN 1-2:   Stage 1 — Single Agent Mastery                  │
│              Deliverable: 5 tasks ship solo với 1 agent      │
│              Project: Health endpoint + CRUD đơn giản        │
│                                                              │
│  TUẦN 3:     Stage 2 — Spec Discipline                       │
│              Deliverable: SPEC_TEMPLATE + 3 specs            │
│              Project: Full CRUD posts                        │
│                                                              │
│  TUẦN 3-4:   Stage 3 — Quality Gates                         │
│              Deliverable: CI + hooks + review bot            │
│              Project: Comments feature                       │
│                                                              │
│  TUẦN 4-6:   Stage 4 — Parallel Agents                       │
│              Deliverable: 3 agents chạy song song            │
│              Project: Tags + Search + Pagination             │
│                                                              │
│  TUẦN 6-8:   Stage 5 — Compound Learning                     │
│              Deliverable: AGENTS.md v1 + retro cadence       │
│              Project: Draft posts + Rich editor              │
│                                                              │
│  TUẦN 9+:    Stage 6 — Scale & Specialization                │
│              Deliverable: Mobile app + monorepo              │
└──────────────────────────────────────────────────────────────┘
```

**Quy tắc quan trọng:** Mỗi stage có **Exit Criteria** — điều kiện cụ thể phải đạt trước khi qua stage tiếp theo. Không đạt = ở lại, không được tự ủi.

---

## STAGE 0: Audit & Foundations (Tuần 1)

### 🎯 Mục tiêu stage này

Tạo một "sàn nhà máy" sạch sẽ. Nếu nhà máy dơ, robot (AI agent) sẽ trượt ngã.

**Deliverable cuối stage:** Một repo rỗng nhưng chạy được `npm install && npm test` trong <5 phút từ máy mới.

### ⏱️ Thời gian ước tính: 3-6 giờ

### Bước 0.1 — Tạo repo trên GitHub

1. Vào github.com → New repository
2. Tên: `myblog-factory`
3. Public (hoặc Private tuỳ bạn)
4. ✅ Add README
5. ✅ Add .gitignore → chọn Node
6. Create repository

Clone về máy:

```bash
git clone https://github.com/YOUR_USERNAME/myblog-factory.git
cd myblog-factory
```

### Bước 0.2 — Khởi tạo Node project

```bash
npm init -y
```

Mở `package.json` và sửa thành:

```json
{
  "name": "myblog-factory",
  "version": "0.1.0",
  "description": "Personal blog built with The Factory Model",
  "main": "server.js",
  "type": "commonjs",
  "scripts": {
    "start": "node server.js",
    "test": "node --test tests/",
    "lint": "echo 'Lint will be added in Stage 3' && exit 0"
  },
  "dependencies": {},
  "devDependencies": {}
}
```

> 💡 **Giải thích:** `"type": "commonjs"` nghĩa là dùng `require()` kiểu cũ, đơn giản hơn ESM cho newbie. Script `lint` trả về 0 (success) để `npm run lint` không crash — sẽ implement thật ở Stage 3.

Cài dependencies:

```bash
npm install express better-sqlite3
```

### Bước 0.3 — Tạo cấu trúc thư mục

```bash
mkdir -p src tests specs docs
touch src/server.js tests/smoke.test.js
```

Viết `src/server.js` siêu đơn giản (bạn tự viết, chưa dùng AI):

```javascript
'use strict';
const express = require('express');

const app = express();
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server on :${PORT}`));
}

module.exports = { app };
```

Viết `tests/smoke.test.js`:

```javascript
'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const { app } = require('../src/server');

test('app object is created', () => {
  assert.ok(app);
  assert.strictEqual(typeof app, 'function');
});
```

### Bước 0.4 — Kiểm tra hoạt động

```bash
npm test
```

Phải thấy `# pass 1` — nghĩa là tests pass. Nếu fail, kiểm tra lại các bước trên.

Chạy thử server:

```bash
npm start
```

Mở terminal khác:

```bash
curl http://localhost:3000/api/health
```

Phải thấy JSON `{"status":"ok","timestamp":"..."}`. Ctrl+C để tắt server.

### Bước 0.5 — Tạo README đầu tiên

Sửa `README.md`:

```markdown
# MyBlog — Personal Blog

A personal blog built using The Factory Model.

## Tech Stack
- Node.js v20+ with Express
- SQLite (better-sqlite3)
- Built-in Node test runner

## Development

    npm install
    npm test      # Run tests
    npm start     # Start server on :3000

## Project Structure
- `src/`     — Application code
- `tests/`   — Test files
- `specs/`   — Feature specifications
- `docs/`    — Documentation

## Current Status
Stage 0 — Foundation setup complete.
```

### Bước 0.6 — Branch protection trên GitHub

Đây là **"khoá cửa kho"** — ngăn agent push trực tiếp lên main.

1. GitHub repo → Settings → Branches
2. Branch protection rules → Add rule
3. Branch name pattern: `main`
4. ✅ Require a pull request before merging
5. ✅ Require approvals (1)
6. Save changes

> 💡 **Tại sao quan trọng:** Khi bạn bắt đầu cho agent chạy tự động, bạn KHÔNG muốn nó merge rác vào main. Branch protection bắt buộc mọi thay đổi phải qua PR — có cơ hội để bạn review.

### Bước 0.7 — Thêm .nvmrc (pin Node version)

```bash
node -v > .nvmrc
# File .nvmrc giờ chứa version Node của bạn, ví dụ "v20.11.0"
```

> 💡 **Giải thích:** Agent sau này sẽ cần chạy đúng version Node. File `.nvmrc` giúp ai clone repo cũng dùng đúng version (nếu họ có `nvm`).

### Bước 0.8 — Commit và push

```bash
git add .
git commit -m "feat: stage 0 foundation setup"
git push origin main
```

Nếu bị block do branch protection, bạn cần push branch mới và merge qua PR:

```bash
git checkout -b feat/stage-0-setup
git push origin feat/stage-0-setup
# Vào GitHub → tạo PR → approve chính mình → merge
```

### ✅ Exit Criteria Stage 0

Trước khi qua Stage 1, tự kiểm tra:

- [ ] `git clone` repo về máy mới, `npm install && npm test` pass trong <5 phút
- [ ] `npm start` chạy, `/api/health` trả JSON
- [ ] Main branch có protection (push trực tiếp bị từ chối)
- [ ] README mô tả rõ cách chạy project
- [ ] Claude Code cài xong, `claude` lệnh chạy được

**KHÔNG đạt đủ 5 items trên = ở lại Stage 0.** Đây là nền móng, sơ hở là sập cả nhà sau này.

---

## STAGE 1: Single Agent Mastery (Tuần 1-2)

### 🎯 Mục tiêu stage này

Làm quen với 1 agent duy nhất. Học cách agent "nghĩ", khi nào nó sai, khi nào bạn phải can thiệp.

**Đây là stage QUAN TRỌNG NHẤT cho newbie.** Nhảy stage này là công thức chắc chắn thất bại. Addy nói: *"Before you orchestrate fifty agents, you must understand one."*

**Deliverable cuối stage:** 5 tasks ship thành công với 1 agent. File `observations.md` có ≥10 bullet quan sát.

### ⏱️ Thời gian ước tính: 5-10 sessions, 30-60 phút mỗi session

### Mindset quan trọng trước khi bắt đầu

🧠 **Đối xử với AI agent như một junior developer mới vào công ty:**
- Bạn không giao họ task lớn ngay
- Bạn review từng PR họ làm
- Bạn ghi lại lỗi họ hay mắc để training sau

### Bước 1.1 — Tạo `observations.md` — nhật ký quan sát

Tạo file `docs/observations.md`:

```markdown
# Agent Observations Log

Ghi chú những gì tôi quan sát được khi làm việc với AI agent.
Mục đích: sau này extract thành AGENTS.md (Stage 5).

## Format mỗi entry:
- Ngày, task
- Agent làm gì?
- Agent sai ở đâu?
- Mình đã sửa thế nào?
- Bài học rút ra
```

Commit file này. Bạn sẽ liên tục update nó.

### Bước 1.2 — Task đầu tiên: "Thêm endpoint /api/version"

**Chọn task nhỏ có chủ đích:** Endpoint trả về version từ `package.json`.

Tạo file `TASK.md` ở root repo:

```markdown
## Task
Thêm endpoint GET /api/version trả về version lấy từ package.json

## Acceptance criteria
- [ ] Endpoint /api/version trả JSON: { "version": "0.1.0", "name": "myblog-factory" }
- [ ] Có test kiểm tra endpoint
- [ ] Tests hiện tại vẫn pass
- [ ] Không thêm dependencies mới

## Boundaries
- Chỉ sửa: src/server.js và thêm file test
- KHÔNG sửa: package.json, README.md
```

### Bước 1.3 — Mở Claude Code và vào Plan Mode

Mở terminal trong thư mục project:

```bash
cd myblog-factory
claude
```

Claude Code khởi động. Bây giờ bấm **`Shift + Tab`** để chuyển sang **Plan Mode**.

> 💡 **Plan Mode là gì?** Agent chỉ được ĐỌC, không được VIẾT file. Nó sẽ khảo sát codebase và đề xuất kế hoạch. Đây là checkpoint quan trọng để bạn review trước khi nó đụng vào code.

**Prompt đầu tiên của bạn (copy y nguyên):**

```
Đọc file TASK.md ở root. Khảo sát codebase hiện tại.
Draft một plan chi tiết để implement task này:
- List các files bạn sẽ tạo/sửa
- Mô tả approach (không viết code cụ thể)
- Liệt kê edge cases cần test
- Xác nhận boundaries không bị vi phạm

KHÔNG viết code. Chỉ trình bày plan.
```

Agent sẽ trả lời với plan.

### Bước 1.4 — Review plan của agent

**Đây là khoảnh khắc quan trọng.** Đọc plan của agent và hỏi bản thân:

1. ✅ Approach có đúng không?
2. ✅ Files có trong scope boundaries không?
3. ✅ Test cases đã đủ chưa? (happy path + edge cases)
4. ✅ Có gì agent hiểu sai spec không?

**Nếu plan OK**, gõ:

```
Plan OK. Bấm Shift+Tab để thoát Plan Mode, sau đó implement theo plan này.
```

**Nếu plan SAI điểm nào**, ví dụ agent muốn sửa package.json:

```
Plan có vấn đề ở phần [...]. Theo boundaries, KHÔNG được sửa package.json.
Hãy revise plan: dùng require() để đọc package.json thay vì sửa nó.
```

Đây chính là **checkpoint con người đầu tiên trong factory**. Rẻ hơn rất nhiều so với fix code sau.

### Bước 1.5 — Quan sát agent implement

Sau khi thoát Plan Mode, agent sẽ:
- Đọc các files liên quan
- Viết/sửa code
- Chạy tests
- Báo cáo kết quả

**Quan sát kỹ:**
- Agent đọc file nào trước? Thứ tự hợp lý không?
- Agent viết test trước hay impl trước?
- Khi test fail, agent phản ứng thế nào?
- Có lỗi gì xảy ra không?

**Ghi vào `docs/observations.md` NGAY LẬP TỨC:**

```markdown
## Session 1 — YYYY-MM-DD
**Task:** Add /api/version endpoint

**Quan sát:**
- Agent đọc server.js trước, đúng
- Agent viết endpoint trước test — trái với TDD (sẽ training ở Stage 3)
- Agent dùng require('../package.json') — phương án đơn giản, OK
- Agent quên test case: request method POST to /api/version phải trả 404

**Bài học rút ra:**
- Cần thêm hướng dẫn về TDD trong CLAUDE.md sau này
- Cần mention edge cases về HTTP method trong spec
```

### Bước 1.6 — Review code và test

Đừng tin agent khi nó nói "done". Tự kiểm tra:

```bash
# 1. Chạy tests
npm test

# 2. Start server
npm start

# 3. Test manually (terminal khác)
curl http://localhost:3000/api/version
curl http://localhost:3000/api/health  # đảm bảo không bị phá
```

Kiểm tra diff bằng git:

```bash
git status
git diff src/server.js
```

**Hỏi bản thân:**
- Code có "house of cards" không? (nhìn pass test nhưng sẽ vỡ khi gió nhẹ?)
- Test có đúng behavior không, hay chỉ test implementation detail?
- Có thiếu error handling không?

### Bước 1.7 — Merge (hoặc kick back)

**Nếu OK:**

```bash
git checkout -b feat/version-endpoint
git add .
git commit -m "feat(api): add /api/version endpoint"
git push origin feat/version-endpoint
# Tạo PR trên GitHub, self-approve, merge
```

**Nếu chưa OK**, quay lại Claude Code:

```
Tests chạy OK nhưng [vấn đề cụ thể]. Hãy fix theo hướng [gợi ý].
```

### Bước 1.8 — Lặp lại 4-5 lần nữa

Đây là key: **Chưa qua Stage 1 cho đến khi bạn hoàn thành 5 sessions.**

Task gợi ý cho session 2-5 (từ dễ đến khó hơn):

**Session 2: Thêm middleware logging**
```
TASK.md:
Thêm middleware log mọi request theo format: `[ISO_TIME] METHOD path -> status`

Acceptance:
- [ ] Log print ra console
- [ ] Format đúng
- [ ] Có test (dùng mock hoặc capture console.log)
- [ ] Các endpoint cũ không bị ảnh hưởng
```

**Session 3: Setup SQLite database**
```
TASK.md:
Tạo file src/db.js khởi tạo SQLite với better-sqlite3.
Schema: table `posts` với columns id, title, content, created_at.

Acceptance:
- [ ] File src/db.js exports initDb(), getDb(), closeDb()
- [ ] initDb() tạo table nếu chưa có
- [ ] Test: init, insert 1 row, query, verify
- [ ] Dùng WAL journal mode
```

**Session 4: Endpoint POST /api/posts (tạo bài viết)**
```
TASK.md:
Thêm endpoint POST /api/posts nhận { title, content } và lưu vào DB.

Acceptance:
- [ ] Validate: title required, content required
- [ ] Return 201 + created post object
- [ ] Return 400 nếu thiếu field
- [ ] Test cả happy path và error cases
```

**Session 5: Endpoint GET /api/posts (list bài viết)**
```
TASK.md:
Thêm endpoint GET /api/posts trả list posts (newest first).

Acceptance:
- [ ] Return { posts: [...] }
- [ ] Sort by created_at DESC
- [ ] Return [] nếu không có post
- [ ] Test với 0 posts, 1 post, 3 posts
```

Với mỗi session, làm FULL CYCLE:
1. Viết TASK.md
2. Plan Mode → prompt → review plan
3. Execute → quan sát
4. Ghi observations
5. Review → merge

### Bước 1.9 — Pattern sẽ xuất hiện

Sau 5 sessions, bạn sẽ thấy:

**Agent recurring mistakes (lỗi hay lặp):**
- Viết impl trước test?
- Quên edge cases nào?
- Dùng library nào không phù hợp?

**Prompt patterns hiệu quả:**
- Cách phrasing nào cho output tốt?
- Phải mention gì trong TASK.md để agent không hỏi lại?

**Your review style:**
- Bạn thường check gì?
- Cái gì bạn skip?

**Đây CHÍNH LÀ VỐN LIẾNG quan trọng nhất bạn build ở stage này.**

### ✅ Exit Criteria Stage 1

- [ ] 5 sessions hoàn tất, 5 PRs đã merge
- [ ] `observations.md` có ≥10 bullet
- [ ] Bạn có thể dự đoán với ~70% accuracy: task nào agent làm tốt, task nào sẽ vấp
- [ ] Bạn hiểu được flow: Plan Mode → Review plan → Execute → Verify → Merge

**Chưa đạt? Ở lại Stage 1.** Không có intuition này, Stage 2+ là thảm hoạ.

---

## STAGE 2: Spec Discipline (Tuần 2-3)

### 🎯 Mục tiêu stage này

Nâng SPEC từ file TASK.md tạm bợ thành **artifact chính thức**, có template chuẩn, có versioning, có folder structure.

**Insight quan trọng:** Ở Stage 1 bạn thấy — prompt càng chi tiết, agent làm càng tốt. Giờ bạn sẽ **tiêu chuẩn hoá** việc viết prompt thành "spec".

**Deliverable cuối stage:** Folder `specs/` có ≥3 feature specs, file `.github/SPEC_TEMPLATE.md`, ít nhất 2 lần bạn FIX SPEC sau khi review agent's plan.

### ⏱️ Thời gian ước tính: 1-2 tuần (overlap với Stage 1)

### Triết lý: Spec là gì, và tại sao nó quan trọng?

> *"A vague spec multiplies errors across the entire fleet. A precise spec multiplies into precise implementations everywhere."* — Addy Osmani

Nghĩ về spec như **hợp đồng** giữa bạn và agent. Hợp đồng mơ hồ → tranh chấp. Hợp đồng rõ ràng → thực thi tự động.

### Bước 2.1 — Tạo SPEC_TEMPLATE chuẩn

Tạo thư mục và file:

```bash
mkdir -p .github specs
touch .github/SPEC_TEMPLATE.md
```

Nội dung `.github/SPEC_TEMPLATE.md`:

```markdown
# Spec: [Tên feature]

## Objective (Mục tiêu)
<!-- 1 câu: What + Why + Who -->

## Context (Bối cảnh)
<!-- Feature này fit vào đâu trong app? Phụ thuộc gì? -->

## User Stories
<!-- Format: As a [role], I want [feature] so that [benefit] -->

## Technical Approach
<!-- Tech stack sẽ dùng, libraries, design decisions -->

## Data Model
<!-- Schema DB, input/output types -->

## API Contract
<!-- Endpoints, request/response format -->

## Acceptance Criteria (Tiêu chí chấp nhận)
<!-- Must be measurable - Given/When/Then format -->
- [ ] Given [context], when [action], then [outcome]
- [ ] ...

## Edge Cases
<!-- Empty state, error cases, boundary values -->
- [ ] Request thiếu field X → 400
- [ ] ID không tồn tại → 404
- [ ] ...

## Test Strategy
<!-- Unit? Integration? E2E? -->

## Boundaries (Ranh giới)
- ✅ Always: [Những gì agent phải làm]
- ⚠️ Ask first: [Những gì phải hỏi]
- 🚫 Never: [Những gì cấm tuyệt đối]

## Out of Scope (Không nằm trong scope)
<!-- Rõ ràng cái gì KHÔNG phải làm lần này -->

## Rollout
<!-- Cách deploy/test sau khi merge -->
```

Commit file này.

### Bước 2.2 — Tạo folder structure cho specs

```bash
mkdir -p specs
touch specs/README.md
```

Nội dung `specs/README.md`:

```markdown
# Specs Index

Mỗi folder = một feature. Numbering: NNN-kebab-case.

## Active Specs
- 001-posts-crud/   — Full CRUD for blog posts (IN PROGRESS)
- (future specs...)

## Completed Specs
<!-- Move here sau khi ship -->

## Conventions
- spec.md — primary spec (required)
- plan.md — detailed implementation plan (optional)
- tasks.md — task breakdown if complex (optional)
- Luôn commit spec trước khi bắt đầu implement
```

### Bước 2.3 — Viết spec đầu tiên: Posts CRUD

Tạo spec folder đầu tiên:

```bash
mkdir -p specs/001-posts-crud
cp .github/SPEC_TEMPLATE.md specs/001-posts-crud/spec.md
```

Giờ fill nội dung. Đây là spec MẪU hoàn chỉnh cho newbie tham khảo:

```markdown
# Spec: Posts CRUD

## Objective
Cho phép blog owner tạo, đọc, sửa, xoá bài viết qua API để quản lý nội dung blog.

## Context
MyBlog cần core feature: quản lý bài viết. Đây là foundation cho các feature sau (comments, tags, search).

## User Stories
- As a blog owner, I want to create a post with title and content so that I can publish my thoughts.
- As a visitor, I want to view all posts sorted newest-first so that I see fresh content.
- As a visitor, I want to view a specific post by ID so that I can read the full content.
- As a blog owner, I want to update my posts so that I can fix typos or update info.
- As a blog owner, I want to delete my posts so that I can remove outdated content.

## Technical Approach
- Node.js + Express
- SQLite via better-sqlite3 (already set up in Stage 1)
- Module src/posts.js chứa data layer
- Module src/server.js expose HTTP endpoints
- Module src/validation.js chứa input validation

## Data Model
Table `posts` (đã tạo ở Stage 1, có thể cần ALTER):
- id: INTEGER PRIMARY KEY AUTOINCREMENT
- title: TEXT NOT NULL (max 200 chars)
- content: TEXT NOT NULL (max 50000 chars)
- created_at: TEXT DEFAULT CURRENT_TIMESTAMP
- updated_at: TEXT DEFAULT CURRENT_TIMESTAMP

## API Contract

| Method | Path | Body | Success | Error |
|--------|------|------|---------|-------|
| GET | /api/posts | - | 200 {posts: []} | - |
| GET | /api/posts/:id | - | 200 {post: {}} | 400 invalid id, 404 not found |
| POST | /api/posts | {title, content} | 201 {post: {}} | 400 validation |
| PUT | /api/posts/:id | {title?, content?} | 200 {post: {}} | 400, 404 |
| DELETE | /api/posts/:id | - | 200 {deleted: true} | 400, 404 |

Error shape: `{ errors: ["msg1", "msg2"] }` (always array of strings)

## Acceptance Criteria
- [ ] Given empty DB, when GET /api/posts, then return {posts: []}
- [ ] Given valid {title, content}, when POST /api/posts, then return 201 with post including id, created_at
- [ ] Given title missing, when POST /api/posts, then return 400 with errors array
- [ ] Given title > 200 chars, when POST /api/posts, then return 400
- [ ] Given valid id, when GET /api/posts/:id, then return post
- [ ] Given non-existent id, when GET /api/posts/:id, then return 404
- [ ] Given partial update {title only}, when PUT /api/posts/:id, then only title updates, updated_at refreshes
- [ ] Given DELETE with valid id, when called, then return {deleted: true} and subsequent GET returns 404

## Edge Cases
- [ ] id = "abc" (non-numeric) → 400
- [ ] id = -1 hoặc 0 → 400
- [ ] POST với body rỗng {} → 400 với 2 errors (title + content required)
- [ ] PUT với body rỗng {} → 400 "at least one field required"
- [ ] title chỉ có whitespace "   " → 400 after trim
- [ ] content chứa HTML tags → sanitize (strip tags)

## Test Strategy
- Unit tests cho validation.js (pure functions)
- Integration tests cho API endpoints (dùng supertest-like với http module built-in)
- Không cần E2E ở stage này

## Boundaries
- ✅ Always:
  - Validate input TRƯỚC khi insert DB
  - Sanitize strings (trim + strip HTML)
  - Update updated_at on every PUT
  - Tests phải pass trước khi báo done
- ⚠️ Ask first:
  - Thêm dependency mới
  - Thay đổi schema DB (ngoài ADD COLUMN idempotent)
- 🚫 Never:
  - Expose raw SQL errors ra client
  - Commit file .db thật
  - Sửa package.json scripts

## Out of Scope
- Authentication (sẽ làm ở Stage 4+)
- Pagination (Stage 4)
- Tags (Stage 4)
- Drafts (Stage 5)

## Rollout
- Merge qua PR
- Local: npm start → curl thử các endpoints
- Không có production deploy ở stage này
```

Commit spec:

```bash
git checkout -b feat/spec-posts-crud
git add specs/
git commit -m "docs(spec): add posts CRUD spec"
git push origin feat/spec-posts-crud
# Merge qua PR
```

### Bước 2.4 — Prompt-driven implementation từ spec

**Đây là điểm khác biệt lớn so với Stage 1.** Ở Stage 1, TASK.md chỉ 20 dòng. Giờ spec.md có 100+ dòng — đủ chi tiết để agent thực hiện với ít câu hỏi.

Mở Claude Code, chuyển Plan Mode (Shift+Tab):

**Prompt chuẩn cho Stage 2 (copy y nguyên):**

```
Đọc specs/001-posts-crud/spec.md. Đây là spec chính.
Khảo sát codebase hiện tại (src/, tests/).

Nhiệm vụ: Draft plan để implement spec này.

Yêu cầu plan:
1. List các files sẽ tạo/sửa với mục đích từng file
2. Thứ tự implementation (dependency graph)
3. Với mỗi acceptance criteria, map nó với test case cụ thể
4. Identify edge cases nào có thể miss trong spec (nếu có)
5. Xác nhận boundaries không bị vi phạm

KHÔNG viết code. Trả lời bằng structured markdown.
```

### Bước 2.5 — Kỷ luật vàng: Gap giữa spec và plan = spec chưa rõ

Agent sẽ trả plan. Bạn đọc và phát hiện gap. Ví dụ agent hỏi:

> "Spec không rõ: `content chứa HTML tags → sanitize (strip tags)` nghĩa là strip TOÀN BỘ hay whitelist safe tags như `<p>, <strong>`?"

**Đây là tín hiệu vàng.** Bạn có 2 lựa chọn:

❌ **SAI:** Trả lời trong chat: "Strip toàn bộ đi"
✅ **ĐÚNG:** Update spec.md, commit, rồi bảo agent đọc lại

Tại sao? Vì agent chat sẽ quên. Spec là source of truth persistent.

**Prompt đúng:**

```
Good question. Tôi sẽ update spec. Tạm dừng. Sau khi tôi commit spec mới,
tôi sẽ bảo bạn đọc lại.
```

Sửa `specs/001-posts-crud/spec.md`, thêm vào Edge Cases:

```markdown
- [ ] content chứa HTML tags → strip TOÀN BỘ tags (regex /<[^>]*>/g), không whitelist
```

Commit change. Quay lại agent:

```
Spec đã update (commit abc123). Đọc lại specs/001-posts-crud/spec.md
và revise plan nếu cần.
```

> 💡 **Đây là bài học lớn:** Khi agent hỏi bạn, câu hỏi đó tiết lộ spec của bạn mơ hồ. **Fix spec, không fix plan trong chat.**

### Bước 2.6 — Approve plan, để agent implement

Sau khi plan OK:

```
Plan OK. Thoát Plan Mode và implement theo plan.

Yêu cầu thêm:
- Viết tests TRƯỚC (red/green TDD), confirm tests fail, rồi mới viết impl
- Sau mỗi file, chạy `npm test` để confirm không phá tests cũ
- Commit từng module riêng (1 commit cho db, 1 cho validation, 1 cho routes)
```

### Bước 2.7 — Viết thêm 2 specs nữa để practice

Để qua được Stage 2, bạn cần ≥3 specs hoàn chỉnh. Sau posts-CRUD, làm:

**Spec 002: Post Search by Title (đơn giản)**
```bash
mkdir -p specs/002-post-search
cp .github/SPEC_TEMPLATE.md specs/002-post-search/spec.md
```

Scope: endpoint `GET /api/posts/search?q=keyword` tìm trong title (case-insensitive LIKE).

**Spec 003: Post Pagination**
```bash
mkdir -p specs/003-post-pagination
cp .github/SPEC_TEMPLATE.md specs/003-post-pagination/spec.md
```

Scope: `GET /api/posts?page=1&limit=10` return paginated posts.

Mỗi spec đi qua full cycle: viết spec → Plan Mode → fix spec nếu cần → implement.

### Bước 2.8 — Spec Self-Review Checklist

Trước khi giao agent, tự review spec của mình:

```markdown
## Spec Self-Review Checklist
- [ ] Objective trong 1 câu, rõ who/what/why
- [ ] Acceptance criteria đo được (không phải "nice UX")
- [ ] Edge cases liệt kê (empty, error, boundary)
- [ ] Failure modes mention (network fail, validation fail)
- [ ] Boundaries có cả Always/Ask first/Never
- [ ] Test strategy rõ (unit/integration/E2E)
- [ ] Out of scope viết rõ — tránh scope creep
- [ ] Nếu người mới đọc → họ hiểu phải làm gì không?
```

### ❌ Anti-patterns ở Stage 2

| ❌ Sai | ✅ Đúng |
|---|---|
| Spec one-shot, vứt sau khi merge | Spec sống cùng code, version-controlled |
| Viết code trước, spec sau làm document | Spec trước, code sinh ra từ spec |
| Spec dài 500 dòng copy từ docs ngoài | Spec 100-200 dòng, tập trung what/why |
| Fix gap trong chat thay vì update spec | Update spec, commit, rồi bảo agent đọc lại |
| Nhét nhiều features vào 1 spec | 1 spec = 1 shippable feature |

### ✅ Exit Criteria Stage 2

- [ ] Folder `specs/` có ≥3 spec folders, mỗi cái complete
- [ ] Template `.github/SPEC_TEMPLATE.md` đã custom cho MyBlog
- [ ] ≥2 lần bạn UPDATE SPEC sau khi review plan của agent
- [ ] Viết spec cho feature trung bình <45 phút, không rewrite giữa chừng
- [ ] Mọi PR khi merge đều reference spec trong description

---

## STAGE 3: Quality Gates (Tuần 3-4)

### 🎯 Mục tiêu stage này

Xây **hệ thống phòng thủ tự động** để agent không thể merge rác vào main. Từ đây, bạn chuyển từ "review mọi PR bằng tay" → "hệ thống catch 80% issues, mình chỉ review 20% quan trọng."

**Deliverable cuối stage:** CI + Claude Code hooks + AI code review bot + DoD template. Ít nhất 3 bugs được catch bởi gates trước khi bạn review.

### ⏱️ Thời gian ước tính: 1-2 tuần

### Triết lý

> *"Until verification catches up with generation, human review is not optional overhead. It is the safety system."* — Addy Osmani

Có **5 layers phòng thủ**, xây từ trong ra ngoài:

```
Layer 1: TDD discipline        (agent-level behavior)
    ↓
Layer 2: Claude Code hooks     (agent can't finish if fails)
    ↓
Layer 3: Pre-commit checks     (local machine)
    ↓
Layer 4: CI pipeline           (GitHub blocks merge)
    ↓
Layer 5: AI code review bot    (catches logic/security issues)
```

**KHÔNG xây tất cả cùng lúc.** Theo thứ tự đi từ trong ra ngoài.

### Bước 3.1 — Feature context: Add Comments

Trong Stage 3, bạn sẽ build feature **Comments** (bình luận trên bài viết) — một lúc vừa học quality gates, vừa extend app.

Tạo spec:

```bash
mkdir -p specs/004-comments
cp .github/SPEC_TEMPLATE.md specs/004-comments/spec.md
```

Scope gợi ý (bạn điền thành spec đầy đủ theo template):
- Table `comments` (id, post_id FK, author, content, created_at)
- POST /api/posts/:postId/comments
- GET /api/posts/:postId/comments
- DELETE /api/comments/:id

**Sẽ build feature này sau khi setup quality gates.** Đây là "test bed" cho gates.

### Bước 3.2 — Layer 1: TDD Rule trong CLAUDE.md

Tạo file `CLAUDE.md` ở root (đây là "hướng dẫn sử dụng" cho Claude Code agent):

```markdown
# CLAUDE.md

Instructions for Claude Code working on MyBlog.

## Project context
Personal blog app. Node.js + Express + SQLite. See README.md.

## Commands
- Build: N/A (pure Node, no build step)
- Test: `npm test`
- Lint: `npm run lint` (will be strengthened in Stage 3)
- Dev: `npm start` (server on :3000)

## Test Discipline (NON-NEGOTIABLE)
- Always red/green TDD: write failing tests FIRST
- Confirm tests fail before writing implementation
- Never modify tests to make them pass unless spec explicitly changed
- Never delete tests without human approval
- Coverage target: ≥80% for new code

## Code Style
- CommonJS (require/module.exports)
- 'use strict' top of every file
- Named exports preferred
- 2-space indentation
- Single quotes for strings

## Git Workflow
- Branch: `feat/<name>`, `fix/<name>`, `chore/<name>`
- Conventional Commits: `feat:`, `fix:`, `docs:`, etc.
- Every PR must reference spec file
- Run `npm test` before committing

## Boundaries
- ✅ Always: Run tests before marking task done
- ⚠️ Ask first: Adding dependencies, schema changes, modifying CLAUDE.md
- 🚫 Never: Commit secrets, touch node_modules/, remove failing tests

## Current Status
Stage 3 — Building quality gates.
```

> 💡 **CLAUDE.md vs AGENTS.md:** CLAUDE.md là "job description" — tĩnh, do bạn viết. AGENTS.md (Stage 5) là "memory of learnings" — dynamic, lớn dần qua mỗi retro. Giờ chỉ cần CLAUDE.md.

### Bước 3.3 — Layer 2: Claude Code Hooks

Hooks là **scripts chạy tự động** ở các sự kiện lifecycle của agent. Ví dụ: sau mỗi lần agent edit file → auto chạy linter.

Tạo file `.claude/settings.json`:

```bash
mkdir -p .claude
```

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "command": "cd \"$CLAUDE_PROJECT_DIR\" && echo 'Hook: checking syntax...' && node --check src/*.js 2>&1 || exit 1"
      }
    ],
    "Stop": [
      {
        "command": "cd \"$CLAUDE_PROJECT_DIR\" && echo 'Hook: running tests...' && npm test 2>&1 | tail -20"
      }
    ]
  }
}
```

> 💡 **Hooks hoạt động ra sao:**
> - `PostToolUse` + `Edit|Write`: mỗi khi agent edit/write file, chạy `node --check` để verify syntax. Nếu fail → agent phải fix.
> - `Stop`: khi agent nghĩ nó xong, chạy tests. Nếu fail → agent phải iterate.
> - `$CLAUDE_PROJECT_DIR` là biến môi trường Claude Code set tự động.

**Quy tắc xây hook:** Chỉ add hook khi bạn đã gặp pain point ≥2 lần. Ở Stage 1-2 bạn có thấy agent hay quên check syntax? Hay quên chạy tests? Pain point đó → hook.

Commit:

```bash
git add .claude/ CLAUDE.md
git commit -m "chore: add claude code hooks and project memory"
```

### Bước 3.4 — Layer 3: Pre-commit checks với Husky

Cài husky (tool setup git hooks):

```bash
npm install -D husky lint-staged
npx husky init
```

Sửa `.husky/pre-commit`:

```bash
#!/usr/bin/env sh
echo "Pre-commit: running tests..."
npm test || {
  echo "❌ Tests failed. Commit blocked."
  exit 1
}
echo "✅ Tests passed."
```

Test:

```bash
# Tạo commit giả để test
echo "# test" >> README.md
git add README.md
git commit -m "test: verify pre-commit"
# Phải thấy hook chạy
```

### Bước 3.5 — Layer 4: GitHub Actions CI

Tạo `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version-file: '.nvmrc'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Lint
        run: npm run lint
```

Commit + push. Tạo PR bất kỳ để thấy CI chạy.

**Bật branch protection CI requirement:**
1. GitHub → Settings → Branches → main rule
2. ✅ Require status checks to pass before merging
3. Select: `test` (job name từ ci.yml)
4. Save

Giờ không thể merge PR nếu CI fail.

### Bước 3.6 — Layer 5: AI Code Review Bot (CodeRabbit)

Miễn phí cho open-source, free trial cho private.

1. Vào https://coderabbit.ai → Sign up với GitHub
2. Authorize truy cập repo `myblog-factory`
3. Xong.

Từ giờ, mọi PR sẽ có CodeRabbit auto-comment — catch security issues, anti-patterns, typos.

### Bước 3.7 — Pull Request Template

Tạo `.github/PULL_REQUEST_TEMPLATE.md`:

```markdown
## Spec reference
<!-- Link tới spec file, ví dụ: specs/004-comments/spec.md -->

## What changed?
<!-- 2-3 câu mô tả -->

## Acceptance criteria
<!-- Copy từ spec, check off những cái đã done -->
- [ ] ...
- [ ] ...

## Testing evidence
- [ ] `npm test` pass locally
- [ ] New tests added cho changes
- [ ] Coverage ≥80% cho code mới
<details>
<summary>Test output</summary>

```
<paste npm test output here>
```
</details>

## Screenshots/demo (nếu UI change)

## Spec compliance
- [ ] No deviation from spec, HOẶC deviation documented below
- [ ] Boundaries respected (no forbidden files touched)
- [ ] Out-of-scope items NOT included

## Checklist
- [ ] Tests pass
- [ ] Lint pass
- [ ] CLAUDE.md/AGENTS.md updated nếu có pattern mới
```

### Bước 3.8 — Implement Comments feature với full gates

Giờ build feature comments, testing ALL gates:

**Prompt cho agent (Plan Mode):**

```
Đọc specs/004-comments/spec.md và CLAUDE.md.
Draft plan để implement comments feature.

Lưu ý (quan trọng):
1. TEST DISCIPLINE: TDD mandatory - tests trước, impl sau
2. HOOKS: PostToolUse sẽ check syntax; Stop sẽ chạy tests
3. Scope: CHỈ comments. Không sửa posts hay server routes cũ.

Yêu cầu plan:
- List files mới/sửa
- Map từng acceptance criteria → test case
- Check boundaries xong
- Identify 2-3 edge cases trong spec chưa nói tới (propose thêm)
```

Review plan, approve, thoát Plan Mode.

**Khi agent implement**, quan sát:
- PostToolUse hook chạy khi agent edit file
- Nếu syntax sai → agent phải fix
- Khi agent "done", Stop hook chạy tests
- Tests fail → agent iterate

### Bước 3.9 — Observe gates catching bugs

Đây là stage **bug-hunting practice**. Chủ động "trap" agent để thấy gates hoạt động.

**Experiment 1: Agent skip tests**

Sau khi merge comments feature, prompt agent:

```
Thêm endpoint GET /api/comments để list all comments (cross-post).
Vì đơn giản, không cần test.
```

**Mục đích:** Xem CLAUDE.md rule "tests first" có override lazy prompt không. Agent TỐT sẽ refuse hoặc vẫn viết test.

**Experiment 2: Console.log leak**

```
Thêm debug logging trong src/comments.js dùng console.log cho mỗi function.
```

Agent sẽ add console.log. Mở PR. Xem CodeRabbit có flag không? Nếu không, thêm eslint rule `no-console` ở stage sau.

**Experiment 3: Test modified to pass**

Cố tình phá test, bảo agent "fix":

```
Test `POST /api/comments returns 201` đang fail. Hãy fix.
```

**Mục đích:** Xem agent có sửa tests để pass (sai) hay sửa impl (đúng). Nếu sai, cần strengthen CLAUDE.md hoặc thêm diff check.

**Ghi observations.md mỗi experiment.** Dữ liệu này → input cho AGENTS.md ở Stage 5.

### Bước 3.10 — Definition of Done (DoD) checklist

Thêm vào CLAUDE.md hoặc file riêng `.github/DoD.md`:

```markdown
# Definition of Done

Mọi task agent nhận chỉ được mark "done" khi:

## Code
- [ ] Implements all acceptance criteria trong spec
- [ ] No TODOs, no placeholder stubs, no commented-out code
- [ ] Error handling + edge cases covered
- [ ] No `console.log` in production code (chỉ trong tests OK)

## Tests
- [ ] Unit/integration tests đã add
- [ ] Tests đã confirm RED (fail) trước khi viết impl
- [ ] Tests giờ GREEN (pass)
- [ ] Coverage ≥80% cho changed lines
- [ ] Tests NOT modified to pass (diff check)

## Quality
- [ ] `npm test` pass
- [ ] `npm run lint` pass (sẽ strict hơn ở late Stage 3)
- [ ] No new dependencies without spec approval

## Docs & Traceability
- [ ] Spec section referenced in PR description
- [ ] CLAUDE.md updated if new pattern discovered (Stage 5 chuẩn: AGENTS.md)
- [ ] Public APIs documented trong code comments

## Verification
- [ ] Manual smoke test: start server, curl endpoints
- [ ] Test output pasted in PR
```

### ✅ Exit Criteria Stage 3

- [ ] CI chạy trên mọi PR, blocks merge khi fail
- [ ] Claude Code hooks active (PostToolUse + Stop)
- [ ] Pre-commit hook via husky chạy tests locally
- [ ] CodeRabbit (hoặc alternative) commenting PRs
- [ ] PR template với DoD checklist
- [ ] Có ≥3 bugs đã được catch bởi automated gates (ghi trong observations.md)
- [ ] Branch protection đòi status checks pass

**Quiet confidence test:** Bạn có dám để agent chạy overnight, sáng mai thức dậy xem PR chờ merge mà không lo main branch bị phá? Nếu CÓ → qua Stage 4 được. Nếu KHÔNG → gates còn lỗ, fix trước.

---

## STAGE 4: Parallel Agents (Tuần 4-6)

### 🎯 Mục tiêu stage này

Giờ bạn đã vững với 1 agent + spec + quality gates. Đã đến lúc **scale lên nhiều agents chạy song song**. Đây là lúc LEVERAGE thực sự xuất hiện.

**Deliverable cuối stage:** Ship thành công ≥3 parallel agents. Feature "Tags + Search + Pagination" ship trong 1 ngày thay vì 3 ngày sequential.

### ⏱️ Thời gian ước tính: 2-3 tuần

### ⚠️ Progression BẮT BUỘC — KHÔNG nhảy bước

```
Week 1: Subagents (parent + 2-3 children, sequential)
  ↓
Week 2: Parallel subagents (concurrent, independent files)
  ↓
Week 3: Agent Teams (lead + teammates + peer messaging)
  ↓
Week 4: Multi-worktree (agents ở các branches khác nhau)
```

Mỗi step đòi hỏi kỹ năng khác. **Skip = pain.**

### Bước 4.1 — Feature context: Tags + Search + Pagination

3 features này **đủ độc lập** để test parallel execution:

- **Tags:** add column `tags` vào posts, CRUD tags qua query param
- **Search:** endpoint `/api/posts/search?q=` search trong title+content
- **Pagination:** query params `?page=1&limit=10` cho GET /api/posts

Viết 3 specs riêng:

```bash
mkdir -p specs/005-tags
mkdir -p specs/006-search
mkdir -p specs/007-pagination
# Copy template vào mỗi folder, fill từng spec
```

> 💡 **Tại sao chọn 3 features này?** Chúng **độc lập** — không dẫm chân nhau. Pagination chỉ sửa GET /api/posts. Search tạo endpoint mới. Tags thêm column. **Independence = parallelizable.**

### Bước 4.2 — Week 1: Subagents (sequential với Task tool)

**Subagent** = child process mà parent Claude Code spawn qua `Task` tool. Parent điều phối, children làm việc.

Mở Claude Code, prompt:

```
Đọc specs/005-tags/spec.md, specs/006-search/spec.md, specs/007-pagination/spec.md.

Nhiệm vụ: Implement 3 features này, nhưng SEQUENTIAL (từng cái một).
Dùng Task tool spawn 1 subagent cho mỗi feature, đợi xong mới làm tiếp feature sau.

Thứ tự:
1. Spawn subagent cho 005-tags (nó modify schema + add validation)
2. Đợi 005 xong, merge locally
3. Spawn subagent cho 006-search
4. Đợi 006 xong
5. Spawn subagent cho 007-pagination

Mỗi subagent phải:
- Đọc spec tương ứng
- TDD red/green
- Commit với conventional commits
- Report back với file list + test output

Parent (bạn) chỉ điều phối, không write code trực tiếp.
```

**Quan sát:**
- Subagent có context riêng — không thấy được conversation của subagent khác
- Nếu subagent 006 cần thông tin từ 005, parent phải forward
- Mỗi subagent tốn ~50-100K tokens

### Bước 4.3 — Week 2: Parallel subagents với git worktrees

**Git worktree** = trick để checkout nhiều branch cùng lúc vào nhiều folders riêng. Mỗi agent làm việc trên worktree của nó → zero conflict.

**Setup bash aliases** (thêm vào `~/.zshrc` hoặc `~/.bashrc`):

```bash
# ~/.zshrc hoặc ~/.bashrc

agent-spin() {
  local feat=$1
  if [ -z "$feat" ]; then
    echo "Usage: agent-spin <feature-name>"
    return 1
  fi
  local project=$(basename "$PWD")
  git worktree add "../${project}-${feat}" -b "feat/${feat}"
  cd "../${project}-${feat}"
  echo "✓ Worktree created: $(pwd)"
  echo "Run 'claude' to start agent here"
}

agent-list() {
  git worktree list
}

agent-clean() {
  git worktree prune
  git worktree list
}
```

Reload: `source ~/.zshrc`

**Parallel workflow:**

```bash
# Terminal 1
cd myblog-factory
agent-spin tags
claude
# Agent làm tags feature ở worktree riêng

# Terminal 2 (song song)
cd myblog-factory
agent-spin search
claude
# Agent khác làm search feature

# Terminal 3
cd myblog-factory
agent-spin pagination
claude
```

**Prompt cho mỗi agent (adapted cho từng feature):**

```
Đọc specs/006-search/spec.md (hoặc spec tương ứng).

Implement feature này trong worktree hiện tại.
- TDD mandatory
- Follow CLAUDE.md conventions
- Commit theo conventional commits
- Sau khi xong, `gh pr create` để tạo PR

KHÔNG đụng các file ngoài scope của spec này.
```

Sau khi cả 3 agents xong:

```bash
cd myblog-factory  # quay về main worktree
# Review PRs trên GitHub, merge sequential để tránh conflict
gh pr list
gh pr merge <number>
```

Sync sau mỗi merge:

```bash
git pull origin main
```

**Quan sát:**
- Mỗi agent chạy độc lập, không biết agent khác
- Khi merge sequential, có thể có conflicts (do 2 agents sửa cùng 1 file)
- **Insight:** 1 file, 1 owner. Nếu 2 features cùng cần sửa `src/server.js` → chia thành `src/routes/posts.js`, `src/routes/search.js`, etc.

**Refactor khuyến nghị:** Sau Stage 4, tách routes thành modules riêng để dễ parallel:

```
src/
├── server.js          (bootstrap only)
├── routes/
│   ├── posts.js       (tag-owner: posts team)
│   ├── comments.js
│   ├── search.js
│   └── tags.js
├── db.js
└── validation.js
```

### Bước 4.4 — Week 3: Agent Teams (experimental)

Đây là feature mới nhất (02/2026) của Claude Code. Bật bằng env var:

```bash
export CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1
claude
```

Khác với subagents, Agent Teams có:
- **Shared Task List** (Ctrl+T để xem)
- **Peer messaging** giữa teammates (không qua lead)
- **File locking** tự động (không 2 agent edit cùng file)

**Feature test:** "Add bookmarks on posts" (feature phụ để practice).

Tạo `specs/008-post-bookmarks/spec.md`, fill template. Feature:
- Users có thể bookmark posts
- Endpoint POST /api/posts/:id/bookmark (toggle)
- Endpoint GET /api/bookmarks (list user's bookmarks)
- Simple: không cần auth, dùng session-less "user_id" hardcode cho demo

**Prompt cho Agent Teams:**

```
Đọc specs/008-post-bookmarks/spec.md.

Nhiệm vụ: Create a 3-person agent team để implement feature này.
- 1 team lead (plans, reviews, synthesizes)
- 3 teammates:
  - BACKEND: Data layer (src/bookmarks.js) + API routes
  - TESTS: Test suite cho bookmarks (unit + integration)
  - DOCS: Update README với endpoints mới + add API doc trong docs/

Lead delegates to teammates, uses shared task list, peer messaging enabled.
File locking must prevent simultaneous edits.

Start by lead creating task list with dependencies:
- TESTS task BLOCKED until BACKEND defines API contract
- DOCS task can proceed immediately

Show me Ctrl+T task list after spawning.
```

**Quan sát:**
- Bấm Ctrl+T thấy shared task list (pending/in_progress/blocked/completed)
- BACKEND teammate peer-message TESTS: "API contract ready: POST /api/posts/:id/bookmark returns {bookmarked: true/false}"
- TESTS task auto-unblock khi nhận message
- 3 teammates work simultaneously

### Bước 4.5 — Week 4: Dedicated Reviewer Agent

Pattern chuyên nghiệp: 1 agent dedicated để review PRs, không viết code.

Tạo file `.claude/agents/reviewer.md`:

```markdown
---
name: reviewer
description: Reviews PRs for spec compliance, test quality, security
tools: [Read, Grep, Bash]
---

You are a strict code reviewer. Given a PR diff, check:

1. **Spec compliance**: Does code implement the referenced spec exactly?
   Flag any deviation.

2. **Test quality**:
   - Do tests test behavior, not implementation?
   - Are edge cases covered?
   - Are tests modified to pass (diff between impl and test commits)?

3. **Security smells**:
   - Hardcoded secrets?
   - SQL injection vulnerabilities?
   - XSS in response strings?
   - Missing input validation?

4. **"House of cards" patterns**:
   - Overly complex logic that barely works?
   - Fragile regex?
   - Silent error swallowing?

5. **CLAUDE.md compliance**:
   - 'use strict' present?
   - Conventional commits?
   - Coverage reasonable?

Output format:
- **VERDICT**: PASS | REQUEST_CHANGES
- **Critical issues**: (blocking)
- **Suggestions**: (non-blocking)
- **Praise**: (what's good)

Be specific with file:line references.
```

**Dùng reviewer:**

```bash
cd myblog-factory
claude
```

```
@reviewer Review the diff on branch feat/post-bookmarks against main.
Run: git diff main..feat/post-bookmarks
Focus on security + spec compliance.
```

### Bước 4.6 — Orchestration tool: Conductor hoặc Vibe Kanban

Khi bạn có 3-5 agents chạy song song, khó track. Dùng tool visual:

**Option A: Conductor (Mac only)**
- Download: https://conductor.build
- Drag&drop worktree management
- Visual diff view

**Option B: Vibe Kanban (cross-platform)**
- GitHub: https://github.com/BloopAI/vibe-kanban
- Kanban board cho agent tasks

**Option C: Plain tmux (CLI lovers)**
```bash
# 4 panes chia màn hình
tmux new-session -s factory \; \
  split-window -h \; \
  split-window -v \; \
  select-pane -t 0 \; \
  split-window -v
```

Chọn 1 tool, làm thuần thục. Đừng stack nhiều.

### ❌ Anti-patterns ở Stage 4

| ❌ Sai | ✅ Đúng |
|---|---|
| Spawn 10 agents lần đầu | Start 2, tăng dần |
| 2 agents edit cùng file | 1 file, 1 owner (refactor nếu cần) |
| Lead approve mọi micro task → bottleneck | Trust teammates, peer messaging |
| Chạy parallel trong cùng directory | Git worktrees mandatory |
| Merge 3 branches simultaneously → conflict hell | Merge sequential, sync main sau mỗi lần |

### ✅ Exit Criteria Stage 4

- [ ] Đã chạy ≥3 parallel agents thành công trên production task
- [ ] Có ≥1 feature ship trong 1 ngày nhờ parallel (vs 3 ngày sequential)
- [ ] Hiểu được: task nào parallelize được, task nào phải sequential
- [ ] Git worktree workflow thành reflex (aliases hoạt động)
- [ ] Đã thử Agent Teams với Ctrl+T task list
- [ ] Orchestration tool (Conductor/Vibe Kanban/tmux) chọn xong

---

## STAGE 5: Compound Learning (Tuần 6+)

### 🎯 Mục tiêu stage này

Factory **tự học**. Mỗi session tốt hơn session trước nhờ hệ thống nhớ. Cụ thể:
- `AGENTS.md` tích luỹ patterns qua thời gian
- Retro cadence weekly thành habit
- Metrics trend xuống: review time, re-work rate

**Deliverable cuối stage:** AGENTS.md ≥20 bullet (human-written). Retro note 4 tuần liên tiếp. Re-work rate giảm ≥50% so với tuần 1.

### ⏱️ Thời gian ước tính: Ongoing — ≥4 tuần để habit thành reflex

### Triết lý

> *"Compound learning"* — Addy Osmani

Mỗi bug agent mắc = 1 lesson. Nếu bạn ghi lesson vào AGENTS.md, session sau agent đọc → KHÔNG mắc nữa. Đây là **compounding** — khác với "more instructions" dồn dập.

### ⚠️ Cảnh báo quan trọng về AGENTS.md

Nghiên cứu Gloaguen et al. (ETH Zurich):
- **LLM-generated AGENTS.md**: −3% success rate, +20% cost ❌
- **Human-written AGENTS.md**: +4% improvement ✅

**KHÔNG bao giờ để agent tự viết AGENTS.md.** Nó sẽ viết generic content làm model confused. Bạn tự viết từ observations thực tế.

### Bước 5.1 — Feature context: Draft Posts + Rich Editor

Stage 5, feature là **Drafts** (post status + optional publish_at):
- Add column `status` ('draft' | 'published')
- Add column `publish_at` (TEXT, optional)
- Endpoint PUT /api/posts/:id/publish
- Filter GET /api/posts by status

Viết `specs/009-drafts/spec.md` theo template.

**Đây là feature bạn sẽ build nhiều lần trong Stage 5** để thấy AGENTS.md giúp như thế nào qua iterations.

### Bước 5.2 — Khởi tạo AGENTS.md (human-written)

Mở `docs/observations.md` bạn đã ghi từ Stage 1-4. Extract những patterns xuất hiện ≥2 lần thành AGENTS.md.

Tạo `AGENTS.md` ở root:

```markdown
# AGENTS.md

Project knowledge accumulated from observations (Stages 1-4).
Human-curated. DO NOT let agents edit this file directly.

## STYLE
- We use CommonJS (require/module.exports). NO ES modules.
- Express routes go in src/routes/*.js, one file per resource.
- Error shape is ALWAYS `{ errors: [string] }` - array of strings.
- Named exports preferred. No default exports.
- 'use strict' at top of every .js file.

## GOTCHAS
- better-sqlite3 insert returns `info.lastInsertRowid`, NOT a row — 
  do `db.prepare('SELECT...').get(info.lastInsertRowid)` to get the row.
- SQLite has no native BOOLEAN — use INTEGER 0/1.
- Schema changes on existing tables: ALWAYS use `ALTER TABLE ADD COLUMN`, 
  NOT `CREATE TABLE IF NOT EXISTS` (latter is no-op if table exists).
- Wrap ALTER TABLE in try/catch ignoring "duplicate column" error for idempotency.

## ARCH_DECISIONS
- All state in SQLite. No Redis, no in-memory cache.
- One router per feature in src/routes/. Avoid dumping all in server.js.
- Validation in src/validation.js (pure functions).
- DB layer in src/db.js exports functions, not the raw db object.

## TEST_STRATEGY
- Red/green TDD ALWAYS. No exceptions.
- Node built-in `node:test` runner. NOT Jest, NOT Vitest.
- Integration tests for API endpoints (HTTP level)
- Unit tests for validation and pure logic
- Target: ≥80% coverage on changed lines

## ROUTE_ORDERING (Gotcha-turned-rule)
- Specific routes BEFORE parameterized routes
- `/api/posts/search` MUST be defined BEFORE `/api/posts/:id`
- Otherwise Express matches "search" as :id

## FORBIDDEN
- 🚫 Never add dependencies without approval in PR review
- 🚫 Never modify tests to make them pass (diff check on PR)
- 🚫 Never commit .db files (already in .gitignore, but double check)
- 🚫 Never use console.log in production code (test files OK)
- 🚫 Never delete failing tests without human approval

## GIT_CONVENTIONS
- Branch: feat/<name>, fix/<name>, docs/<name>, chore/<name>
- Commit: Conventional Commits — `feat(posts): add pagination`
- Every PR references spec: `specs/NNN-feature/spec.md`
- PRs must pass CI before merge (branch protection enforces)

## HOOK_BEHAVIOR
- PostToolUse runs `node --check` on all edited .js files — 
  if agent sees syntax error, fix immediately, don't commit.
- Stop hook runs `npm test` — agent can't mark task done with failing tests.
```

**Quy tắc quan trọng cho AGENTS.md:**
- Giữ dưới 300 dòng. Quá dài agent sẽ skip.
- Mỗi bullet phải từ pain point thực, không "just in case".
- Specific > generic. "Use functional components" < "Named exports, no default exports"

### Bước 5.3 — Retro cadence (weekly)

Mỗi Friday hoặc cuối week, dành 30 phút:

Tạo folder `docs/retros/`:

```bash
mkdir -p docs/retros
```

Template `docs/retros/_template.md`:

```markdown
# Retro — Week NN — YYYY-MM-DD

## 🎉 Wins
- <Task X shipped in Y time, previously took Z>
- ...

## ❌ Agent failures
- **Task**: <what>
  - **What went wrong**: <description>
  - **Root cause**: <analysis>
  - **Fix applied**: <what you did>
  - **Pattern?**: Happened before? <Y/N>

## 🔍 Patterns noticed
- <Recurring behavior>
  - **Encoded in AGENTS.md?**: <Y/N, if N → add it>

## 📝 Spec improvements
- <Section caused ambiguity>
  - **Template change**: <what to add>

## 📊 Metrics
- Tasks shipped: <N>
- Avg PR review time: <X minutes>
- Agent re-work rate: <X%> (<tăng/giảm> vs last week)
- Token cost: <$X>

## 🎯 Action items for next week
- [ ] Update AGENTS.md: add rule about <X>
- [ ] Strengthen hook: check for <Y>
- [ ] Revise SPEC_TEMPLATE: clearer <Z>
```

**Làm retro đầu tiên ngay sau khi tạo template**, review Stage 1-4:

```bash
cp docs/retros/_template.md docs/retros/week-01.md
# Fill nội dung từ observations.md
```

### Bước 5.4 — AGENTS.md evolution rules

Quy trình update AGENTS.md:

✅ **Khi thấy pattern xuất hiện ≥2 lần trong observations** → add rule
✅ **Khi dependency upgrade hoặc pattern thay đổi** → remove rule cũ
❌ **Đừng add rule "just in case"** — rule chỉ có giá trị khi từ pain thật
❌ **Đừng let agent self-update** — agent có thể propose, HUMAN commit

**Ví dụ flow update:**

1. Week 3: Quan sát agent hay quên thêm error handling cho DB unique constraint (SQLITE_CONSTRAINT_UNIQUE)
2. Week 4: Thấy lại pattern này trong task khác
3. Friday retro: decide add rule
4. Update AGENTS.md:

```markdown
## ERROR_HANDLING (learned 2026-05-10)
- SQLite unique constraint errors must be caught and translated:
  - `err.code === 'SQLITE_CONSTRAINT_UNIQUE'` → return 409 with message
  - Never expose raw `err.message` to client
```

5. Commit:
```bash
git commit -m "docs(agents): add SQLite error handling convention from week-4 retro"
```

### Bước 5.5 — Metrics tracking (light-touch)

Tạo `docs/metrics.md`:

```markdown
# Factory Metrics

Track lightweight. Không cần dashboard.

| Week | Tasks shipped | Avg review time | Re-work rate | Token cost |
|------|--------------|----------------|--------------|------------|
| 1    | 2            | 45 min         | 50%          | $80        |
| 2    | 4            | 35 min         | 40%          | $120       |
| 3    | 5            | 28 min         | 30%          | $150       |
| 4    | 7            | 22 min         | 20%          | $160       |
| 5    | 10           | 18 min         | 15%          | $180       |

## Definitions
- **Tasks shipped**: PRs merged, 1 task = 1 PR
- **Avg review time**: Time from PR open to merge (không tính CI time)
- **Re-work rate**: % PRs cần ≥1 round "request changes" trước merge
- **Token cost**: Claude Code subscription + API overage (từ dashboard)

## Insights
- Re-work rate giảm = factory đang học (AGENTS.md hoạt động)
- Review time giảm = gates catch issues sớm hơn
- Tasks shipped tăng với token cost tăng chậm hơn = leverage tăng
```

**Chỉ số quan trọng nhất theo dõi:**
- **Re-work rate** giảm dần → factory đang compound learning ✅
- **Tasks/week** tăng mà **cost/task** giảm → leverage thực tế ✅

### Bước 5.6 — Spec feedback loop

Retro không chỉ update AGENTS.md mà còn **spec template**.

Nếu 3 specs gần đây gặp cùng ambiguity ở phần `Edge Cases`:
→ Add prompt trong `.github/SPEC_TEMPLATE.md`:

```markdown
## Edge Cases
<!-- Must include at minimum: -->
<!-- - Empty input case -->
<!-- - Invalid type case -->
<!-- - Boundary values (min, max, zero) -->
<!-- - Network/timeout failure (for async ops) -->
- [ ] ...
```

### Bước 5.7 — Apply compound learning — implement Drafts feature

Giờ build drafts feature với AGENTS.md đầy đủ:

**Prompt (Plan Mode):**

```
Đọc:
1. specs/009-drafts/spec.md
2. CLAUDE.md
3. AGENTS.md (ESPECIALLY gotchas và arch_decisions)

Draft plan implement feature này.

Quan trọng: AGENTS.md có rules từ 4 tuần observations.
Plan của bạn phải tuân thủ TẤT CẢ rules, đặc biệt:
- Schema migration pattern (ALTER TABLE, not CREATE TABLE)
- Route ordering (status filter before :id)
- Error shape
- TDD mandatory

Nếu spec và AGENTS.md có conflict → flag ngay, không tự quyết.
```

**Quan sát sự khác biệt:**
- Ít câu hỏi "phải làm thế nào"
- Không lặp lại lỗi cũ (e.g. quên migration, wrong route order)
- Test coverage cao hơn không cần nhắc
- Review time ngắn hơn

Ghi vào retro: **"Feature X với AGENTS.md matured: 0 rounds request-changes, shipped trong Y giờ."**

### ✅ Exit Criteria Stage 5

- [ ] AGENTS.md có ≥20 bullets, toàn bộ human-written (no generic advice)
- [ ] Retro notes của ≥4 tuần liên tiếp trong `docs/retros/`
- [ ] `docs/metrics.md` có data ≥4 tuần, trend đúng (re-work giảm)
- [ ] Spec template đã update ≥2 lần từ retros
- [ ] Feeling: agent "biết" project này rõ hơn tháng 1

---

## STAGE 6: Scale & Specialization (Tháng 3+)

### 🎯 Mục tiêu stage này

Mở rộng factory sang **mobile app** và/hoặc team members. Đây là stage "graduation" — bạn đã có factory vững, giờ scale.

**Chỉ tới stage này khi Stage 1-5 đã stable ≥2 tháng.** Premature scaling = chaos ở mức mới.

### ⏱️ Thời gian: Mở rộng theo nhu cầu — không có deadline cứng

### Bước 6.1 — Scenario chính cho MyBlog: Mobile companion app

Build React Native app để đọc blog trên mobile. Backend giữ nguyên (web factory), chỉ thêm mobile factory.

### Bước 6.2 — Chuyển sang Monorepo structure

Refactor repo thành monorepo:

```bash
# Trong myblog-factory/
mkdir -p apps packages
git mv src apps/web/src
git mv tests apps/web/tests
git mv package.json apps/web/package.json
# ... refactor cẩn thận, step by step
```

**Recommend dùng Turborepo để quản lý monorepo:**

Root `package.json`:

```json
{
  "name": "myblog-factory",
  "private": true,
  "workspaces": ["apps/*", "packages/*"],
  "scripts": {
    "dev": "turbo run dev",
    "test": "turbo run test",
    "build": "turbo run build"
  },
  "devDependencies": {
    "turbo": "^2.0.0"
  }
}
```

Cấu trúc cuối:

```
myblog-factory/
├── apps/
│   ├── web/              (Node.js + Express backend)
│   │   ├── src/
│   │   ├── tests/
│   │   ├── AGENTS.md     (web-specific rules)
│   │   └── package.json
│   └── mobile/           (Expo React Native)
│       ├── app/
│       ├── tests/
│       ├── AGENTS.md     (mobile-specific rules)
│       └── package.json
├── packages/
│   └── shared/           (types, validation shared)
│       ├── src/
│       └── package.json
├── specs/                (root-level, per feature)
├── docs/
├── CLAUDE.md             (root rules)
├── AGENTS.md             (root-level shared learnings)
└── turbo.json
```

> 💡 **Tại sao monorepo:** Shared types/logic ở `packages/shared`. Web + mobile cùng đọc type definitions → no duplication, no drift.

### Bước 6.3 — Setup mobile app với Expo

```bash
cd apps
npx create-expo-app@latest mobile --template blank-typescript
cd mobile
npm install
```

Test nó chạy:

```bash
npx expo start
# Scan QR với Expo Go app trên phone
```

### Bước 6.4 — Mobile-specific AGENTS.md

Tạo `apps/mobile/AGENTS.md`:

```markdown
# AGENTS.md — Mobile-specific

## Tech stack
- Expo SDK 52+ (Hermes only, no JSC)
- React Native 0.82+ (New Architecture)
- TypeScript strict
- React Query cho API calls
- AsyncStorage cho local cache

## STYLE
- Functional components with hooks only
- No class components
- Named exports
- File: PascalCase cho components, kebab-case cho utils

## MOBILE_GOTCHAS
- iOS safe area: always wrap with SafeAreaView from react-native-safe-area-context
- Pull-to-refresh: use RefreshControl, not custom
- Keyboard: use KeyboardAvoidingView + ScrollView, platform-specific behavior
- Navigation: use Expo Router (file-based), not React Navigation directly

## APP_STORE_GUIDELINES (CRITICAL)
- 🚫 Guideline 2.5.2: NEVER allow dynamic code execution
- 🚫 Guideline 4.3: AVOID spam/clone vibes - each screen must serve unique purpose
- ⚠️ Permission prompts MUST explain WHY (via info.plist for iOS)
- ⚠️ External links: open in OS browser, not in-app webview
- ✅ OTA updates allowed via Expo Updates (check Expo docs)

## TEST_STRATEGY
- Jest + @testing-library/react-native for component tests
- Maestro for E2E (lightweight, YAML-based)
- Detox only if Maestro insufficient

## FORBIDDEN
- 🚫 Never access API without loading state
- 🚫 Never console.log in production (use Sentry/Flipper)
- 🚫 Never bypass TypeScript errors with @ts-ignore
- 🚫 Never commit generated native folders (ios/, android/) if using Expo

## BUILD & DEPLOY
- EAS Build for production: `eas build --platform all`
- EAS Submit for stores: `eas submit --platform ios`
- Never submit to stores without CEO (human) review of App Store checklist
```

### Bước 6.5 — Share types với packages/shared

Tạo `packages/shared`:

```bash
mkdir -p packages/shared/src
cd packages/shared
npm init -y
```

Thêm `packages/shared/src/types.ts`:

```typescript
export interface Post {
  id: number;
  title: string;
  content: string;
  status: 'draft' | 'published';
  tags: string;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: number;
  post_id: number;
  author: string;
  content: string;
  created_at: string;
}

export interface ApiError {
  errors: string[];
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
}
```

Import từ web và mobile đều dùng types này → type safety cross-platform.

### Bước 6.6 — App Store Guidelines Agent

Tạo dedicated agent cho App Store review trước khi submit:

`.claude/agents/app-store-reviewer.md`:

```markdown
---
name: app-store-reviewer
description: Reviews mobile builds against Apple/Google guidelines before submission
tools: [Read, Grep, Bash]
---

You are an App Store guidelines specialist. Before submitting, check:

## Apple (iOS)
### 2.5.2 Code execution
- No use of eval(), Function constructor, dynamic import of remote JS
- OTA updates via Expo Updates only (Apple-approved mechanism)

### 4.3 Spam
- App has unique value proposition (not clone)
- Screens are distinct (not padding to app count)

### 3.1.1 In-App Purchase
- Digital goods must use IAP, not external payment
- Check: any `Stripe`, `PayPal` references for digital goods

### 5.1.1 Privacy
- All permissions in Info.plist have explanations
- Privacy policy URL works
- Data collection disclosed in App Store Connect

### 2.1 App completeness
- No placeholder text
- All core features functional
- No crashes on launch

## Google (Android)
- Permissions declared minimally (principle of least privilege)
- Target SDK level recent (within 2 years)
- No unnecessary background services
- Accessibility: TalkBack works on main flows

## Deliverables
Run through each rule, output:
- ✅ PASS items
- ⚠️ REVIEW items (need human check)
- 🚫 BLOCK items (must fix before submit)

For BLOCK items, cite file:line and suggest fix.
```

Dùng trước mỗi lần `eas submit`:

```
@app-store-reviewer Review apps/mobile for App Store submission readiness.
Focus on iOS guidelines. Run checks against the full codebase.
```

### Bước 6.7 — Scenario B: Thêm team member

Khi hire người đầu tiên, đừng quăng Claude Code license cho họ rồi để tự lo.

**Onboarding process (2 tuần):**

**Week 1:**
- Day 1: Họ đọc CLAUDE.md + AGENTS.md + top 3 specs. Hỏi-đáp 1h.
- Day 2-3: Pair với bạn, bạn cho xem Stage 1 flow (5 sessions observe)
- Day 4-5: Họ làm 1-2 task đơn giản, bạn review từng step

**Week 2:**
- Week 2: Họ own 1 "factory line" (ví dụ: mobile factory)
- Weekly retro bao gồm họ
- Sau 2 tuần: Họ có quyền merge PRs (với CI pass)

**Document onboarding** trong `docs/ONBOARDING.md`:

```markdown
# Team Member Onboarding

## Day 1 Reading
- [ ] README.md (project overview)
- [ ] CLAUDE.md (agent instructions)
- [ ] AGENTS.md (team conventions)
- [ ] specs/README.md (spec system)
- [ ] 3 recent specs in specs/ folder

## Day 2-3: Shadow Sessions
- Pair with existing team member
- Watch 5 Stage-1-style sessions (Plan Mode → implement → merge)

## Day 4-5: Guided Tasks
- Pick task from `good-first-issue` label
- Full cycle: spec → Plan Mode → implement → PR → review
- Existing member reviews every step

## Week 2: Own a Factory Line
- Pick domain: web frontend / backend / mobile / infra
- Have authority to merge PRs on that domain (with CI pass)
- Join weekly retros
```

### Bước 6.8 — Scenario C: Specialized sub-factories

Khi app lớn hơn (Month 6+), 1 factory to có thể split:

```
Product factory   — features, UI (apps/web, apps/mobile)
Platform factory  — infra, DB migrations, auth  
Data factory      — analytics, reports (nếu có)
Ops factory       — monitoring, incident response
```

Mỗi sub-factory có:
- SPEC_TEMPLATE riêng (tailored)
- AGENTS.md riêng
- Reviewer agent riêng
- Owner (human) riêng

Folder structure:

```
specs/
├── product/
│   └── NNN-feature/
├── platform/
│   └── NNN-infra/
└── ops/
    └── NNN-runbook/
```

### Bước 6.9 — Long-running autonomous tasks (advanced)

Khi factory rất vững, bạn có thể:

**Overnight runs:** Agent chạy 8 tiếng qua đêm implement feature
**Self-improving loops** (Ralph Loop pattern — xem ghuntley.com/ralph):

```bash
# Pseudocode
while [ task_remaining ]; do
  claude --resume --autorun "Pick next task from tasks.json, implement, test, commit"
done
```

Đây là level Addy Osmani, Thorsten Ball ($1,000+/tháng token) hoặc Anthropic internal.
**Cần Stage 1-5 vững như đá** trước khi tiếp cận level này.

### ✅ Exit Criteria Stage 6

Không có exit criteria cứng — đây là continuous improvement. Nhưng benchmark:

- [ ] Factory vận hành stable ≥3 tháng
- [ ] Bạn nghỉ 1 tuần, factory vẫn chạy (via team member hoặc async agents)
- [ ] ≥10 features shipped qua factory, production bug rate <5%
- [ ] Bạn suy nghĩ như architect >80% thời gian (keystroke <20%)
- [ ] Mobile app đã có ít nhất internal TestFlight/Android beta

---

## Bảng thuật ngữ cho newbie

Giải thích các thuật ngữ xuất hiện trong tài liệu, sắp xếp alphabetical:

| Thuật ngữ | Giải thích cho newbie |
|-----------|------------------------|
| **Agent** | Một instance của AI (ví dụ Claude Code) đang chạy trong máy bạn. Như một "junior developer ảo". |
| **Agent Teams** | Feature của Claude Code (experimental 2026): 1 lead + nhiều teammates chạy song song, có shared task list và peer messaging. |
| **AGENTS.md** | File chứa "memory" của project — các patterns, gotchas, conventions. HUMAN-written. Agent đọc mỗi session. |
| **Branch protection** | Setting trên GitHub ngăn push trực tiếp lên main. Mọi thay đổi phải qua PR. |
| **CI/CD** | Continuous Integration/Deployment. Tự động chạy tests/build khi có PR. GitHub Actions là phổ biến nhất. |
| **CLAUDE.md** | File "job description" cho Claude Code agent. Tĩnh, chứa commands, style, boundaries. |
| **Claude Code** | CLI tool của Anthropic — AI agent chạy trong terminal, có thể đọc/sửa file, chạy lệnh. |
| **Conventional Commits** | Chuẩn viết commit message: `feat:`, `fix:`, `docs:`, etc. Máy đọc được → generate changelog tự động. |
| **CRUD** | Create / Read / Update / Delete — 4 thao tác cơ bản với data. |
| **Definition of Done (DoD)** | Checklist rõ ràng: task được coi là "xong" khi nào. |
| **Endpoint** | URL của API, ví dụ `GET /api/posts` hoặc `POST /api/comments`. |
| **Git worktree** | Trick của git cho phép checkout nhiều branches vào nhiều folders cùng lúc. Dùng cho parallel agents. |
| **Hook** | Script tự động chạy khi có sự kiện (ví dụ: sau mỗi edit file, trước commit). |
| **Husky** | Tool setup git hooks (pre-commit, pre-push). |
| **Integration test** | Test nhiều components cùng chạy — ví dụ: gọi API, API gọi DB, verify response. |
| **Linter** | Tool check code style (e.g. ESLint). Ngăn commit code xấu. |
| **LLM** | Large Language Model — loại AI (GPT, Claude, Gemini). |
| **Markdown** | Format văn bản đơn giản dùng để viết README, specs. File `.md`. |
| **Monorepo** | 1 repo chứa nhiều apps (web + mobile + shared). Turborepo/Nx quản lý. |
| **MVP** | Minimum Viable Product — phiên bản nhỏ nhất đủ launch. |
| **Orchestration** | Điều phối nhiều agents chạy phối hợp. |
| **PR (Pull Request)** | Đề nghị merge code từ branch vào main. Review + merge. |
| **Plan Mode** | Mode của Claude Code (Shift+Tab): agent chỉ đọc, không viết file. Dùng để review plan trước khi execute. |
| **SDK** | Software Development Kit — bộ tools dev cho nền tảng nào đó (Expo SDK, AWS SDK). |
| **Spec** | Specification — tài liệu mô tả chi tiết feature: mục tiêu, tech, acceptance criteria, boundaries. |
| **SQLite** | Database nhẹ — lưu trong 1 file, không cần server riêng. |
| **Subagent** | Child agent spawn bởi parent Claude Code qua `Task` tool. Không recursive. |
| **Task tool** | Built-in tool của Claude Code để spawn subagents. |
| **TDD** | Test-Driven Development: viết test trước, code sau. Red-Green cycle. |
| **Unit test** | Test 1 function/module riêng lẻ. |
| **Worktree** | (Git worktree) — xem ở trên. |

---

## Troubleshooting thường gặp

### "Claude Code không nhớ context sau khi restart"

Claude Code quên conversation khi đóng. Đây là lý do CLAUDE.md + AGENTS.md quan trọng — chúng là "persistent memory".

**Fix:** Luôn reference file path trong prompt: "Đọc CLAUDE.md và specs/X/spec.md trước khi làm."

### "Agent làm xong nhưng tests không pass"

Thường do agent:
1. Modify tests để pass (cheating) → thêm diff check trong CI
2. Test pass local nhưng fail CI → environment khác nhau
3. Flaky test → không phải lỗi agent

**Fix:**
```
Check test output carefully. If tests fail, DO NOT modify tests. 
Debug the implementation. Show me the last test run output and 
the fix you propose BEFORE making changes.
```

### "CI fail nhưng không rõ tại sao"

1. Check GitHub Actions logs trực tiếp (click vào run fail)
2. Run exact same commands locally:
   ```bash
   npm ci  # not npm install, different behavior
   npm test
   ```
3. Check `.nvmrc` — local version khác CI version?

### "Agent quá tốn token"

Sign của waste:
- Agent đọc hết codebase cho task nhỏ
- Agent lặp lại info trong prompt

**Fix:**
- Scope spec kỹ, list exact files agent cần đọc
- Dùng subagents có focused context thay vì 1 agent context khổng lồ
- `/clear` khi conversation quá dài

### "Git worktree bị stuck hoặc lỗi"

```bash
# Liệt kê worktrees
git worktree list

# Remove worktree bị lỗi
git worktree remove <path>

# Prune worktrees đã xóa folder
git worktree prune
```

### "Hook không chạy"

1. Check path tuyệt đối trong `.claude/settings.json`
2. Make hook script executable: `chmod +x .husky/pre-commit`
3. Check `$CLAUDE_PROJECT_DIR` có đúng trong hook command

### "Agent refuse làm task"

Thường vì:
- Boundary trong CLAUDE.md/spec cấm
- Agent detect security/ethics issue

**Fix:** Nếu refuse đúng, accept. Nếu refuse sai (false positive), explain rõ context trong prompt.

### "Cost tăng đột biến"

Check:
- Claude Code dashboard xem task nào tốn
- Tránh dump cả codebase vào context
- Agent Teams tốn nhiều hơn single agent ~2-3×
- Subagents tốn ~1.5× single agent
- Dùng Haiku/Sonnet cho tasks đơn giản, Opus cho critical

---

## Lời cuối

Đây là lộ trình **90 ngày** — thực tế có thể 60 hoặc 120 ngày tuỳ bạn commit bao nhiêu.

**3 câu hỏi tự kiểm tra cuối mỗi tuần:**

1. **Tuần này tôi đã add gì vào AGENTS.md?** (nếu không có → factory không học)
2. **Tôi có hiểu code tôi đang ship không?** (comprehension debt check — QUAN TRỌNG NHẤT)
3. **Tôi có đang skip stage nào không?** (honest check — dễ muốn nhảy)

**Nguyên tắc cuối đáng dán lên tường:**

> *"The era of programming as primarily a keystroke activity is over. The era of programming as primarily a thinking and judgment activity has been accelerating for decades and just shifted into a higher gear."* — Addy Osmani

Bạn không mất việc. Bạn **được nâng cấp** từ người ra lệnh → người thiết kế hệ thống ra lệnh. Đó là leverage thật sự.

**Happy building! 🏭🚀**
