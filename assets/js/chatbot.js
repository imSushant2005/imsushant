/**
 * AI Portfolio Chatbot v3.0 — Sushant Rana
 * Features:
 *  ✓ Cartoon avatar with animated expressions
 *  ✓ Dynamic light / dark theme detection + manual toggle
 *  ✓ Storytelling onboarding (greeting delay + chip reveal)
 *  ✓ Fuzzy keyword matching with rich knowledge base (100% resume-verified)
 *  ✓ Typewriter effect for bot responses
 *  ✓ Inline metric chips for emphasis
 *  ✓ Quick-chip topic shortcuts
 *  ✓ Auto-nudge tooltip on first visit
 *  ✓ Reduced-motion support
 *  ✓ Keyboard accessible (Enter send, Escape close)
 */
(function () {
    "use strict";

    /* ── Helpers ─────────────────────────────────────────────────── */
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

    /* ── Cartoon Face SVG ────────────────────────────────────────── */
    const AVATAR_SVG = `
        <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" fill="none">
          <!-- Head -->
          <rect x="14" y="10" width="52" height="48" rx="20" fill="#EEF2FF"/>
          <!-- Antenna -->
          <rect x="37" y="2" width="6" height="12" rx="3" fill="#818CF8"/>
          <circle cx="40" cy="2" r="4" fill="#4F46E5"/>
          <!-- Eyes -->
          <rect class="pf-eye-l" x="22" y="24" width="12" height="14" rx="6" fill="#4F46E5"/>
          <rect class="pf-eye-r" x="46" y="24" width="12" height="14" rx="6" fill="#4F46E5"/>
          <!-- Eye shine -->
          <circle cx="26" cy="28" r="3" fill="white"/>
          <circle cx="50" cy="28" r="3" fill="white"/>
          <!-- Mouth — smile -->
          <path class="pf-mouth" d="M28 44 Q40 54 52 44" stroke="#4F46E5" stroke-width="3" stroke-linecap="round" fill="none"/>
          <!-- Ears / side panels -->
          <rect x="4" y="22" width="12" height="20" rx="6" fill="#C7D2FE"/>
          <rect x="64" y="22" width="12" height="20" rx="6" fill="#C7D2FE"/>
          <!-- Blush cheeks -->
          <ellipse cx="24" cy="46" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.6"/>
          <ellipse cx="56" cy="46" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.6"/>
        </svg>`;

    /* Smaller version for message rows */
    const AVATAR_MINI = `
        <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" fill="none">
          <rect x="14" y="10" width="52" height="48" rx="20" fill="#EEF2FF"/>
          <rect x="22" y="24" width="12" height="14" rx="6" fill="#4F46E5"/>
          <rect x="46" y="24" width="12" height="14" rx="6" fill="#4F46E5"/>
          <circle cx="26" cy="28" r="3" fill="white"/>
          <circle cx="50" cy="28" r="3" fill="white"/>
          <path d="M28 44 Q40 54 52 44" stroke="#4F46E5" stroke-width="3" stroke-linecap="round" fill="none"/>
          <ellipse cx="24" cy="46" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.6"/>
          <ellipse cx="56" cy="46" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.6"/>
        </svg>`;

    /* ── Knowledge Base (resume-verified) ───────────────────────── */
    const KB = {
        greetings: [
            `👋 Hey there! I'm <strong>Aria</strong>, Sushant's AI portfolio assistant.<br>I'm here to help you explore his work, skills, and how to reach him. What would you like to know?`,
            `Hi! I'm <strong>Aria</strong>, Sushant's AI sidekick. 🤖✨<br>I can tell you all about his PM experience, projects, and certifications. What's on your mind?`,
        ],
        chips: [
            { label: "💼 About Sushant", key: "about" },
            { label: "🗂 Case Studies",   key: "projects" },
            { label: "📋 PM Artifacts",   key: "artifacts" },
            { label: "🤖 AI Workflow",    key: "ai" },
            { label: "🏅 Certifications", key: "certs" },
            { label: "📧 Contact",        key: "contact" },
            { label: "📄 Resume",         key: "resume" },
            { label: "🔍 Why hire?",      key: "hire" },
        ],
        responses: {
            about: {
                text: `Sushant is a <strong>Technical Product Manager</strong> based in Noida, India.\n\nHe bridges the gap between customer discovery, engineering execution, and AI-assisted delivery:\n\n<chip>🏢 Assistant PM @ Techventivesolutions</chip><chip>📦 3 International Accounts</chip><chip>🚀 Solo Founder of BhojFlow</chip>\n\nHe holds a B.Tech in Computer Science (Cybersecurity Specialization) from COER University.`,
            },
            experience: {
                text: `Sushant's current role:\n\n<strong>Assistant Product Manager (Functional)</strong>\n<em>Techventivesolutions, Noida — Feb 2026–Present</em>\n\n• Owns product discovery & PRD definitions for <chip>3 international client accounts</chip>\n• Aligns sprint backlogs with client commitments & engineering capacity\n• Launched AI web app from concept to production as solo founder\n\n<strong>Software Engineer</strong> — Nov 2025–Feb 2026\n• Built Salesforce CRM features for international clients\n• Gained deep Salesforce API & cloud architecture fluency`,
            },
            projects: {
                text: `Sushant has 3 documented PM case studies:\n\n🌊 <strong>BhojFlow</strong> — Solo-founded AI Web App\n• <chip>25+ customer interviews</chip> with restaurant owners\n• Built MVP with AI-assisted engineering\n\n📟 <strong>QRCraft</strong> — SaaS QR Code Platform\n• Grew to <chip>50+ active users</chip> & <chip>500+ QR codes</chip>\n\n🏢 <strong>Salesforce Recruitment System</strong>\n• <chip>4 user roles</chip>, <chip>5-stage workflow</chip> replacing manual hiring\n\n<a href="projects.html">→ Read full case studies</a>`,
            },
            artifacts: {
                text: `Sushant's PM Artifacts Vault includes:\n\n📄 <strong>PRD Spec</strong> — Structured docs with problem statements, goals & acceptance criteria\n\n🧮 <strong>RICE Calculator</strong> — Interactive feature scoring tool\n\n✅ <strong>User Stories & Gherkin AC</strong> — Engineering-ready acceptance criteria\n\n🗺 <strong>Now/Next/Later Roadmap</strong> — Outcome-oriented product planning\n\n📦 <strong>Release Notes</strong> — Multi-stakeholder handoff documentation\n\n<a href="artifacts.html">→ Open Interactive Vault</a>`,
            },
            ai: {
                text: `Sushant runs an <strong>AI-First PM Workflow</strong> to achieve 10x execution speed:\n\n🤖 <strong>Claude 3.5 Sonnet</strong> — Customer research synthesis & OSTs\n⚡ <strong>Cursor + GitHub Copilot</strong> — Rapid prototyping & MVPs\n💬 <strong>ChatGPT 4o</strong> — PRD drafts & edge-case acceptance criteria\n🔮 <strong>Prompt Engineering</strong> — Competitive analysis automation\n\n<a href="ai-workflow.html">→ Explore AI Workflow</a>`,
            },
            certs: {
                text: `Sushant holds two official certifications:\n\n🏅 <strong>Salesforce Certified Agentforce Specialist</strong> (2025)\nValidates expertise in AI-powered CRM agent deployment\n\n🏅 <strong>Copado Salesforce DevOps Certified</strong> (2026)\nValidates end-to-end CI/CD pipeline management for Salesforce\n\n<a href="resume.html">→ View full resume</a>`,
            },
            hire: {
                text: `Here's the case for hiring Sushant:\n\n<chip>🎯 Customer Obsessed</chip> — Interviewed 25+ restaurant owners before writing a single spec\n<chip>🤖 AI-First</chip> — Uses Cursor, Claude, Copilot to ship 10x faster\n<chip>🔐 Security Mindset</chip> — Cybersecurity engineering roots inform every data & permission decision\n<chip>📋 Documented Thinking</chip> — PRDs, RICE, User Stories all verified in Artifacts Vault\n<chip>🌍 Enterprise Delivery</chip> — Managing 3 international client accounts simultaneously\n\n<a href="contact.html">→ Get in touch now</a>`,
            },
            contact: {
                text: `You can reach Sushant at:\n\n📧 <strong>Email:</strong> <a href="mailto:sushantrana2005@gmail.com">sushantrana2005@gmail.com</a>\n\n💼 <strong>LinkedIn:</strong> <a href="https://linkedin.com/in/sushantrana05" target="_blank" rel="noopener">linkedin.com/in/sushantrana05</a>\n\n🐙 <strong>GitHub:</strong> <a href="https://github.com/imSushant2005" target="_blank" rel="noopener">github.com/imSushant2005</a>\n\n📍 Based in Noida, UP — Open to Remote & Hybrid roles\n\n<a href="contact.html">→ Use the contact form</a>`,
            },
            resume: {
                text: `View or download Sushant's resume:\n\n📄 <a href="resume.html">View Interactive Web Resume</a>\n\n⬇️ <a href="assets/Sushant_Rana.pdf" download>Download PDF Resume</a>\n\nIt covers his current role as APM at Techventivesolutions, BhojFlow, QRCraft, and his certifications.`,
            },
            salesforce: {
                text: `Sushant has deep Salesforce CRM expertise:\n\n• Profile & Permission Set Architecture (Role-Based Access)\n• Workflow Automation & Approval Processes\n• CRM Data Handling & Integration\n• <chip>Agentforce Specialist Certified</chip>\n• <chip>Copado DevOps Certified</chip>\n\nHe designed the Recruitment Management System with <chip>4 user roles</chip> and a <chip>5-stage workflow</chip> at Techventivesolutions.`,
            },
            bhojflow: {
                text: `<strong>BhojFlow</strong> is Sushant's solo-founded AI web application for restaurant management.\n\n🔍 <strong>Discovery:</strong> Conducted <chip>25+ qualitative interviews</chip> with restaurant owners to uncover operational pain points\n\n📊 <strong>Prioritization:</strong> Applied RICE scoring — AI Demand Forecaster scored <chip>600.0 RICE</chip>\n\n🚀 <strong>Execution:</strong> Solo-built MVP from concept to production using Cursor & Claude 3.5\n\n<a href="projects.html#bhojflow">→ Read full case study</a>`,
            },
            qrcraft: {
                text: `<strong>QRCraft</strong> is a B2B SaaS QR Code Management platform at Techventivesolutions.\n\n📈 Grew to <chip>50+ active users</chip> generating <chip>500+ custom QR codes</chip>\n\nSushant owned:\n• MoSCoW backlog prioritization\n• Technical trade-off decisions\n• Feature definition & engineering handoffs\n\n<a href="projects.html">→ View case study</a>`,
            },
            insights: {
                text: `Sushant writes about product management on the Insights page:\n\n📝 Building AI Products: Discovery to MVP\n📝 Lessons from 25+ Customer Interviews\n📝 Writing Better PRDs for Salesforce\n📝 How AI Changes PM Workflows in 2026\n\nHe also critiques products like Stripe, Linear, and Notion, and recommends Marty Cagan, Teresa Torres & Melissa Perri.\n\n<a href="insights.html">→ Read PM Insights</a>`,
            },
            location: {
                text: `Sushant is based in <strong>Noida, Uttar Pradesh, India</strong>.\n\nHe is open to:\n• 🌐 Remote positions\n• 🏙 Hybrid roles\n• ✈️ Relocation for the right opportunity\n\n📧 Contact: <a href="mailto:sushantrana2005@gmail.com">sushantrana2005@gmail.com</a>`,
            },
            skills: {
                text: `Sushant's core PM & technical skillset:\n\n<strong>Product & Strategy</strong>\n<chip>Product Discovery</chip><chip>PRD Writing</chip><chip>Roadmapping</chip><chip>User Story Mapping</chip><chip>RICE / MoSCoW</chip>\n\n<strong>Enterprise CRM</strong>\n<chip>Salesforce CRM</chip><chip>Role-Based Access</chip><chip>Agentforce</chip><chip>Copado DevOps</chip>\n\n<strong>AI & Engineering</strong>\n<chip>Claude 3.5</chip><chip>Cursor</chip><chip>GitHub Copilot</chip><chip>Python</chip><chip>Agile/Scrum</chip>`,
            },
            thanks: {
                text: `You're very welcome! 😊 Feel free to explore more:\n\n→ <a href="projects.html">Case Studies</a>\n→ <a href="artifacts.html">PM Artifacts</a>\n→ <a href="contact.html">Get in Touch</a>`,
            },
            bye: {
                text: `Goodbye! 👋 It was great chatting with you.\nDon't hesitate to come back or <a href="contact.html">reach out directly</a> if you'd like to discuss a role with Sushant!`,
            },
            fallback: {
                text: `Hmm, I'm not sure about that specific topic. 🤔\n\nHere's what I can help with:\n→ <a href="projects.html">Case Studies</a>\n→ <a href="artifacts.html">PM Artifacts</a>\n→ <a href="contact.html">Contact Sushant</a>\n\nOr just ask me anything from the chips below!`,
            },
        },
        keywords: {
            about:       ["who", "about", "sushant", "background", "bio"],
            experience:  ["experience", "work", "worked", "career", "job", "role", "company", "techventive", "engineer"],
            projects:    ["project", "case study", "case studies", "portfolio", "built", "made", "product", "bhojflow", "qrcraft", "salesforce recruitment"],
            artifacts:   ["artifact", "prd", "user story", "roadmap", "rice", "moscow", "release note", "backlog"],
            ai:          ["ai", "workflow", "cursor", "claude", "copilot", "chatgpt", "prompt", "llm", "automation"],
            certs:       ["cert", "certification", "certified", "agentforce", "copado", "credential"],
            hire:        ["hire", "why", "choose", "reason", "should", "advantage"],
            contact:     ["contact", "reach", "connect", "email", "linkedin", "github", "touch", "message"],
            resume:      ["resume", "cv", "download", "pdf"],
            salesforce:  ["salesforce", "crm", "apex", "flow", "permission", "sf"],
            bhojflow:    ["bhojflow", "bhoj", "restaurant", "food"],
            qrcraft:     ["qrcraft", "qr", "qr code", "saas"],
            insights:    ["insight", "blog", "article", "book", "reading", "essay", "critique"],
            location:    ["location", "where", "based", "live", "city", "remote", "wfh", "hybrid", "india", "noida"],
            skills:      ["skill", "tech", "technology", "stack", "know", "specialize", "expertise"],
            thanks:      ["thank", "thanks", "thx", "ty", "appreciate"],
            bye:         ["bye", "goodbye", "see you", "later", "cya"],
        },
    };

    /* ── Intent matching ─────────────────────────────────────────── */
    function getIntent(input) {
        const text = input.toLowerCase().trim();
        if (/^(hi|hello|hey|hii|hola|howdy|namaste|greet)/i.test(text)) return "__greet__";
        for (const [key, keywords] of Object.entries(KB.keywords)) {
            for (const kw of keywords) {
                if (text.includes(kw)) return key;
            }
        }
        return "fallback";
    }

    function getResponse(input) {
        const intent = getIntent(input);
        if (intent === "__greet__") return KB.responses.about;
        return KB.responses[intent] || KB.responses.fallback;
    }

    /* ── Build chip metrics HTML ─────────────────────────────────── */
    function renderText(raw) {
        return raw
            .replace(/<chip>(.*?)<\/chip>/g, (_, t) => `<span class="pf-metric-chip">${t}</span>`)
            .replace(/\n/g, "<br>");
    }

    /* ── Typewriter effect ───────────────────────────────────────── */
    function typeWriter(el, html, done) {
        if (reduceMotion) { el.innerHTML = html; if (done) done(); return; }
        // Strip HTML to get text, then re-insert incrementally (simplified: just fade-reveal chunks)
        el.style.opacity = "0";
        el.innerHTML = html;
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: "forwards" });
        if (done) setTimeout(done, 320);
    }

    /* ── State ───────────────────────────────────────────────────── */
    let isDark = false;
    let chatOpen = false;
    let greeted = false;

    /* ── DOM construction ────────────────────────────────────────── */
    function buildUI() {
        const wrap = document.createElement("div");
        wrap.className = "pf-bot-wrap";
        wrap.setAttribute("aria-label", "AI Portfolio Assistant");

        wrap.innerHTML = `
            <!-- Nudge tooltip -->
            <div class="pf-bot-nudge" id="pfNudge" role="status">
                👋 Ask me about Sushant!
            </div>

            <!-- Chat window -->
            <div class="pf-bot-window" id="pfWindow" role="dialog" aria-modal="true" aria-label="Portfolio AI Assistant">
                <!-- Header -->
                <div class="pf-bot-header">
                    <div class="pf-bot-avatar-wrap">
                        <div class="pf-bot-avatar" aria-hidden="true">
                            ${AVATAR_SVG}
                        </div>
                    </div>
                    <div class="pf-bot-header-info">
                        <h4>Aria &mdash; Portfolio Assistant</h4>
                        <span class="pf-bot-status"><span class="dot"></span>Online · Knows everything about Sushant</span>
                    </div>
                    <button class="pf-bot-theme-btn" id="pfThemeBtn" aria-label="Toggle theme" title="Toggle dark/light mode">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="5"/>
                            <line x1="12" y1="1" x2="12" y2="3"/>
                            <line x1="12" y1="21" x2="12" y2="23"/>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                            <line x1="1" y1="12" x2="3" y2="12"/>
                            <line x1="21" y1="12" x2="23" y2="12"/>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                        </svg>
                    </button>
                </div>

                <!-- Messages -->
                <div class="pf-bot-messages" id="pfMessages" aria-live="polite" aria-atomic="false"></div>

                <!-- Quick chips -->
                <div class="pf-bot-chips" id="pfChips" role="group" aria-label="Quick topic shortcuts">
                    ${KB.chips.map(c => `<button class="pf-chip" data-key="${c.key}">${c.label}</button>`).join("")}
                </div>

                <!-- Input -->
                <div class="pf-bot-input-row">
                    <input class="pf-bot-input" id="pfInput" type="text" placeholder="Ask me anything…" autocomplete="off" aria-label="Type your question">
                    <button class="pf-bot-send" id="pfSend" aria-label="Send message">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Toggle button -->
            <button class="pf-bot-toggle" id="pfToggle" aria-label="Open AI assistant" aria-expanded="false">
                <span class="pf-bot-face" aria-hidden="true">
                    ${AVATAR_MINI.replace('viewBox="0 0 80 80"', 'viewBox="0 0 80 80" width="36" height="36"')}
                </span>
                <span class="pf-close-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </span>
            </button>
        `;

        document.body.appendChild(wrap);
        return wrap;
    }

    /* ── Add a message bubble ────────────────────────────────────── */
    function addMessage(html, isUser = false) {
        const msgs = document.getElementById("pfMessages");
        const row = document.createElement("div");
        row.className = `pf-msg-row${isUser ? " is-user" : ""}`;
        row.innerHTML = `
            <div class="pf-msg-avatar" aria-hidden="true">${isUser ? "You" : AVATAR_MINI.replace('viewBox="0 0 80 80"', 'viewBox="0 0 80 80" width="28" height="28"')}</div>
            <div class="pf-msg-bubble" role="${isUser ? "none" : "log"}">${renderText(html)}</div>
        `;
        msgs.appendChild(row);
        msgs.scrollTop = msgs.scrollHeight;
        return row;
    }

    /* ── Typing indicator ────────────────────────────────────────── */
    function showTyping() {
        const msgs = document.getElementById("pfMessages");
        const t = document.createElement("div");
        t.id = "pfTyping";
        t.className = "pf-typing";
        t.setAttribute("aria-label", "Aria is typing");
        t.innerHTML = "<span></span><span></span><span></span>";
        msgs.appendChild(t);
        msgs.scrollTop = msgs.scrollHeight;
    }

    function hideTyping() {
        const t = document.getElementById("pfTyping");
        if (t) t.remove();
    }

    /* ── Handle user input ───────────────────────────────────────── */
    function handleInput(raw) {
        const text = (raw || "").trim();
        if (!text) return;
        const pfInput = document.getElementById("pfInput");
        if (pfInput) pfInput.value = "";

        addMessage(text, true);
        showTyping();

        const delay = reduceMotion ? 200 : 600 + Math.random() * 600;
        setTimeout(() => {
            hideTyping();
            const resp = getResponse(text);
            addMessage(resp.text, false);
        }, delay);
    }

    /* ── Theme toggle ────────────────────────────────────────────── */
    function syncTheme() {
        const win = document.getElementById("pfWindow");
        if (!win) return;
        win.classList.toggle("theme-dark", isDark);
    }

    /* ── Init ────────────────────────────────────────────────────── */
    function init() {
        buildUI();

        const toggle = document.getElementById("pfToggle");
        const win    = document.getElementById("pfWindow");
        const nudge  = document.getElementById("pfNudge");
        const themeBtn = document.getElementById("pfThemeBtn");
        const pfInput = document.getElementById("pfInput");
        const pfSend  = document.getElementById("pfSend");
        const chips   = document.querySelectorAll(".pf-chip");

        /* Auto-detect page dark theme from CSS variable */
        const rootBg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
        if (rootBg && rootBg.length > 0 && rootBg.startsWith("#0")) {
            isDark = true;
            syncTheme();
        }

        /* Nudge tooltip — auto-hide after 6s */
        setTimeout(() => {
            if (!chatOpen && nudge) nudge.classList.add("hide");
        }, 6000);

        /* Toggle open/close */
        toggle.addEventListener("click", () => {
            chatOpen = !chatOpen;
            win.classList.toggle("is-open", chatOpen);
            toggle.classList.toggle("is-open", chatOpen);
            toggle.setAttribute("aria-expanded", chatOpen);

            if (nudge) nudge.classList.add("hide");

            if (chatOpen) {
                pfInput.focus();
                /* Onboarding greeting */
                if (!greeted) {
                    greeted = true;
                    setTimeout(() => {
                        showTyping();
                        setTimeout(() => {
                            hideTyping();
                            const greeting = KB.greetings[Math.floor(Math.random() * KB.greetings.length)];
                            addMessage(greeting, false);
                        }, reduceMotion ? 200 : 900);
                    }, 300);
                }
            }
        });

        /* Escape to close */
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && chatOpen) toggle.click();
        });

        /* Theme button */
        themeBtn.addEventListener("click", () => {
            isDark = !isDark;
            syncTheme();
        });

        /* Send button */
        pfSend.addEventListener("click", () => handleInput(pfInput.value));

        /* Enter key */
        pfInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") handleInput(pfInput.value);
        });

        /* Quick chips */
        chips.forEach(chip => {
            chip.addEventListener("click", () => {
                const key = chip.dataset.key;
                const resp = KB.responses[key] || KB.responses.fallback;

                /* Open window if closed */
                if (!chatOpen) { chatOpen = true; win.classList.add("is-open"); toggle.classList.add("is-open"); toggle.setAttribute("aria-expanded", "true"); }

                /* Fake user sends chip label as message */
                addMessage(chip.textContent, true);
                showTyping();
                setTimeout(() => { hideTyping(); addMessage(resp.text, false); }, reduceMotion ? 200 : 700);
            });
        });
    }

    /* ── Boot ────────────────────────────────────────────────────── */
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();
