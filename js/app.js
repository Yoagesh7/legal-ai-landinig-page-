/**
 * ClausesIQ / LegalOS - Interactive Platform Logic & Motion Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initWorkflowStepper();
    initReportViewer();
    initDiffSlider();
    initPricingToggle();
    initNavbarScroll();
});

/* -------------------------------------------------------------------------- */
/* Scroll Reveal Animation Engine                                             */
/* -------------------------------------------------------------------------- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/* 7-Step Workflow Pipeline Interactive Engine                                */
/* -------------------------------------------------------------------------- */
const workflowData = [
    {
        step: 1,
        title: "1. Upload Contract",
        subtitle: "Direct Drag & Drop or API Dispatch",
        tag: "Ingestion Engine",
        icon: "upload_file",
        color: "text-blue-400",
        bgBadge: "bg-blue-500/10 border-blue-500/30 text-blue-300",
        headline: "Instant Secure Document Ingestion",
        description: "Upload any MSA, NDA, SaaS SLA, or Vendor Agreement in PDF or DOCX format. Documents are encrypted client-side with AES-256 before ingestion with zero LLM model retention.",
        codeSnippet: `// Client-Side Ingestion Telemetry
const doc = await LegalOS.ingest({
  file: "Master_Services_Agreement_2026.pdf",
  securityTier: "HIPAA_SOC2_STRICT",
  encryption: "AES_256_GCM",
  extractEntities: true
}); // Status: 200 OK (Processed in 1.4s)`
    },
    {
        step: 2,
        title: "2. AI Extracts Clauses",
        subtitle: "Neural Clause Segmentation",
        tag: "NER & Token Parser",
        icon: "segment",
        color: "text-indigo-400",
        bgBadge: "bg-indigo-500/10 border-indigo-500/30 text-indigo-300",
        headline: "Deep Named Entity Recognition & Clause Isolation",
        description: "LegalOS tokenizes and categorizes standard and non-standard provisions: Indemnification, Limitation of Liability, IP Assignment, Termination for Convenience, and Governing Law.",
        codeSnippet: `// Extracted Clause Schema
{
  "clause_type": "LIMITATION_OF_LIABILITY",
  "section": "Section 14.2",
  "parties_bound": ["Vendor Corp", "Acme Inc"],
  "effective_date": "2026-09-01",
  "cap_multiplier": "12x_ANNUAL_FEES" // Flag: Uncapped Consequential Damages
}`
    },
    {
        step: 3,
        title: "3. Checks Against Legal Rules",
        subtitle: "Enterprise Playbook Matching",
        tag: "Rule Compliance",
        icon: "rule",
        color: "text-amber-400",
        bgBadge: "bg-amber-500/10 border-amber-500/30 text-amber-300",
        headline: "Automated Playbook & Regulatory Benchmark",
        description: "Every extracted clause is evaluated against your organization's legal standards, statutory requirements (GDPR, CCPA, UCC), and standard industry benchmarks.",
        codeSnippet: `// Playbook Policy Check Result
Rule: "Max liability cap cannot exceed 2x aggregate fees paid."
Result: FAILED
Severity: HIGH
Violation: Section 14.2 allows 12x aggregate fees and uncapped indemnity.`
    },
    {
        step: 4,
        title: "4. Assigns Risk Score",
        subtitle: "0-100 Mathematical Severity Index",
        tag: "Risk Scoring",
        icon: "speed",
        color: "text-rose-400",
        bgBadge: "bg-rose-500/10 border-rose-500/30 text-rose-300",
        headline: "Objective 0-100 Risk Quantification",
        description: "Synthesizes liability exposure, missing protections, unilateral obligations, and jurisdictional hazards into an instant, actionable portfolio risk score.",
        codeSnippet: `// Risk Distribution Metric
Overall Portfolio Risk: 78/100 (HIGH EXPOSURE)
- Critical Liabilities: 3
- Missing Mandatory Clauses: 2
- Ambiguous Obligations: 5
- Estimated Risk Mitigation Value: $450,000`
    },
    {
        step: 5,
        title: "5. Highlights Risky Sections",
        subtitle: "Visual Redline & Clause Callouts",
        tag: "Liability Highlighter",
        icon: "highlight",
        color: "text-orange-400",
        bgBadge: "bg-orange-500/10 border-orange-500/30 text-orange-300",
        headline: "Visual Redlining and Hidden Trap Detection",
        description: "Interactive visual overlays pinpoint vague unilateral language, perpetual auto-renewals, non-competes, and broad uncapped warranties right on the original document view.",
        codeSnippet: `// Highlighted Exposure Warning
[!] CLAUSE 8.4: "Customer indemnifies Provider against ANY third-party claim..."
WARNING: Missing reciprocal indemnification and carve-out for gross negligence.`
    },
    {
        step: 6,
        title: "6. Suggests Safer Wording",
        subtitle: "AI-Powered Balanced Redlines",
        tag: "Smart Redline Engine",
        icon: "auto_fix_high",
        color: "text-emerald-400",
        bgBadge: "bg-emerald-500/10 border-emerald-500/30 text-emerald-300",
        headline: "Defensible, Attorney-Grade Counter-Proposals",
        description: "One-click generation of balanced, standard compromise language designed to protect your interests while keeping negotiation cycles fast and frictionless.",
        codeSnippet: `// Suggested Replacement Clause
- "Provider shall have no liability for data loss under any circumstances."
+ "Provider's aggregate liability for data breaches shall be capped at 2x annual fees, excluding breaches caused by Provider's gross negligence or willful misconduct."`
    },
    {
        step: 7,
        title: "7. Generates Professional Report",
        subtitle: "Executive AI PDF Document",
        tag: "PDF Export Engine",
        icon: "picture_as_pdf",
        color: "text-cyan-400",
        bgBadge: "bg-cyan-500/10 border-cyan-500/30 text-cyan-300",
        headline: "C-Suite Ready AI Audit & Compliance PDF",
        description: "Compiles Executive Summary, Risk Matrix, Missing Clauses list, and Actionable Recommendations into a beautifully formatted PDF ready for leadership review and signing authorization.",
        codeSnippet: `// Generated Artifact: ClausesIQ_Audit_Report.pdf
[✓] Executive Summary: Completed
[✓] Key Clause Severity Matrix: Rendered
[✓] Compliance Verification: Passed (GDPR/SOC2)
[✓] Ready for Internal Stakeholder Dispatch & Signing`
    }
];

