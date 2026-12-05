/* =========================================================
   SANKETH GOWDA — APPLE HIG INTERACTIONS, QUICK LOOK, ⌘K & MOTION
   ========================================================= */

const translations = {
  en: {
    nav_about: "About",
    nav_work: "Projects",
    nav_vault: "Venture Vault",
    nav_contact: "Connect",
    search_label: "Search",
    hero_eyebrow: "FINANCE · MARKETING · SYSTEMS & AI",
    hero_title: "Clear strategy.<br><em>Real engineering.</em><br>Built to scale.",
    hero_lead: "I am Sanketh Gowda. I design software systems, AI workflows, and public-utility ventures where strong technical architecture meets disciplined financial and market thinking.",
    hero_cta_primary: "Explore projects",
    hero_cta_secondary: "Get in touch",
    hero_loc: "Bengaluru, India",
    hero_tags: "Product · Systems · Venture Design",
    profile_sub: "Finance, Marketing & Technology Builder",
    profile_pill: "Bengaluru",
    about_kicker: "01 · PERSPECTIVE",
    about_heading: "Engineered from first principles.<br><em>Grounded in real economics.</em>",
    about_p1: "Technology creates lasting value only when the underlying system is reliable, the user experience is effortless, and the business model pays for itself.",
    about_p2: "With a Bachelor of Computer Applications foundation and an MBA in Finance and Marketing at Presidency University, Bengaluru, I evaluate every initiative across three clear lenses: how it works under the hood, why people choose it, and how it sustains growth.",
    about_p3: "Every software build, AI tool, and infrastructure blueprint I am creating is shared transparently below—while one flagship venture remains sealed until its launch window.",
    about_link: "Connect on LinkedIn ↗",
    fact1_l: "DISCIPLINE",
    fact1_v: "Finance & Marketing",
    fact1_s: "MBA specialization focused on unit economics, positioning, and growth.",
    fact2_l: "FOUNDATION",
    fact2_v: "Systems & Code",
    fact2_s: "BCA background spanning compilers, kernels, web apps, and computer vision.",
    fact3_l: "METHOD",
    fact3_v: "Honest Execution",
    fact3_s: "Clear separation between working code, active prototypes, and early concepts.",
    work_kicker: "02 · SELECTED PROJECTS",
    work_heading: "Nine initiatives.<br><em>One clear standard.</em>",
    work_sub: "Ordered from foundational systems engineering to AI platforms, public infrastructure, and web applications. Select any card for an interactive Quick Look.",
    f_all: "All (9)",
    f_systems: "Systems",
    f_ai: "AI & Vision",
    f_civic: "Civic & Eco",
    f_web: "Web Apps",
    ql_btn: "Quick Look ↗",
    work_note: "<span>TRANSPARENCY STANDARD</span> Every initiative above is labeled with its exact current state—distinguishing completed builds, working prototypes, and early-stage concepts.",
    vault_kicker: "03 · VENTURE VAULT",
    vault_heading: "Something bigger is<br><em>taking shape quietly.</em>",
    vault_p1: "Every technical build above is open—while one flagship venture remains sealed until timing, scale, and execution align.",
    vault_p2: "Great ventures are built with patience before they are announced. Track the live countdown below, or follow ongoing progress on Instagram.",
    t_days: "DAYS",
    t_hours: "HOURS",
    t_mins: "MINUTES",
    t_secs: "SECONDS",
    vault_status: "<span>SEALED</span> Flagship venture identity locked until launch · <a class='text-link' href='https://www.instagram.com/sanketh_gowda_04/' target='_blank' rel='noreferrer'>@sanketh_gowda_04 ↗</a>",
    save_reminder: "Save Reveal Reminder (.ics)",
    contact_kicker: "04 · CONTACT",
    contact_heading: "Let's build<br><em>something that lasts.</em>",
    contact_sub: "Open to product, consulting, finance, marketing, and analytics opportunities—alongside thoughtful conversations with fellow builders.",
    copy_email: "Copy Email",
    c_email: "Email ↗",
    footer_mid: "Designed with clarity. Built from first principles."
  },
  kn: {
    nav_about: "ಪರಿಚಯ",
    nav_work: "ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು",
    nav_vault: "ವೆಂಚರ್ ವಾಲ್ಟ್",
    nav_contact: "ಸಂಪರ್ಕ",
    search_label: "ಹುಡುಕಿ",
    hero_eyebrow: "ಫೈನಾನ್ಸ್ · ಮಾರ್ಕೆಟಿಂಗ್ · ಸಿಸ್ಟಮ್ಸ್ ಮತ್ತು AI",
    hero_title: "ಸ್ಪಷ್ಟ ತಂತ್ರ.<br><em>ನಿಜವಾದ ಎಂಜಿನಿಯರಿಂಗ್.</em><br>ಬೆಳವಣಿಗೆಗಾಗಿ ನಿರ್ಮಾಣ.",
    hero_lead: "ನಾನು ಸಂಕೇತ್ ಗೌಡ. ಬಲವಾದ ತಾಂತ್ರಿಕ ವಿನ್ಯಾಸ ಮತ್ತು ಶಿಸ್ತುಬದ್ಧ ಆರ್ಥಿಕ ಹಾಗೂ ಮಾರುಕಟ್ಟೆ ಚಿಂತನೆ ಒಟ್ಟಿಗೆ ಸೇರುವ ಸಾಫ್ಟ್‌ವೇರ್ ಸಿಸ್ಟಮ್‌ಗಳು, AI ಪರಿಕರಗಳು ಮತ್ತು ಸಾರ್ವಜನಿಕ-ಉಪಯುಕ್ತ ಉದ್ಯಮಗಳನ್ನು ರೂಪಿಸುತ್ತಿದ್ದೇನೆ.",
    hero_cta_primary: "ಪ್ರಾಜೆಕ್ಟ್‌ಗಳನ್ನು ನೋಡಿ",
    hero_cta_secondary: "ಸಂಪರ್ಕಿಸಿ",
    hero_loc: "ಬೆಂಗಳೂರು, ಭಾರತ",
    hero_tags: "ಪ್ರಾಡಕ್ಟ್ · ಸಿಸ್ಟಮ್ಸ್ · ವೆಂಚರ್ ವಿನ್ಯಾಸ",
    profile_sub: "ಫೈನಾನ್ಸ್, ಮಾರ್ಕೆಟಿಂಗ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ನಿರ್ಮಾತೃ",
    profile_pill: "ಬೆಂಗಳೂರು",
    about_kicker: "01 · ದೃಷ್ಟಿಕೋನ",
    about_heading: "ಮೂಲತತ್ವಗಳಿಂದ ನಿರ್ಮಾಣ.<br><em>ನೈಜ ಅರ್ಥಶಾಸ್ತ್ರದ ಅಡಿಪಾಯ.</em>",
    about_p1: "ತಂತ್ರಜ್ಞಾನವು ದೀರ್ಘಕಾಲೀನ ಮೌಲ್ಯವನ್ನು ಸೃಷ್ಟಿಸುವುದು ಅದರ ವ್ಯವಸ್ಥೆ ವಿಶ್ವಾಸಾರ್ಹವಾಗಿದ್ದಾಗ, ಬಳಕೆ ಸುಲಭವಾಗಿದ್ದಾಗ ಮತ್ತು ವ್ಯವಹಾರ ಮಾದರಿ ಸ್ವಾವಲಂಬಿಯಾಗಿದ್ದಾಗ ಮಾತ್ರ.",
    about_p2: "ಬೆಂಗಳೂರಿನ ಪ್ರೆಸಿಡೆನ್ಸಿ ವಿಶ್ವವಿದ್ಯಾಲಯದಲ್ಲಿ ಫೈನಾನ್ಸ್ ಮತ್ತು ಮಾರ್ಕೆಟಿಂಗ್ MBA ಹಾಗೂ ಕಂಪ್ಯೂಟರ್ ಅಪ್ಲಿಕೇಶನ್ಸ್ ಅಡಿಪಾಯದೊಂದಿಗೆ, ಪ್ರತಿ ಯೋಜನೆಯನ್ನು ತಾಂತ್ರಿಕ ವಿನ್ಯಾಸ, ಬಳಕೆದಾರರ ಅಗತ್ಯ ಮತ್ತು ಆರ್ಥಿಕ ಸುಸ್ಥಿರತೆಯ ದೃಷ್ಟಿಯಿಂದ ನಿರ್ಮಿಸುತ್ತೇನೆ.",
    about_p3: "ನನ್ನ ಎಲ್ಲಾ ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಮೂಲಸೌಕರ್ಯ ಯೋಜನೆಗಳನ್ನು ಕೆಳಗೆ ಪಾರದರ್ಶಕವಾಗಿ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ—ಒಂದು ಪ್ರಮುಖ ಉದ್ಯಮ ಮಾತ್ರ ಅನಾವರಣಗೊಳ್ಳುವವರೆಗೆ ವಾಲ್ಟ್‌ನಲ್ಲಿ ಗೌಪ್ಯವಾಗಿದೆ.",
    about_link: "LinkedIn ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ ↗",
    fact1_l: "ವಿಶೇಷತೆ",
    fact1_v: "ಫೈನಾನ್ಸ್ ಮತ್ತು ಮಾರ್ಕೆಟಿಂಗ್",
    fact1_s: "ಆರ್ಥಿಕ ಲೆಕ್ಕಾಚಾರ, ಮಾರುಕಟ್ಟೆ ಸ್ಥಾನೀಕರಣ ಮತ್ತು ಬೆಳವಣಿಗೆಯ ಮೇಲೆ ಕೇಂದ್ರೀಕೃತ MBA.",
    fact2_l: "ಅಡಿಪಾಯ",
    fact2_v: "ಸಿಸ್ಟಮ್ಸ್ ಮತ್ತು ಕೋಡ್",
    fact2_s: "ಕಂಪೈಲರ್, ಕರ್ನಲ್, ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ಅನುಭವ.",
    fact3_l: "ವಿಧಾನ",
    fact3_v: "ಪ್ರಾಮಾಣಿಕ ಅನುಷ್ಠಾನ",
    fact3_s: "ಪೂರ್ಣಗೊಂಡ ಕೋಡ್, ಪ್ರೊಟೊಟೈಪ್ ಮತ್ತು ಆರಂಭಿಕ ಕಲ್ಪನೆಗಳ ನಡುವೆ ಸ್ಪಷ್ಟ ವ್ಯತ್ಯಾಸ.",
    work_kicker: "02 · ಆಯ್ದ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು",
    work_heading: "ಒಂಬತ್ತು ಯೋಜನೆಗಳು.<br><em>ಒಂದೇ ಸ್ಪಷ್ಟ ಮಾನದಂಡ.</em>",
    work_sub: "ಮೂಲ ಸಿಸ್ಟಮ್ಸ್ ಎಂಜಿನಿಯರಿಂಗ್‌ನಿಂದ AI ವೇದಿಕೆಗಳು, ಸಾರ್ವಜನಿಕ ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್‌ಗಳವರೆಗೆ ಕ್ರಮಬದ್ಧವಾಗಿ ಜೋಡಿಸಲಾಗಿದೆ.",
    f_all: "ಎಲ್ಲಾ (9)",
    f_systems: "ಸಿಸ್ಟಮ್ಸ್",
    f_ai: "AI ಮತ್ತು ವಿಷನ್",
    f_civic: "ಸಾರ್ವಜನಿಕ ಮತ್ತು ಪರಿಸರ",
    f_web: "ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್",
    ql_btn: "ವಿವರ ನೋಡಿ ↗",
    work_note: "<span>ಪಾರದರ್ಶಕತೆ</span> ಮೇಲಿನ ಪ್ರತಿಯೊಂದು ಯೋಜನೆಯು ಅದರ ನಿಖರ ಪ್ರಸ್ತುತ ಹಂತದೊಂದಿಗೆ ಗುರುತಿಸಲ್ಪಟ್ಟಿದೆ.",
    vault_kicker: "03 · ವೆಂಚರ್ ವಾಲ್ಟ್",
    vault_heading: "ದೊಡ್ಡದೊಂದು ಯೋಜನೆ<br><em>ಮೌನವಾಗಿ ರೂಪುಗೊಳ್ಳುತ್ತಿದೆ.</em>",
    vault_p1: "ಮೇಲಿನ ಎಲ್ಲಾ ತಾಂತ್ರಿಕ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು ಮುಕ್ತವಾಗಿವೆ—ಆದರೆ ಒಂದು ಪ್ರಮುಖ ಉದ್ಯಮ ಮಾತ್ರ ಸರಿಯಾದ ಸಮಯ ಬರುವವರೆಗೆ ಗೌಪ್ಯವಾಗಿದೆ.",
    vault_p2: "ಉತ್ತಮ ಉದ್ಯಮಗಳನ್ನು ಘೋಷಿಸುವ ಮೊದಲು ತಾಳ್ಮೆಯಿಂದ ನಿರ್ಮಿಸಲಾಗುತ್ತದೆ. ಲೈವ್ ಕೌಂಟ್‌ಡೌನ್ ಗಮನಿಸಿ ಅಥವಾ Instagram ನಲ್ಲಿ ಪ್ರಗತಿಯನ್ನು ಅನುಸರಿಸಿ.",
    t_days: "ದಿನಗಳು",
    t_hours: "ಗಂಟೆಗಳು",
    t_mins: "ನಿಮಿಷಗಳು",
    t_secs: "ಸೆಕೆಂಡುಗಳು",
    vault_status: "<span>ಗೌಪ್ಯ</span> ಪ್ರಮುಖ ಉದ್ಯಮದ ಹೆಸರು ಅನಾವರಣದವರೆಗೆ ಲಾಕ್ ಆಗಿದೆ · <a class='text-link' href='https://www.instagram.com/sanketh_gowda_04/' target='_blank' rel='noreferrer'>@sanketh_gowda_04 ↗</a>",
    save_reminder: "ಜ್ಞಾಪನೆ ಉಳಿಸಿ (.ics)",
    contact_kicker: "04 · ಸಂಪರ್ಕ",
    contact_heading: "ಶಾಶ್ವತವಾದದ್ದನ್ನು<br><em>ಒಟ್ಟಾಗಿ ನಿರ್ಮಿಸೋಣ.</em>",
    contact_sub: "ಪ್ರಾಡಕ್ಟ್, ಕನ್ಸಲ್ಟಿಂಗ್, ಫೈನಾನ್ಸ್, ಮಾರ್ಕೆಟಿಂಗ್ ಮತ್ತು ಅನಾಲಿಟಿಕ್ಸ್ ಅವಕಾಶಗಳಿಗೆ ಮುಕ್ತವಾಗಿದ್ದೇನೆ.",
    copy_email: "ಇಮೇಲ್ ನಕಲಿಸಿ",
    c_email: "ಇಮೇಲ್ ↗",
    footer_mid: "ಸ್ಪಷ್ಟತೆಯೊಂದಿಗೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ. ಮೂಲತತ್ವಗಳಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ."
  }
};

