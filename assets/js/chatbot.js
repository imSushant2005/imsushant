/**
 * AI Portfolio Chatbot v4.0 — Sushant Rana
 * Software Engineer | DevOps, Release & Cloud Workflows
 */
(function () {
    "use strict";

    /* ── Helpers ─────────────────────────────────────────────────── */
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ── Cartoon Face SVG ────────────────────────────────────────── */
    const AVATAR_SVG = `
        <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" fill="none">
          <rect x="14" y="10" width="52" height="48" rx="20" fill="#EEF2FF"/>
          <rect x="37" y="2" width="6" height="12" rx="3" fill="#818CF8"/>
          <circle cx="40" cy="2" r="4" fill="#4F46E5"/>
          <rect class="pf-eye-l" x="22" y="24" width="12" height="14" rx="6" fill="#4F46E5"/>
          <rect class="pf-eye-r" x="46" y="24" width="12" height="14" rx="6" fill="#4F46E5"/>
          <circle cx="26" cy="28" r="3" fill="white"/>
          <circle cx="50" cy="28" r="3" fill="white"/>
          <path class="pf-mouth" d="M28 44 Q40 54 52 44" stroke="#4F46E5" stroke-width="3" stroke-linecap="round" fill="none"/>
          <rect x="4" y="22" width="12" height="20" rx="6" fill="#C7D2FE"/>
          <rect x="64" y="22" width="12" height="20" rx="6" fill="#C7D2FE"/>
          <ellipse cx="24" cy="46" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.6"/>
          <ellipse cx="56" cy="46" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.6"/>
        </svg>`;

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

    /* ── Knowledge Base (SWE / DevOps / Release Engineering) ─────── */
    const KB = {
        greetings: [
            `👋 Hey there! I'm <strong>Aria</strong>, Sushant's AI engineering assistant.<br>Ask me about his Software Engineering experience, CI/CD &amp; release workflows, hackathon builds, certifications, or active DevOps upskilling!`,
            `Hi! I'm <strong>Aria</strong>. 🤖⚡<br>I can walk you through Sushant's engineering stack, Copado DevOps work, college/hackathon projects, and what he's learning next. What would you like to explore?`,
        ],
        chips: [
            { label: "👨‍💻 About Sushant", key: "about" },
            { label: "🛠️ Skills & Stack", key: "skills" },
            { label: "📈 Learning & Goals", key: "learning" },
            { label: "🗂 Engineering Work", key: "projects" },
            { label: "🚀 Hackathons & Builds", key: "hackathons" },
            { label: "⚙️ DevOps Artifacts", key: "artifacts" },
            { label: "🏅 Certifications", key: "certs" },
            { label: "🎯 Why Hire?", key: "hire" },
            { label: "📄 Resume", key: "resume" },
            { label: "📧 Contact", key: "contact" },
        ],
        responses: {
            about: {
                text: `Sushant Rana is a <strong>Software Engineer</strong> based in Noida, Uttar Pradesh, India, targeting <strong>Software Engineer, Associate DevOps, Release Engineer, and Cloud &amp; Application Support</strong> roles (0–2 YOE).\n\n<chip>🏢 SWE @ Techventive Solutions</chip><chip>🌍 3 Concurrent Client Accounts</chip><chip>🛡️ Cybersecurity B.Tech</chip>\n\nHe holds a B.Tech in CSE with Cybersecurity Specialization from COER University (2022–2026) and brings hands-on experience in CI/CD release workflows, Git, Jira, APIs, and RBAC.`,
            },
            experience: {
                text: `Sushant's current industry experience:\n\n<strong>Software Engineer</strong>\n<em>Techventive Solutions Pvt. Ltd. — Dehradun, India (Nov 2025 – Present)</em>\n\n• Executes <strong>sandbox-to-production release readiness</strong> &amp; CI/CD workflows across <chip>3 concurrent international client accounts</chip>\n• Tracks sprint deliverables in <strong>Jira</strong> within Agile/Scrum cycles &amp; maintains <strong>Git</strong> version history\n• Builds cloud-based application features, database workflows &amp; API integrations\n• Designs &amp; audits <strong>RBAC / least-privilege</strong> access controls across multi-role client platforms`,
            },
            projects: {
                text: `Sushant's production &amp; engineering case studies:\n\n🌊 <strong>BhojFlow</strong> — Solo-Built AI Web App\n• Balanced scalability, reliability &amp; cloud cost from architecture to live MVP; iterated from user feedback\n\n📟 <strong>QRCraft</strong> — SaaS QR Platform\n• Supported platform serving <chip>50+ active users</chip> &amp; <chip>500+ generated QR codes</chip>; collaborated on infrastructure trade-offs\n\n🏢 <strong>Enterprise Recruitment Management System</strong>\n• <chip>5-stage pipeline</chip> + <chip>4-role RBAC</chip> least-privilege model reducing duplicate records\n\n<a href="projects.html">→ Explore all case studies &amp; hackathon builds</a>`,
            },
            hackathons: {
                text: `Sushant has built hands-on college &amp; hackathon projects across full-stack, computer vision, and mobile:\n\n🎙️ <strong>Langua Link</strong> — Real-time cross-language voice/chat app (<chip>FastAPI</chip> <chip>WebSockets</chip> <chip>React</chip> <chip>RVC</chip>)\n\n🥊 <strong>FightCam AI</strong> — Real-time CV action detection (<chip>OpenCV</chip> <chip>MediaPipe</chip> <chip>Python</chip>) with live video demo &amp; GitHub SDK\n\n🐍 <strong>Snake Fusion</strong> — Cross-platform mobile game (<chip>Flutter</chip> <chip>Dart</chip>) with shop, leaderboard &amp; settings\n\n🤖 Plus ML/API builds: AI Support Chatbot (Transformers/FastAPI), Medical Diagnosis Assistant (XGBoost/Flask), Vision Engine (PyTorch).\n\n<a href="projects.html#hackathon-projects">→ View screenshots, video demo &amp; GitHub links</a>`,
            },
            artifacts: {
                text: `Sushant's <strong>Engineering Artifacts Vault</strong> showcases real delivery documentation:\n\n📄 <strong>Release Spec (REL-2026-004)</strong> — Deployment scope, go/no-go gates &amp; rollback plans\n\n⚙️ <strong>Copado CI/CD Pipeline</strong> — 5-stage promotion gates from Dev Sandbox to Production\n\n🛡️ <strong>RBAC Access Matrix</strong> — 4-role least-privilege model with field-level salary masking\n\n✅ <strong>Gherkin Acceptance Criteria</strong> — Edge-case test specs for sprint verification\n\n📦 <strong>Release Notes</strong> — Clear handoff documentation for international clients\n\n<a href="artifacts.html">→ Open Engineering Artifacts Vault</a>`,
            },
            ai: {
                text: `Sushant uses an <strong>AI-Assisted Engineering Workflow</strong> to deliver faster without compromising security or code quality:\n\n💻 <strong>GitHub Copilot</strong> — Feature implementation, unit test scaffolding &amp; PR prep\n⚡ <strong>Cursor &amp; Claude</strong> — API prototyping, debugging &amp; edge-case verification\n🚀 <strong>Copado DevOps</strong> — Branch-based CI/CD deployments &amp; sandbox-to-prod promotion\n📝 <strong>Prompt Engineering</strong> — Structured release notes &amp; Gherkin test specs\n\n<a href="ai-workflow.html">→ Explore AI Engineering Workflow</a>`,
            },
            certs: {
                text: `Sushant holds two industry certifications:\n\n🏅 <strong>Copado Salesforce DevOps Certified</strong> (2026)\nValidates CI/CD pipeline orchestration, Git branching, and release deployment practices\n\n🏅 <strong>Salesforce Certified Agentforce Specialist</strong> (2025)\nValidates cloud CRM automation and AI agent configuration\n\n<a href="resume.html">→ View credentials on Resume</a>`,
            },
            skills: {
                text: `Sushant separates <strong>production-practiced skills</strong> from <strong>active hands-on ramp-up</strong>:\n\n<strong>Production-Practiced Core:</strong>\n<chip>Python</chip><chip>Git &amp; GitHub</chip><chip>CI/CD &amp; Release Workflows</chip><chip>Jira / Agile Scrum</chip><chip>APIs &amp; Integrations</chip><chip>Databases</chip><chip>RBAC / Least Privilege</chip><chip>Cybersecurity</chip>\n\n<strong>Actively Practicing (Hands-On Ramp-Up):</strong>\n<chip>Linux</chip><chip>AWS</chip><chip>Docker</chip><chip>Jenkins</chip>\n\n<em>Note: Linux, AWS, Docker &amp; Jenkins are active upskilling areas — not claimed as production ownership at Techventive Solutions.</em>`,
            },
            learning: {
                text: `Sushant's <strong>Learning Roadmap &amp; Future Engineering Goals</strong>:\n\n🔧 <strong>Currently Ramping Up (Hands-On Labs):</strong>\n• <chip>Linux</chip> CLI, permissions, systemd &amp; shell scripting\n• <chip>AWS</chip> core cloud services (IAM, EC2, S3, VPC basics)\n• <chip>Docker</chip> containerizing Python/FastAPI apps\n• <chip>Jenkins</chip> automated build &amp; test pipelines\n\n🎯 <strong>Target Roles (0–2 YOE):</strong>\nSoftware Engineer · Associate DevOps Engineer · Release Engineer · Cloud &amp; Application Support\n\n🚀 <strong>Long-Term Goal:</strong> Grow from release &amp; CRM delivery into full-stack Cloud Infrastructure, CI/CD Automation &amp; SRE ownership.\n\n<a href="about.html#learning-roadmap">→ See full Learning Roadmap</a>`,
            },
            hire: {
                text: `Why Sushant is strong hiring material for 0–2 YOE SWE / DevOps / Release roles:\n\n<chip>🚀 Real Release Discipline</chip> Manages sandbox-to-prod CI/CD gates across 3 international accounts\n<chip>🛡️ Security-First Mindset</chip> Cybersecurity B.Tech + RBAC/least-privilege implementation experience\n<chip>🏅 Copado DevOps Certified</chip> Proven release &amp; version-control workflow fluency\n<chip>🔨 Proven Builder</chip> Solo-shipped BhojFlow MVP + built Langua Link, FightCam AI &amp; Snake Fusion\n<chip>📈 High Learning Velocity</chip> Actively building hands-on depth in Linux, AWS, Docker &amp; Jenkins\n\n<a href="contact.html">→ Reach out to schedule an interview</a>`,
            },
            contact: {
                text: `Connect directly with Sushant:\n\n📧 <strong>Email:</strong> <a href="mailto:sushantrana2005@gmail.com">sushantrana2005@gmail.com</a>\n\n💼 <strong>LinkedIn:</strong> <a href="https://linkedin.com/in/sushantrana05" target="_blank" rel="noopener">linkedin.com/in/sushantrana05</a>\n\n🐙 <strong>GitHub:</strong> <a href="https://github.com/imSushant2005" target="_blank" rel="noopener">github.com/imSushant2005</a>\n\n📍 Noida, Uttar Pradesh, India — Open to Remote, Hybrid &amp; On-site roles\n\n<a href="contact.html">→ Open Contact Form</a>`,
            },
            resume: {
                text: `View or download Sushant's resume:\n\n📄 <a href="resume.html">View Web Resume (SWE &amp; DevOps)</a>\n\n⬇️ <a href="assets/Sushant_Rana.pdf" download>Download PDF Resume</a>\n\nCovers Techventive Solutions (Nov 2025–Present), BhojFlow, QRCraft, Enterprise Recruitment System, College/Hackathon builds, Copado &amp; Salesforce certifications, and B.Tech CSE (Cybersecurity).`,
            },
            salesforce: {
                text: `Sushant's Salesforce &amp; Copado engineering experience:\n\n• Sandbox-to-production CI/CD workflows &amp; Copado DevOps pipelines\n• 4-role RBAC &amp; field-level security (least-privilege access control)\n• REST API integrations &amp; automated 5-stage CRM workflows\n• <chip>Copado Salesforce DevOps Certified (2026)</chip>\n• <chip>Salesforce Certified Agentforce Specialist (2025)</chip>`,
            },
            bhojflow: {
                text: `<strong>BhojFlow</strong> is Sushant's solo-built AI-powered web application.\n\n• Took MVP from initial architecture to live production launch solo\n• Balanced scalability, reliability &amp; infrastructure cost (polling vs WebSockets trade-off, API-based inference)\n• Iterated using live user feedback across structured release cycles\n\n<a href="projects.html#bhojflow-pane">→ View engineering case study</a>`,
            },
            qrcraft: {
                text: `<strong>QRCraft</strong> is a QR Code Management SaaS platform.\n\n📈 Supported platform serving <chip>50+ active users</chip> and <chip>500+ generated QR codes</chip>\n• Collaborated on requirements, API tracking integrations, and scalable infrastructure trade-offs\n\n<a href="projects.html#qrcraft-pane">→ View case study</a>`,
            },
            insights: {
                text: `Sushant shares engineering reflections on the Insights page:\n\n📝 Sandbox-to-Production Release Readiness\n📝 Least-Privilege RBAC Design for Multi-Role CRM Systems\n📝 REST API Integration Patterns in International Client Delivery\n📝 AI Coding Tools in 2026 Engineering Workflows\n\nRecommended reading: <em>The Phoenix Project</em>, <em>The Unicorn Project</em>, <em>Accelerate</em>, and Google's <em>Site Reliability Engineering</em>.\n\n<a href="insights.html">→ Read Engineering Notes</a>`,
            },
            location: {
                text: `Sushant is based in <strong>Noida, Uttar Pradesh, India</strong> (working with Techventive Solutions, Dehradun).\n\nOpen to:\n• 🌐 Remote roles\n• 🏙 Hybrid / On-site roles (Noida / Delhi NCR / Bangalore / Pune / Relocation)\n\n📧 <a href="mailto:sushantrana2005@gmail.com">sushantrana2005@gmail.com</a>`,
            },
            thanks: {
                text: `You're very welcome! 😊 Explore more:\n\n→ <a href="projects.html">Case Studies &amp; Hackathon Builds</a>\n→ <a href="artifacts.html">Engineering Artifacts Vault</a>\n→ <a href="contact.html">Contact Sushant</a>`,
            },
            bye: {
                text: `Goodbye! 👋 Thanks for checking out Sushant's engineering portfolio.\nFeel free to <a href="contact.html">reach out anytime</a> if you're hiring for SWE, DevOps, Release, or Cloud Support roles!`,
            },
            fallback: {
                text: `I didn't quite catch that — try asking about Sushant's <strong>skills</strong>, <strong>learning roadmap</strong>, <strong>hackathon projects</strong>, <strong>CI/CD experience</strong>, or <strong>certifications</strong>! 🤔\n\nOr tap one of the quick chips below.`,
            },
        },
        keywords: {
            about:       ["who", "about", "sushant", "background", "bio", "education", "coer", "college", "degree"],
            experience:  ["experience", "work", "worked", "career", "job", "role", "company", "techventive", "swe", "software engineer"],
            hackathons:  ["hackathon", "college project", "langua", "fightcam", "snake", "flutter", "opencv", "mediapipe", "fastapi", "chatbot", "medical", "vision"],
            projects:    ["project", "case study", "case studies", "portfolio", "built", "made", "bhojflow", "qrcraft", "recruitment"],
            artifacts:   ["artifact", "release spec", "pipeline", "rbac", "user story", "gherkin", "release note", "runbook", "rollback"],
            ai:          ["ai", "workflow", "cursor", "claude", "copilot", "prompt", "llm"],
            certs:       ["cert", "certification", "certified", "agentforce", "copado", "credential"],
            learning:    ["learn", "learning", "upskill", "future", "goal", "goals", "roadmap", "linux", "aws", "docker", "jenkins", "next", "kubernetes", "terraform"],
            skills:      ["skill", "tech", "technology", "stack", "know", "specialize", "expertise", "python", "git", "github", "jira", "api", "database", "cybersecurity", "devops"],
            hire:        ["hire", "why", "choose", "reason", "should", "advantage", "fit", "candidate", "recruiter"],
            contact:     ["contact", "reach", "connect", "email", "linkedin", "github", "touch", "message"],
            resume:      ["resume", "cv", "download", "pdf"],
            salesforce:  ["salesforce", "crm", "apex", "flow", "permission", "sf"],
            bhojflow:    ["bhojflow", "bhoj", "restaurant"],
            qrcraft:     ["qrcraft", "qr"],
            insights:    ["insight", "blog", "article", "book", "reading", "essay", "note", "phoenix", "accelerate", "sre"],
            location:    ["location", "where", "based", "live", "city", "remote", "wfh", "hybrid", "india", "noida", "relocate"],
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

    /* ── State ───────────────────────────────────────────────────── */
    let isDark = false;
    let chatOpen = false;
    let greeted = false;

    /* ── DOM construction ────────────────────────────────────────── */
    function buildUI() {
        const wrap = document.createElement("div");
        wrap.className = "pf-bot-wrap";
        wrap.setAttribute("aria-label", "AI Engineering Portfolio Assistant");

        wrap.innerHTML = `
            <div class="pf-bot-nudge" id="pfNudge" role="status">
                👋 Ask me about Sushant's stack!
            </div>

            <div class="pf-bot-window" id="pfWindow" role="dialog" aria-modal="true" aria-label="Portfolio AI Assistant">
                <div class="pf-bot-header">
                    <div class="pf-bot-avatar-wrap">
                        <div class="pf-bot-avatar" aria-hidden="true">
                            ${AVATAR_SVG}
                        </div>
                    </div>
                    <div class="pf-bot-header-info">
                        <h4>Aria &mdash; Engineering Assistant</h4>
                        <span class="pf-bot-status"><span class="dot"></span>Online · SWE &amp; DevOps Portfolio</span>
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

                <div class="pf-bot-messages" id="pfMessages" aria-live="polite" aria-atomic="false"></div>

                <div class="pf-bot-chips" id="pfChips" role="group" aria-label="Quick topic shortcuts">
                    ${KB.chips.map(c => `<button class="pf-chip" data-key="${c.key}">${c.label}</button>`).join("")}
                </div>

                <div class="pf-bot-input-row">
                    <input class="pf-bot-input" id="pfInput" type="text" placeholder="Ask about CI/CD, Linux/AWS, projects…" autocomplete="off" aria-label="Type your question">
                    <button class="pf-bot-send" id="pfSend" aria-label="Send message">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                    </button>
                </div>
            </div>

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

    function handleInput(raw) {
        const text = (raw || "").trim();
        if (!text) return;
        const pfInput = document.getElementById("pfInput");
        if (pfInput) pfInput.value = "";

        addMessage(text, true);
        showTyping();

        const delay = reduceMotion ? 200 : 500 + Math.random() * 450;
        setTimeout(() => {
            hideTyping();
            const resp = getResponse(text);
            addMessage(resp.text, false);
        }, delay);
    }

    function syncTheme() {
        const win = document.getElementById("pfWindow");
        if (!win) return;
        win.classList.toggle("theme-dark", isDark);
    }

    function init() {
        buildUI();

        const toggle = document.getElementById("pfToggle");
        const win    = document.getElementById("pfWindow");
        const nudge  = document.getElementById("pfNudge");
        const themeBtn = document.getElementById("pfThemeBtn");
        const pfInput = document.getElementById("pfInput");
        const pfSend  = document.getElementById("pfSend");
        const chips   = document.querySelectorAll(".pf-chip");

        const rootBg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
        if (rootBg && rootBg.length > 0 && rootBg.startsWith("#0")) {
            isDark = true;
            syncTheme();
        }

        setTimeout(() => {
            if (!chatOpen && nudge) nudge.classList.add("hide");
        }, 6000);

        toggle.addEventListener("click", () => {
            chatOpen = !chatOpen;
            win.classList.toggle("is-open", chatOpen);
            toggle.classList.toggle("is-open", chatOpen);
            toggle.setAttribute("aria-expanded", chatOpen);

            if (nudge) nudge.classList.add("hide");

            if (chatOpen) {
                pfInput.focus();
                if (!greeted) {
                    greeted = true;
                    setTimeout(() => {
                        showTyping();
                        setTimeout(() => {
                            hideTyping();
                            const greeting = KB.greetings[Math.floor(Math.random() * KB.greetings.length)];
                            addMessage(greeting, false);
                        }, reduceMotion ? 200 : 750);
                    }, 250);
                }
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && chatOpen) toggle.click();
        });

        themeBtn.addEventListener("click", () => {
            isDark = !isDark;
            syncTheme();
        });

        pfSend.addEventListener("click", () => handleInput(pfInput.value));

        pfInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") handleInput(pfInput.value);
        });

        chips.forEach(chip => {
            chip.addEventListener("click", () => {
                const key = chip.dataset.key;
                const resp = KB.responses[key] || KB.responses.fallback;

                if (!chatOpen) {
                    chatOpen = true;
                    win.classList.add("is-open");
                    toggle.classList.add("is-open");
                    toggle.setAttribute("aria-expanded", "true");
                }

                addMessage(chip.textContent, true);
                showTyping();
                setTimeout(() => { hideTyping(); addMessage(resp.text, false); }, reduceMotion ? 200 : 550);
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();