let currentStep = 1;
let autoCycleTimer = null;

function initWorkflowStepper() {
    const stepButtons = document.querySelectorAll('.workflow-step-btn');
    if (!stepButtons.length) return;

    function renderStep(stepIndex) {
        currentStep = stepIndex;
        const data = workflowData[stepIndex - 1];

        // Update Buttons active state
        stepButtons.forEach((btn, idx) => {
            const num = idx + 1;
            if (num === stepIndex) {
                btn.classList.add('border-primary', 'bg-surface-container-high', 'shadow-[0_0_15px_rgba(255,255,255,0.1)]');
                btn.classList.remove('border-outline-variant', 'bg-surface-container-low');
                const badge = btn.querySelector('.step-num-badge');
                if (badge) {
                    badge.classList.add('bg-primary', 'text-background');
                    badge.classList.remove('bg-surface-container-highest', 'text-on-surface-variant');
                }
            } else {
                btn.classList.remove('border-primary', 'bg-surface-container-high', 'shadow-[0_0_15px_rgba(255,255,255,0.1)]');
                btn.classList.add('border-outline-variant', 'bg-surface-container-low');
                const badge = btn.querySelector('.step-num-badge');
                if (badge) {
                    badge.classList.remove('bg-primary', 'text-background');
                    badge.classList.add('bg-surface-container-highest', 'text-on-surface-variant');
                }
            }
        });

        // Update Dynamic Preview Content
        const previewHeadline = document.getElementById('workflow-headline');
        const previewDesc = document.getElementById('workflow-desc');
        const previewTag = document.getElementById('workflow-tag');
        const previewCode = document.getElementById('workflow-code');
        const previewIcon = document.getElementById('workflow-icon');

        if (previewHeadline) previewHeadline.textContent = data.headline;
        if (previewDesc) previewDesc.textContent = data.description;
        if (previewTag) {
            previewTag.textContent = data.tag;
            previewTag.className = `font-label-xs text-label-xs uppercase px-2.5 py-1 rounded-sm border ${data.bgBadge}`;
        }
        if (previewCode) previewCode.textContent = data.codeSnippet;
        if (previewIcon) {
            previewIcon.textContent = data.icon;
            previewIcon.className = `material-symbols-outlined text-[28px] ${data.color}`;
        }
    }

    stepButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            if (autoCycleTimer) clearInterval(autoCycleTimer);
            renderStep(idx + 1);
        });
    });

    // Auto rotate every 6 seconds if user hasn't interacted
    autoCycleTimer = setInterval(() => {
        let next = currentStep + 1;
        if (next > workflowData.length) next = 1;
        renderStep(next);
    }, 6000);
}