const quickLookData = {
  aera: {
    category: "01 · COMPILER & LANGUAGE DESIGN",
    title: "AERA — Independent Programming Language",
    html: `
      <p>AERA is designed from first principles to make language design transparent, strongly typed, and predictable—bridging readable syntax with full compiler tooling.</p>
      <div class="ql-box">
        <h4>Implemented Pipeline &amp; Tooling (Python Prototype)</h4>
        <p style="margin-bottom:0">Lexer → Parser → AST → Type Checker → Interpreter &amp; IR → Diagnostics, Formatter, Linter, Optimizer, Package Manager, Profiler, Scheduler &amp; Docs Generator. Verified with <strong>283 passing automated tests</strong>. Rust native compiler planned next.</p>
      </div>
      <div class="ql-terminal">
        <div class="ql-term-out" id="aeraTermOut">fn main() { let score: Int = 283; print("AERA tests passed:", score); }
Ready — click a pipeline stage below to inspect.</div>
        <div class="ql-term-chips">
          <button type="button" onclick="document.getElementById('aeraTermOut').textContent='[LEXER] Tokens: FN, IDENT(main), LPAREN, RPAREN, LBRACE, LET, IDENT(score), COLON, TYPE(Int)...'">1. Lex</button>
          <button type="button" onclick="document.getElementById('aeraTermOut').textContent='[TYPECHECK] Verified: score inferred and checked as Int. Zero type mismatches.'">2. Typecheck</button>
          <button type="button" onclick="document.getElementById('aeraTermOut').textContent='[TEST SUITE] 283 / 283 tests passing across variables, loops, functions, arrays, structs & modules.'">3. Run 283 Tests</button>
        </div>
      </div>
    `
  },
  itsos: {
    category: "02 · LOW-LEVEL SYSTEMS",
    title: "ITS OS — Independent Operating System",
    html: `
      <p>Engineered in C and x86 Assembly using GCC, NASM, custom linker scripts, and QEMU/Bochs testing to understand bare-metal execution from boot to interactive shell.</p>
      <div class="ql-terminal">
        <div class="ql-term-out" id="itsTermOut">its-os 32-bit x86 kernel booted.
Click a shell command below to preview ITS OS output:</div>
        <div class="ql-term-chips">
          <button type="button" onclick="document.getElementById('itsTermOut').textContent='its-os> help\nAvailable commands: help, about, version, ticks, clear'">help</button>
          <button type="button" onclick="document.getElementById('itsTermOut').textContent='its-os> about\nITS OS — Experimental 32-bit x86 kernel with IDT, PIC, PIT, Keyboard IRQ, VGA & VBE.'">about</button>
          <button type="button" onclick="document.getElementById('itsTermOut').textContent='its-os> version\nITS OS Kernel v0.1-exp (C + x86 Assembly)'">version</button>
          <button type="button" onclick="document.getElementById('itsTermOut').textContent='its-os> ticks\nPIT Timer Interrupts active · System tick counter running.'">ticks</button>
        </div>
      </div>
    `
  },
  orbitsi: {
    category: "03 · AI ORCHESTRATION",
    title: "ORBIT-SI — Multi-Agent AI Initiative",
    html: `
      <p>ORBIT-SI investigates structured multi-agent workflows where specialized agents handle Research, Planning, Analysis, Execution, and Review sequentially rather than relying on one monolithic prompt.</p>
      <div class="ql-box">
        <h4>Honest Current Stage</h4>
        <p style="margin-bottom:0">Currently in active problem definition, system architecture design, and repository documentation before full production deployment.</p>
      </div>
    `
  },
  rebot: {
    category: "04 · MARU JEEVA & REBOT",
    title: "ReBot by Maru Jeeva — Smart Recycling Ecosystem",
    html: `
      <p><strong>Maru Jeeva</strong> leads community environmental participation, while <strong>ReBot</strong> is a proposed QR-linked smart collection kiosk (for bottles and packets, with future weight sensing and IoT) paired with a companion web platform.</p>
      <div class="ql-box">
        <h4>Planning Assumptions (Pending Pilot Validation)</h4>
        <p style="margin-bottom:0">• User reward assumption: ₹2 per 20g deposited<br>• B2B digital screen ad target: ₹10,000/month per partner<br>• Initial kiosk concept build: ~₹2.5 lakh · Monthly target: ₹40,000 · Long-term scale goal: 50 kiosks</p>
      </div>
    `
  },
  navanagara: {
    category: "05 · SMART CIVIC INFRASTRUCTURE",
    title: "NavaNagara — Smart Public Infrastructure Ecosystem",
    html: `
      <p>A standalone public-infrastructure venture transforming everyday transit stops into clean, safe, comfortable public spaces funded via digital advertising and civic partnerships—starting with a single self-sustaining prototype pilot.</p>
      <div class="ql-box">
        <h4>Explore Deployment Variants</h4>
        <div class="ql-modes">
          <button type="button" class="ql-mode-btn active" onclick="selectNavaMode(this, 'Urban NavaNagara: High-footfall city transit hubs with live arrival boards, CCTV safety, cycle docks, ad-supported upkeep, and optional ReBot recycling bays.')">Urban</button>
          <button type="button" class="ql-mode-btn" onclick="selectNavaMode(this, 'Village NavaNagara: Durable weather-protected rural waiting shelters with solar lighting, route timetables, and clean public amenities.')">Village</button>
          <button type="button" class="ql-mode-btn" onclick="selectNavaMode(this, 'Highway NavaNagara: Safe intercity passenger rest and transit bays with clear route signage, lighting, and waste-collection integration.')">Highway</button>
          <button type="button" class="ql-mode-btn" onclick="selectNavaMode(this, 'Campus NavaNagara: University & institutional mobility hubs connecting campus shuttles, cycle stands, and student sustainability drives.')">Campus</button>
        </div>
        <p id="navaModeDesc" style="margin-bottom:0">Urban NavaNagara: High-footfall city transit hubs with live arrival boards, CCTV safety, cycle docks, ad-supported upkeep, and optional ReBot recycling bays.</p>
      </div>
    `
  },
  drowsiness: {
    category: "06 · COMPUTER VISION & SAFETY",
    title: "Drowsiness Detection System",
    html: `
      <p>Real-time webcam fatigue monitor built with Python, OpenCV Haar Cascade classifiers, Flask MJPEG streaming + status/reset APIs, and Pygame audio warnings after 10 seconds of eye absence.</p>
      <div class="ql-box">
        <h4>Engineering Roadmap</h4>
        <p style="margin-bottom:0">Working experimental prototype today; next iteration adds Eye Aspect Ratio (EAR) landmark tracking and head-pose estimation to separate closed eyes from head turns.</p>
      </div>
    `
  },
  notebook: {
    category: "07 · AI & PRODUCTIVITY",
    title: "Smart Notebook — Text-Based Second Brain",
    html: `
      <p>A distraction-free, text-only knowledge workspace designed so AI reinforces human recall instead of replacing thinking—combining concise summaries, automatic keywords, bidirectional links, an interactive knowledge graph, and Q&amp;A over your notes.</p>
    `
  },
  slides: {
    category: "08 · VISUAL COMMUNICATION",
    title: "AI-Powered Presentation Maker",
    html: `
      <p>Turns plain-text briefs into structured, Apple-clean presentations with concise copy, diagrams, charts, varied slide layouts, smooth browser playback, and editable PPTX export.</p>
    `
  },
  slikydue: {
    category: "09 · FULL-STACK WEB",
    title: "Sliky Due — Task & Deadline Tracker",
    html: `
      <p>Completed full-stack web application built with PHP, MySQL, HTML, CSS, and JavaScript for fast, uncluttered task creation, status tracking, and deadline clarity.</p>
    `
  }
};

