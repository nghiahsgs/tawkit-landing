export const copy = {
  meta: {
    title: "taw-kit — Gõ một câu, ra nguyên sản phẩm",
    title_template: "%s · taw-kit",
    description:
      "Bộ kit Claude Code: ~50 skill, 6 agent, 4 hook. Chỉ 1 lệnh /taw, bạn nói tiếng Việt — nó plan, code, test, deploy luôn. 20 phút là có sản phẩm chạy.",
    keywords: [
      "claude code",
      "taw-kit",
      "no-code",
      "vietnam",
      "ai coding agent",
      "next.js",
      "supabase",
    ],
    og_alt: "taw-kit — Gõ một câu, ra nguyên sản phẩm",
    author: "theagents.work",
    locale: "vi_VN",
  },

  nav: {
    brand: "taw-kit",
    links: [
      { label: "Cách nó chạy", href: "#demo" },
      { label: "Bên trong", href: "#features" },
      { label: "Giá", href: "#pricing" },
      { label: "Hay hỏi", href: "#faq" },
    ],
    cta: "Mua ngay",
    cta_href: "https://www.theagents.work/",
  },

  hero: {
    eyebrow: "v0.1.0 · public beta",
    h1_before: "Gõ",
    h1_mark: "một câu",
    h1_after: ", ra nguyên sản phẩm.",
    sub: "taw-kit là bộ skill cho Claude Code — {n1} skill, {n2} agent, {n3} hook. Chỉ 1 lệnh /taw, bạn nói tiếng Việt, nó tự plan → code → test → deploy.",
    sub_nums: { n1: "~50", n2: "6", n3: "4" },
    cta_primary: "Mua ngay — 20 phút là có bản chạy",
    cta_primary_href: "https://www.theagents.work/",
    cta_ghost: "Xem /taw làm gì ↓",
    cta_ghost_href: "#demo",
  },

  ticker: [
    "/taw làm cho tôi một shop cà phê",
    "/taw thêm trang liên hệ",
    "/taw lỗi rồi, fix giùm",
    "/taw deploy lên vercel",
    "/taw test cái login",
    "/taw nâng cấp next lên 15",
    "/taw dọn code dùm",
    "/taw chậm quá, check perf",
    "/taw lùi lại bản hôm qua",
    "/taw kiểm tra bảo mật",
  ],

  demo: {
    number: "01.",
    eyebrow: "CÁCH NÓ CHẠY",
    h2: "Một lệnh. Năm bước. Hai mươi phút.",
    sub:
      "Bạn gõ tiếng Việt bình thường. /taw tự hiểu bạn muốn tạo mới, thêm, sửa, deploy hay nâng cấp — rồi chạy đúng nhánh.",
    terminal: [
      { type: "cmd" as const, text: "/taw làm cho tôi một shop mỹ phẩm online" },
      { type: "out" as const, text: "→ hỏi lại cho rõ (3–5 câu)" },
      { type: "out" as const, text: "→ lập kế hoạch 5 ý, bạn duyệt" },
      { type: "out" as const, text: "→ code + test + review bảo mật" },
      { type: "out" as const, text: "→ deploy lên Vercel / Docker / VPS" },
      { type: "out" as const, text: "→ trả về URL đã chạy ✓" },
    ],
    footnote:
      "Stack adapt: project có sẵn Stripe/Drizzle/Clerk — /taw respect, không ghi đè.",
  },

  features: {
    number: "02.",
    eyebrow: "BẠN NHẬN ĐƯỢC GÌ",
    h2: "Không phải starter kit. Là bộ não cho Claude Code.",
    rows: [
      {
        n: "01",
        title: "~50 skill, 6 agent, 4 hook",
        desc: "Cài vào ~/.claude/ trong 30 giây. Skill là kiến thức chuyên biệt (Next App Router, Supabase RLS, Stripe checkout…). Agent là workflow. Hook tự chạy khi bạn chat.",
        meta: "~/.claude/skills/",
      },
      {
        n: "02",
        title: "1 lệnh duy nhất: /taw",
        desc: "Router 2 tầng. Tạo mới, thêm, sửa, deploy, test, nâng cấp, dọn code, rollback, refactor, audit bảo mật — đều qua /taw. Bạn không cần nhớ 10 lệnh.",
        meta: "BUILD · FIX · SHIP · MAINTAIN",
      },
      {
        n: "03",
        title: "Stack adaptation",
        desc: "Mặc định Next.js + Supabase + Polar cho project mới. Project cũ đang dùng Stripe/Drizzle/Clerk — /taw detect và respect, không ghi đè ngu.",
        meta: "detect-first · non-destructive",
      },
      {
        n: "04",
        title: "Design có gu (anti AI-slop)",
        desc: "Skill frontend-design của Anthropic bundle sẵn — giao diện bạn ra không bị tím-xanh-glassmorphism như mọi template AI khác.",
        meta: "Apache 2.0 · bundled",
      },
      {
        n: "05",
        title: "5 preset sẵn",
        desc: "landing page · shop online · CRM · blog · dashboard. Gõ tawkit new shop-online là có bộ khung, rồi /taw tiếp.",
        meta: "tawkit new <preset>",
      },
      {
        n: "06",
        title: "3 đích deploy",
        desc: "Vercel (mặc định, free tier), Docker image (đóng gói giao khách), hoặc VPS qua SSH (systemd + nginx). Đổi target sau vẫn được.",
        meta: "/taw deploy --target=",
      },
      {
        n: "07",
        title: "Dev workflow skills",
        desc: "/taw status (dashboard 1 màn), /taw test, /taw upgrade, /taw clean (knip), /taw perf (bundle + lighthouse), /taw rollback, commit-message-smart, pr-description, debug-flight-recorder.",
        meta: "12 skill dev daily",
      },
      {
        n: "08",
        title: "License thương mại",
        desc: "Clone, làm và bán bao nhiêu sản phẩm cũng được. Sản phẩm bạn ra là của bạn 100%, không cần trích dẫn taw-kit.",
        meta: "source-available · commercial OK",
      },
    ],
  },

  pricing: {
    number: "03.",
    eyebrow: "GIÁ",
    h2: "Một lần. Xài đời.",
    label_price: "TRỌN BỘ",
    price_display: "—",
    price_note: "Xem giá & mua tại theagents.work",
    cta: "Mua ngay →",
    cta_href: "https://www.theagents.work/",
    included_title: "Đã gồm",
    included: [
      "Toàn bộ ~50 skill + 6 agent + 4 hook",
      "CLI tawkit: install, update, doctor, uninstall",
      "5 preset sẵn (landing, shop, CRM, blog, dashboard)",
      "3 target deploy (Vercel, Docker, VPS)",
      "License thương mại — bán sản phẩm bao nhiêu cũng được",
      "Update miễn phí trong giai đoạn public beta",
    ],
    badge: "BETA · v0.1.0",
    guarantee:
      "Không hợp dùng trong 7 ngày? Email là hoàn tiền. Không bắt trả lời vì sao.",
  },

  faq: {
    number: "04.",
    eyebrow: "HAY HỎI",
    h2: "Câu bạn sắp hỏi.",
    items: [
      {
        q: "Tôi không biết code, xài được không?",
        a: "Được. Bạn gõ tiếng Việt bình thường trong Claude Code. /taw sẽ hỏi lại 3–5 câu cho rõ, làm plan 5 ý, đợi bạn duyệt rồi mới chạy. Chỉ cần gói Claude Pro/Max.",
      },
      {
        q: "taw-kit có phải starter kit Next.js?",
        a: "Không. Starter kit là code. taw-kit là bộ skill cho Claude Code — nó dạy Claude cách tạo starter kit phù hợp với bạn, dựa trên stack bạn đang có hoặc preset bạn chọn.",
      },
      {
        q: "Project cũ của tôi đang dùng Stripe/Drizzle — có phá không?",
        a: "Không. Stack adaptation tự detect những gì bạn đang có và respect. /taw add tính năng mới sẽ dùng đúng stack cũ, không cài đè.",
      },
      {
        q: "Deploy được ở đâu?",
        a: "Vercel (mặc định, free tier), Docker image (đóng gói giao khách), hoặc VPS qua SSH với systemd + nginx. Đổi target sau cũng được.",
      },
      {
        q: "Windows có chạy không?",
        a: "Chạy qua WSL2. Có hướng dẫn riêng ở docs/install-windows.md trong repo.",
      },
      {
        q: "API key Anthropic dùng được không?",
        a: "Hiện chỉ hỗ trợ gói Claude Pro/Max qua `claude login`. Bản thân taw-kit không gọi API — nó là file markdown + shell script, phần AI do Claude Code đảm nhiệm.",
      },
      {
        q: "Sản phẩm tôi làm ra có phải ghi credit taw-kit không?",
        a: "Không. License thương mại — sản phẩm bạn làm là của bạn 100%. Được bán, được ship cho khách.",
      },
      {
        q: "Update thế nào?",
        a: "tawkit update — lệnh này pull bản mới từ GitHub, cài lại, in changelog. Free trong public beta.",
      },
    ],
  },

  footer: {
    brand: "taw-kit",
    tag: "Bộ não cho Claude Code.",
    nav_title: "ĐIỀU HƯỚNG",
    nav: [
      { label: "theagents.work", href: "https://www.theagents.work/" },
      { label: "GitHub", href: "https://github.com/nghiahsgs/taw-kit" },
      { label: "Docs", href: "https://github.com/nghiahsgs/taw-kit#readme" },
      {
        label: "License",
        href: "https://github.com/nghiahsgs/taw-kit/blob/main/LICENSE",
      },
    ],
    meta_title: "BUILD META",
    signature: `$ echo "built with /taw"`,
  },

  lead: {
    number: "05.",
    eyebrow: "ĐỂ LẠI EMAIL",
    h2: "Để lại email — có bản mới gửi trước.",
    sub: "Không spam. Chỉ mail khi ra version mới, preset mới, hoặc fix hot. Rất lười gửi mail, bạn yên tâm.",
    fields: {
      email: { label: "Email", placeholder: "ban@email.com" },
      name: { label: "Tên (không bắt buộc)", placeholder: "Ví dụ: Nam" },
    },
    submit: "Gửi →",
    submit_loading: "Đang gửi...",
    success_title: "✓ Cảm ơn!",
    success_body: "Bọn tôi sẽ gửi mail cho bạn khi có bản mới.",
    success_reset: "Gửi thêm email khác",
    errors: {
      invalid: "Email chưa đúng format.",
      dup: "Email này vừa gửi xong, đợi chút.",
      server: "Hic, lỗi server. Thử lại giùm.",
    },
  },
};