/* -------------------------------------------------------------------------- */
/* Interactive AI PDF Report Tabs Preview Engine                              */
/* -------------------------------------------------------------------------- */
const reportTabsContent = {
    summary: {
        title: "Executive Summary",
        badge: "AI Synthesized • 100% Verified",
        badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        html: `
            <div class="space-y-4 text-sm leading-relaxed text-on-surface">
                <p class="text-on-surface/90">
                    This <strong class="text-primary">Master Services Agreement (MSA)</strong> is entered into between <em>Enterprise Global Inc.</em> ("Customer") and <em>CloudScale Solutions LLC</em> ("Provider"), valued at <span class="text-primary font-mono font-semibold">$340,000/year</span>.
                </p>
                <div class="p-3.5 bg-surface-container rounded border border-outline-variant/60">
                    <div class="text-xs font-semibold text-primary uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full bg-amber-400"></span> Primary Finding
                    </div>
                    <p class="text-xs text-on-surface-variant">The contract exhibits asymmetric indemnification obligations and an aggressive automatic 24-month renewal lock-in without customary price caps.</p>
                </div>
                <div class="grid grid-cols-2 gap-3 pt-2">
                    <div class="p-3 bg-surface-container-low rounded border border-outline-variant/40">
                        <div class="text-[11px] text-on-surface-variant uppercase font-mono">Governing Law</div>
                        <div class="text-xs font-semibold text-primary mt-0.5">Delaware, USA</div>
                    </div>
                    <div class="p-3 bg-surface-container-low rounded border border-outline-variant/40">
                        <div class="text-[11px] text-on-surface-variant uppercase font-mono">Payment Terms</div>
                        <div class="text-xs font-semibold text-primary mt-0.5">Net 30 Days (2% Late Fee)</div>
                    </div>
                </div>
            </div>
        `
    },
    risk: {
        title: "Risk Analysis & Severity Index",
        badge: "3 Critical • 2 Moderate Exposure",
        badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        html: `
            <div class="space-y-3 text-xs">
                <div class="p-3 bg-rose-500/5 rounded border border-rose-500/20">
                    <div class="flex items-center justify-between font-semibold text-rose-400 mb-1">
                        <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[16px]">dangerous</span> Section 14.2 - Uncapped Liability</span>
                        <span class="px-2 py-0.5 rounded text-[10px] bg-rose-500/20 text-rose-300 font-mono">HIGH RISK</span>
                    </div>
                    <p class="text-on-surface-variant">Customer liability for non-disclosure breaches is uncapped, while Provider's liability is capped at a strict 1x monthly fee ($28,333).</p>
                </div>
                <div class="p-3 bg-amber-500/5 rounded border border-amber-500/20">
                    <div class="flex items-center justify-between font-semibold text-amber-400 mb-1">
                        <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[16px]">warning</span> Section 9.1 - Unilateral IP Assignment</span>
                        <span class="px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 font-mono">MEDIUM</span>
                    </div>
                    <p class="text-on-surface-variant">Work product generated under customized integrations grants full copyright to Provider rather than joint ownership.</p>
                </div>
            </div>
        `
    },
    missing: {
        title: "Missing Essential Clauses",
        badge: "2 Gaps Detected Against Playbook",
        badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
        html: `
            <div class="space-y-3 text-xs">
                <div class="p-3 bg-surface-container rounded border border-outline-variant/60">
                    <div class="flex items-center justify-between text-primary font-semibold mb-1">
                        <span>1. Data Breach Notification Window</span>
                        <span class="text-rose-400 font-mono text-[11px]">MISSING (GDPR Hazard)</span>
                    </div>
                    <p class="text-on-surface-variant">No standard 72-hour regulatory incident disclosure clause present in data processing schedule.</p>
                </div>
                <div class="p-3 bg-surface-container rounded border border-outline-variant/60">
                    <div class="flex items-center justify-between text-primary font-semibold mb-1">
                        <span>2. Termination for Convenience</span>
                        <span class="text-amber-400 font-mono text-[11px]">MISSING</span>
                    </div>
                    <p class="text-on-surface-variant">Contract only allows termination for material uncured breach with 60 days cure period.</p>
                </div>
            </div>
        `
    },
    recommendations: {
        title: "AI Safer Wording Recommendations",
        badge: "Ready-to-Paste Redlines",
        badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
        html: `
            <div class="space-y-3 text-xs">
                <div class="p-3 bg-surface-container-low rounded border border-outline-variant/60 font-mono">
                    <div class="text-[11px] text-on-surface-variant mb-1 font-sans font-semibold">Recommended Redline for §14.2:</div>
                    <div class="p-2 bg-rose-950/40 rounded border border-rose-800/40 text-rose-300 line-through mb-1.5">
                        "In no event shall Provider's total aggregate liability exceed amounts paid in the preceding 1 month."
                    </div>
                    <div class="p-2 bg-emerald-950/40 rounded border border-emerald-800/40 text-emerald-300">
                        "Each party's aggregate liability under this Agreement shall be mutually capped at twelve (12) months of aggregate fees paid."
                    </div>
                </div>
            </div>
        `
    }
};