window.selectNavaMode = function (btn, text) {
  document.querySelectorAll(".ql-mode-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const desc = document.getElementById("navaModeDesc");
  if (desc) desc.textContent = text;
};

function showToast(message) {
  const toast = document.getElementById("appleToast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function applyLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  document.documentElement.lang = lang === "kn" ? "kn" : "en";
  localStorage.setItem("sg-portfolio-lang", lang);
  positionSegmentedPill();
}

function setupLanguageSwitcher() {
  const buttons = document.querySelectorAll(".lang-btn");
  if (!buttons.length) return;
  const saved = localStorage.getItem("sg-portfolio-lang") || "en";
  applyLanguage(saved);
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });
}

function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const meta = document.getElementById("metaThemeColor");
  if (!btn) return;

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
    if (meta) meta.setAttribute("content", theme === "dark" ? "#000000" : "#ffffff");
    localStorage.setItem("sg-apple-theme", theme);
  }

  const saved = localStorage.getItem("sg-apple-theme");
  if (saved) {
    setTheme(saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    setTheme("dark");
  }

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    setTheme(current === "dark" ? "light" : "dark");
  });
}

function positionSegmentedPill() {
  const activeBtn = document.querySelector(".seg-btn.active");
  const pill = document.getElementById("segmentedPill");
  if (!activeBtn || !pill) return;
  pill.style.width = `${activeBtn.offsetWidth}px`;
  pill.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
}

function setupCategoryFilter() {
  const buttons = document.querySelectorAll(".seg-btn");
  const cards = document.querySelectorAll(".project[data-category]");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      positionSegmentedPill();

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("visible");
      });
    });
  });

  window.addEventListener("resize", positionSegmentedPill, { passive: true });
  requestAnimationFrame(positionSegmentedPill);
}

function setupQuickLook() {
  const backdrop = document.getElementById("quickLookBackdrop");
  const closeBtn = document.getElementById("qlClose");
  const catEl = document.getElementById("qlCategory");
  const titleEl = document.getElementById("qlTitle");
  const bodyEl = document.getElementById("qlBody");
  if (!backdrop) return;

  function openModal(key) {
    const data = quickLookData[key];
    if (!data) return;
    catEl.textContent = data.category;
    titleEl.textContent = data.title;
    bodyEl.innerHTML = data.html;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openModal));
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function setupSpotlightSearch() {
  const trigger = document.getElementById("cmdTrigger");
  const backdrop = document.getElementById("spotlightBackdrop");
  const input = document.getElementById("spotlightInput");
  const resultsEl = document.getElementById("spotlightResults");
  if (!backdrop || !input || !resultsEl) return;

  const items = [
    { label: "AERA — Independent Programming Language", sub: "01 · Compiler & Language Design", action: () => scrollToProject("aera") },
    { label: "ITS OS — Independent Operating System", sub: "02 · C & x86 Assembly Kernel", action: () => scrollToProject("itsos") },
    { label: "ORBIT-SI — Multi-Agent AI Initiative", sub: "03 · AI Architecture", action: () => scrollToProject("orbitsi") },
    { label: "ReBot by Maru Jeeva", sub: "04 · Smart Recycling Ecosystem", action: () => scrollToProject("rebot") },
    { label: "NavaNagara — Smart Public Infrastructure", sub: "05 · Civic Transit Ecosystem", action: () => scrollToProject("navanagara") },
    { label: "Drowsiness Detection System", sub: "06 · Python, OpenCV & Flask", action: () => scrollToProject("drowsiness") },
    { label: "Smart Notebook — Second Brain", sub: "07 · AI Knowledge Workspace", action: () => scrollToProject("notebook") },
    { label: "AI-Powered Presentation Maker", sub: "08 · Generative Web Platform", action: () => scrollToProject("slides") },
    { label: "Sliky Due — Task & Deadline Tracker", sub: "09 · PHP & MySQL Build", action: () => scrollToProject("slikydue") },
    { label: "Venture Vault — Live Countdown", sub: "03 · Sealed Flagship Venture", action: () => jumpTo("#vault") },
    { label: "Contact & Socials", sub: "04 · Email, LinkedIn, GitHub, Instagram", action: () => jumpTo("#contact") }
  ];

  function jumpTo(selector) {
    closeSpotlight();
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function scrollToProject(key) {
    closeSpotlight();
    const allBtn = document.querySelector('.seg-btn[data-filter="all"]');
    if (allBtn) allBtn.click();
    const card = document.querySelector(`.project[data-project="${key}"]`);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function render(query = "") {
    const q = query.trim().toLowerCase();
    const filtered = items.filter((i) => !q || i.label.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q));
    resultsEl.innerHTML = "";
    filtered.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "spotlight-item";
      btn.innerHTML = `<span>${item.label}</span><small>${item.sub}</small>`;
      btn.addEventListener("click", item.action);
      resultsEl.appendChild(btn);
    });
  }

  function openSpotlight() {
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    input.value = "";
    render("");
    setTimeout(() => input.focus(), 40);
  }

  function closeSpotlight() {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (trigger) trigger.addEventListener("click", openSpotlight);
  input.addEventListener("input", () => render(input.value));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeSpotlight();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (backdrop.classList.contains("open")) closeSpotlight();
      else openSpotlight();
    } else if (e.key === "Escape") {
      closeSpotlight();
    }
  });
}