function initReportViewer() {
    const tabs = document.querySelectorAll('.report-tab-trigger');
    const container = document.getElementById('report-tab-body');
    const badgeEl = document.getElementById('report-tab-badge');
    const titleEl = document.getElementById('report-tab-title');

    if (!tabs.length || !container) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => {
                t.classList.remove('bg-surface-container-high', 'text-primary', 'border-primary/40');
                t.classList.add('bg-surface-container-low', 'text-on-surface-variant', 'border-outline-variant');
            });

            tab.classList.add('bg-surface-container-high', 'text-primary', 'border-primary/40');
            tab.classList.remove('bg-surface-container-low', 'text-on-surface-variant', 'border-outline-variant');

            const key = tab.getAttribute('data-tab');
            const data = reportTabsContent[key];
            if (data) {
                if (titleEl) titleEl.textContent = data.title;
                if (badgeEl) {
                    badgeEl.textContent = data.badge;
                    badgeEl.className = `font-label-xs text-label-xs px-2.5 py-1 rounded-sm border ${data.badgeColor}`;
                }
                container.innerHTML = data.html;
            }
        });
    });
}

/* -------------------------------------------------------------------------- */
/* Diff Slider / Switcher                                                     */
/* -------------------------------------------------------------------------- */
function initDiffSlider() {
    const btnOriginal = document.getElementById('diff-btn-original');
    const btnProposed = document.getElementById('diff-btn-proposed');
    const boxOriginal = document.getElementById('diff-box-original');
    const boxProposed = document.getElementById('diff-box-proposed');

    if (!btnOriginal || !btnProposed || !boxOriginal || !boxProposed) return;

    btnOriginal.addEventListener('click', () => {
        btnOriginal.classList.add('bg-surface-container-high', 'text-primary');
        btnOriginal.classList.remove('text-on-surface-variant');
        btnProposed.classList.remove('bg-surface-container-high', 'text-primary');
        btnProposed.classList.add('text-on-surface-variant');

        boxOriginal.classList.remove('hidden');
        boxProposed.classList.add('hidden');
    });

    btnProposed.addEventListener('click', () => {
        btnProposed.classList.add('bg-surface-container-high', 'text-primary');
        btnProposed.classList.remove('text-on-surface-variant');
        btnOriginal.classList.remove('bg-surface-container-high', 'text-primary');
        btnOriginal.classList.add('text-on-surface-variant');

        boxProposed.classList.remove('hidden');
        boxOriginal.classList.add('hidden');
    });
}

/* -------------------------------------------------------------------------- */
/* Pricing Billing Toggle (Monthly / Annual in INR ₹)                         */
/* -------------------------------------------------------------------------- */
function initPricingToggle() {
    const toggleBtn = document.getElementById('pricing-toggle');
    const starterPrice = document.getElementById('price-starter');
    const proPrice = document.getElementById('price-pro');
    const enterprisePrice = document.getElementById('price-enterprise');

    if (!toggleBtn) return;

    let isAnnual = false;

    toggleBtn.addEventListener('click', () => {
        isAnnual = !isAnnual;
        toggleBtn.setAttribute('aria-checked', isAnnual);
        const switchHandle = toggleBtn.querySelector('.pricing-handle');
        if (switchHandle) {
            if (isAnnual) {
                switchHandle.classList.add('translate-x-6', 'bg-emerald-400');
                switchHandle.classList.remove('translate-x-1', 'bg-white');
            } else {
                switchHandle.classList.remove('translate-x-6', 'bg-emerald-400');
                switchHandle.classList.add('translate-x-1', 'bg-white');
            }
        }

        if (starterPrice) starterPrice.textContent = "₹0";
        if (proPrice) proPrice.textContent = isAnnual ? "₹1,199" : "₹1,499";
        if (enterprisePrice) enterprisePrice.textContent = isAnnual ? "₹5,599" : "₹6,999";
    });
}

/* -------------------------------------------------------------------------- */
/* Sticky Navbar Blur & Shadow on Scroll                                      */
/* -------------------------------------------------------------------------- */
function initNavbarScroll() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            nav.classList.add('bg-background/90', 'backdrop-blur-md', 'border-b', 'border-white/10', 'shadow-2xl');
        } else {
            nav.classList.remove('bg-background/90', 'backdrop-blur-md', 'border-b', 'border-white/10', 'shadow-2xl');
        }
    });
}