function setupUtilityActions() {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "sankethgowda04@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch (_) {
        showToast(email);
      }
    });
  }

  const icsBtn = document.getElementById("downloadIcsBtn");
  if (icsBtn) {
    icsBtn.addEventListener("click", () => {
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Sanketh Gowda//Venture Vault//EN",
        "BEGIN:VEVENT",
        "UID:sg-venture-vault-reveal@sankethgowda04",
        "DTSTAMP:20261205T000000Z",
        "DTSTART:20311120T043000Z",
        "DTEND:20311120T053000Z",
        "SUMMARY:Sanketh Gowda — Flagship Venture Reveal",
        "DESCRIPTION:Official reveal window for Sanketh Gowda's sealed flagship venture.",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Sanketh-Gowda-Venture-Reveal.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Saved Venture Reveal Reminder (.ics)");
    });
  }
}

async function fetchGitHubPulse() {
  const pulseEl = document.getElementById("ghPulse");
  if (!pulseEl) return;
  try {
    const res = await fetch("https://api.github.com/users/SankethGowda04");
    if (!res.ok) return;
    const data = await res.json();
    if (typeof data.public_repos === "number") {
      pulseEl.textContent = `GitHub · ${data.public_repos} Public Repos`;
    }
  } catch (_) {
    // Graceful static fallback when offline
  }
}

function setupMobileNav() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupReveal() {
  const items = Array.from(document.querySelectorAll(".reveal"));
  if (!items.length) return;

  function revealItem(el) {
    if (el.classList.contains("visible")) return;
    const delay = Number(el.dataset.delay || 0);
    el.style.transitionDelay = `${delay}ms`;
    el.classList.add("visible");
  }

  function checkInView() {
    const triggerBottom = window.innerHeight * 0.94;
    items.forEach((el) => {
      if (el.classList.contains("is-hidden")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) revealItem(el);
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealItem(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  window.addEventListener("scroll", checkInView, { passive: true });
  window.addEventListener("resize", checkInView, { passive: true });
  requestAnimationFrame(() => setTimeout(checkInView, 80));
}

function setupInteractiveMotion() {
  document.querySelectorAll("[data-spotlight]").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  if (window.innerWidth >= 850) {
    document.querySelectorAll(".button").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate(${dx}px, ${dy - 2}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav a[href^='#']"));

  function updateActiveNav() {
    const scrollPos = window.scrollY + 180;
    let currentId = "";
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();
}

function setupProfileTilt() {
  const card = document.getElementById("profileCard");
  if (!card || window.innerWidth < 850) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 6;
    const rotateX = ((y / rect.height) - 0.5) * -6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  });
}

function setupVaultCountdown() {
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minutesEl = document.getElementById("cdMinutes");
  const secondsEl = document.getElementById("cdSeconds");
  const statusEl = document.getElementById("vaultStatus");
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const unlockTarget = new Date(2031, 10, 20, 0, 0, 0).getTime();

  function tick() {
    const now = Date.now();
    const diff = unlockTarget - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (statusEl) statusEl.innerHTML = "<span>OPEN</span> Reveal unlocked.";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = String(days);
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);
}

function setupAppleMotion() {
  const header = document.querySelector(".site-header");
  const progress = document.getElementById("scrollProgress");
  const profileWrapper = document.getElementById("profileWrapper");

  function onScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", scrollY > 18);
    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      progress.style.transform = `scaleX(${pct / 100})`;
    }
    if (profileWrapper && window.innerWidth >= 900 && scrollY < 700) {
      profileWrapper.style.transform = `translateY(${scrollY * 0.04}px)`;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    btn.classList.toggle("visible", y > 640);
  }
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
  setupThemeToggle();
  setupAppleMotion();
  setupLanguageSwitcher();
  setupCategoryFilter();
  setupQuickLook();
  setupSpotlightSearch();
  setupUtilityActions();
  setupMobileNav();
  setupReveal();
  setupInteractiveMotion();
  setupProfileTilt();
  setupVaultCountdown();
  fetchGitHubPulse();
  setupBackToTop();
  setYear();
});
