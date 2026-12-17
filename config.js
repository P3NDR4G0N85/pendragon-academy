// Pendragon.ltd — single configuration file.
// Fill these in when ready. Empty values show honest "coming soon" states.
// Never put passwords, card details, or personal email/phone here.
window.PENDRAGON_CONFIG = {
  // Venmo handle without "@", e.g. "UtherPendragon". Empty = coming soon.
  venmoHandle: "LWPendragon",
  // Venture payment link you create (Stripe Payment Link, PayPal.me, etc.)
  // to receive founding support. Pendragon.ltd is not yet a registered company.
  // Empty = coming soon. This site never collects card details itself.
  companyPaymentUrl: "",
  // Hosted Acceptance Wing URL, e.g. "https://pendragon.ltd/acceptance/"
  acceptanceWingUrl: "",
  // Public contact email for Pendragon.ltd (a public venture address,
  // not a personal one). Empty = contact form note only.
  publicContactEmail: "",
  // ---- Tiered supporter materials access ----
  // Donations are CUMULATIVE: gifts add up toward higher tiers, and
  // upgrading means donating the difference. Any donation unlocks ALL
  // children's materials; $20+ cumulative adds high school; $100+
  // cumulative adds college; $500+ cumulative adds master's level;
  // $1,000+ cumulative adds doctorate level; $2,500+ cumulative is
  // Round Table Patron. These are levels of materials/access within
  // Learn with Pendragon — NOT accredited degrees, diplomas, or
  // college credit; no degree is conferred at any tier.
  // Source code is NEVER included at any tier, and neither is private
  // Roundtable Hold data or anyone else's personal information. Charity
  // donations (Wikipedia/St. Jude/Khan Academy) do not count.
  // supporterAccessUrl: private materials-library link sent to a
  // supporter after donating. Empty = access arranged by email for now.
  // This is a manual entitlement, not secure account-based access.
  supporterAccessUrl: "",
  // supporterContactEmail: public address supporters write to for
  // access help / Venmo tier verification (payment date, method, and
  // cumulative total; never card details). Empty = publicContactEmail.
  supporterContactEmail: "",
  // Family plan: ONE supporter code covers up to this many
  // individuals (the donor + up to 4 family/household members they
  // choose), each with the tier access the code carries and their
  // own progress/profile where the app supports it. Phase 1 shared
  // codes: 5-person limit is honor-system. Phase 2 worker tracks
  // seats (max 5 activations per unique code, owner reset) storing
  // seat activations as hashes for counting only — no IP tracking,
  // no identification, no sale of personal information.
  // Classrooms/groups larger than a family: contact for a group plan.
  // No public posting or resale of codes; abuse may revoke access.
  familySeats: 5,
  // Tier definitions — the single source of truth for names, levels,
  // cumulative thresholds (USD), and Phase-1 shared codes. Set each
  // tier's real `code` ONLY in the deployed copy at launch; ship empty.
  // Phase 1 automatic delivery: create one Stripe Payment Link per
  // paid tier (or one link with preset amounts) redirecting after
  // payment to https://pendragon.ltd/support/thanks/?tier=<tier id>
  // (e.g. ?tier=high-school) or ?amount=<dollars>; the thanks page
  // reveals that tier's code automatically. Rotate a tier's code by
  // changing it here and re-uploading config.js.
  // Phase 2: serverless/ worker issues unique tier-coded codes from
  // the verified paid amount instead.
  tiers: [
    { id: "preview", name: "Free Preview", level: "Preview", threshold: 0,
      code: "",
      blurb: "Sample lessons and stories at every level, the campaign, and all public pages — free for everyone.",
      includes: ["Sample children's, high-school, and college lessons/stories", "Public pages and campaign updates"] },
    { id: "children", name: "Young Squire", level: "Children's", threshold: 1,
      code: "",
      blurb: "K–8 guidance is always free; any donation supports the mission and adds Young Squire family guidance extras.",
      includes: ["All children's stories, lessons, and quizzes", "Children's worksheets/downloads when available", "Early access to new children's materials"] },
    { id: "high-school", name: "Page", level: "High School", threshold: 20,
      code: "",
      blurb: "$20+ cumulative: everything in Children's, plus all high-school materials.",
      includes: ["Everything in Young Squire (Children's)", "All high-school courses and guided readings", "Essays/projects, study guides, and quizzes"] },
    { id: "college", name: "Knight-Scholar", level: "College", threshold: 100,
      code: "",
      blurb: "$100+ cumulative: everything below, plus all college-level materials. Enrichment study — not accredited college credit.",
      includes: ["Everything in Page (High School + Children's)", "College-level seminars and primary-source readings", "Research projects and advanced quizzes"] },
    { id: "masters", name: "Master of the Hold", level: "Master's", threshold: 500,
      code: "",
      blurb: "$500+ cumulative: everything below, plus master's-level materials AND access to Merlin, shared academy mentor. Master's-level study — not an accredited degree; no degree conferred.",
      includes: ["Everything in Knight-Scholar (College and below)", "Advanced seminars and critical editions/manuscript studies", "Research methods and capstone/thesis-style projects", "Annotated bibliographies", "🧙 Access to Merlin, shared academy mentor (Knowledge Vault teachings only — never Uther's personal information or private conversations)"] },
    { id: "doctorate", name: "Doctor of Avalon", level: "Doctorate", threshold: 1000,
      code: "",
      blurb: "$1,000+ cumulative: everything below, plus doctorate-level materials. Doctorate-level study within Learn with Pendragon — not an accredited doctorate; no degree is conferred.",
      includes: ["Everything in Master of the Hold (Master's and below)", "Original-research colloquia and scholarly debates", "Dissertation-style long projects", "Primary-source archives", "Mentorship/office-hours when offered", "🧙 Access to Merlin, shared academy mentor (Knowledge Vault teachings only — never personal/private information)"] },
    { id: "patron", name: "Round Table Patron", level: "Patron", threshold: 2500,
      code: "",
      blurb: "$2,500+ cumulative: every level (Children's through Doctorate), all future materials as released, earliest access.",
      includes: ["All levels: Children's, High School, College, Master's, and Doctorate", "All future materials as released, earliest access", "Supporters-wall prominence (with permission)", "Campaign insider updates", "🧙 Access to Merlin, shared academy mentor (Knowledge Vault teachings only — never personal/private information)"] }
  ],
  // Materials catalog shown on /materials/ with level filters and tier
  // badges. `level` is one of preview/children/high-school/college/
  // masters/doctorate/patron; `access` is "preview" (free sample) or "locked" (tier).
  materials: [
    { title: "Foundations sampler", level: "preview", access: "preview", detail: "Opening lessons: what myth is and how stories travel." },
    { title: "Arthur story sampler", level: "preview", access: "preview", detail: "Sample Uther Pendragon stories and entries." },
    { title: "Children's stories & lessons", level: "children", access: "locked", detail: "All children's stories, lessons, and quizzes." },
    { title: "Children's worksheets", level: "children", access: "locked", detail: "Downloadable children's worksheets and activities when available." },
    { title: "High-school courses", level: "high-school", access: "locked", detail: "All high-school courses with guided readings and quizzes." },
    { title: "Essays, projects & study guides", level: "high-school", access: "locked", detail: "High-school essay prompts, projects, and study guides." },
    { title: "College seminars", level: "college", access: "locked", detail: "College-level seminars and primary-source readings (enrichment, not accredited credit)." },
    { title: "Research projects & advanced quizzes", level: "college", access: "locked", detail: "College-level research projects and advanced quizzes." },
    { title: "Master's-level seminars & critical editions", level: "masters", access: "locked", detail: "Advanced seminars, critical editions, and manuscript studies (master's-level study, not an accredited degree)." },
    { title: "Research methods & capstone projects", level: "masters", access: "locked", detail: "Research methods, capstone/thesis-style projects, and annotated bibliographies." },
    { title: "Doctorate-level colloquia & archives", level: "doctorate", access: "locked", detail: "Original-research colloquia, scholarly debates, and primary-source archives (doctorate-level study, not an accredited doctorate)." },
    { title: "Dissertation-style projects & mentorship", level: "doctorate", access: "locked", detail: "Dissertation-style long projects; mentorship/office-hours when offered." },
    { title: "Future materials, earliest access", level: "patron", access: "locked", detail: "Every future release at every level, earliest access for Patrons." },
    { title: "Campaign insider updates", level: "patron", access: "locked", detail: "Round Table Patron insider updates from the founding." }
  ],
  // ---- Subscription model: accumulate & unlock over time ----
  // Two ways to climb, one cumulative total: one-time donations OR a
  // monthly subscription. EVERY payment adds to the supporter's
  // lifetime cumulative total toward the same tier thresholds
  // (Children's any donation, High School $20, College $100,
  // Master's $500, Doctorate $1,000, Patron $2,500). One-time and
  // subscription payments combine under the same email/account.
  // Earned access is KEPT even if a subscription is later cancelled
  // or paused; active subscribers also receive new materials at
  // their tier as released, plus updates. Cancel anytime via the
  // provider's customer portal — no lock-in. Failed payments do not
  // count; refunds reduce the cumulative total and may drop access
  // to the tier the remaining total reaches.
  // Each plan: create a Stripe Payment Link in subscription mode
  // (monthly recurring, customer chooses/custom amount where shown),
  // set its after-payment redirect to
  // https://pendragon.ltd/support/thanks/?plan=<plan id>, and paste
  // the link into paymentUrl. Empty = honest "coming soon".
  // Phase 2 worker (serverless/) tracks cumulative totals per
  // customer in KV from invoice.paid / checkout webhooks and emails
  // a new tier code automatically whenever a threshold is crossed.
  subscriptionPlans: [
    { id: "sub-5",  monthly: 5,  paymentUrl: "", label: "$5/month" },
    { id: "sub-10", monthly: 10, paymentUrl: "", label: "$10/month" },
    { id: "sub-20", monthly: 20, paymentUrl: "", label: "$20/month" },
    { id: "sub-50", monthly: 50, paymentUrl: "", label: "$50/month" },
    { id: "sub-custom", monthly: 0, paymentUrl: "", label: "Custom monthly amount" }
  ],
  // Annual option: set annualNote only if/when actually offered
  // (e.g. "Annual plans: pay for 10 months, get 12 — two months
  // free"). Empty = not promised/shown.
  annualNote: "",
  // Venmo recurring payments are manual (no automatic tier tracking):
  // supporters note their email; cumulative totals verified by hand.
  // Public social links, e.g. { label: "YouTube", url: "https://..." }
  socialLinks: [],
  // ---- Client side + shared academy (app v2.4) ----
  // ONE app, role chosen at onboarding. Founder side = the
  // Roundtable Hold, guide = Merlin (Uther's own guide; $500+ clients
  // also access Merlin as shared mentor — see merlinAccessThreshold;
  // founder of the Roundtable Hold). Client side = the client's OWN
  // hold with THE SAME gamified stat sheet, four halls (medical /
  // financial / social / familial), living growing castle, personal
  // guide bot (own chosen name/moniker), and personalized goals.
  // BOTH sides link to THE ACADEMY: Learn with Pendragon at
  // Avalon Academy, where founder and clients attend/learn side by
  // side — courses by level, cohorts, study circles, shared class
  // quests, discussion, events, announcements, opt-in leaderboards
  // (public name only), Acceptance Wing admissions. Honest timing:
  // courses work in the app now; community sync opens when the
  // academy launches online. NOT accredited; no degrees/credit.
  // Private hall data is never shared or sold. See /code-of-conduct/.
  app: {
    version: "2.4",
    roles: ["founder", "client"],
    founderHold: "the Roundtable Hold",
    founderGuide: "Merlin", // Uther's own guide; clients name their own
    // Merlin access: $500+ cumulative (Master of the Hold+) ALSO
    // unlocks Merlin as shared academy mentor. He retains
    // teachings in a Knowledge Vault (curated vision/curriculum/
    // decisions/public writings; Uther controls entries, public-
    // teaching vs private-never-share) and answers ONLY from that
    // vault + academy materials + the client's own data.
    // HARD RULE: Merlin NEVER hands out personal information about
    // Uther Pendragon or private conversations (real name, contact,
    // Hold data, private chats, codes, accounts); never shares one
    // client's data with another. Refusal: "That is Uther's private
    // matter, and not mine to share..." In-app vault Q&A now; full
    // AI Merlin at backend launch.
    merlinAccessThreshold: 500,
    clientHold: "your own hold",
    halls: ["medical", "financial", "social", "familial"],
    university: {
      name: "Learn with Pendragon at Avalon Academy",
      communitySyncLive: false, // true only at online academy launch
      leaderboardsOptInOnly: true,
      codeOfConductUrl: "https://pendragon.ltd/code-of-conduct/"
    }
  },
  // ---- Privacy & consent (see /privacy/) ----
  // Policy: no tracking outside our site without permission; no
  // cross-site/ad tracking; personal information is NEVER sold and
  // is used only for specified purposes with user permission.
  // Non-personal aggregate information on our site (campaign totals,
  // supporter/tier counts, materials popularity) belongs to
  // Pendragon.ltd to use for materials, roadmap, and operations.
  // Analytics are OFF and none are loaded. If privacy-respecting
  // analytics are ever added: set analyticsEnabled true, name the
  // provider, and the opt-in consent banner appears (default OFF;
  // nothing loads until the visitor agrees). Update /privacy/ first.
  privacy: {
    analyticsEnabled: false,
    analyticsProvider: "",
    // Privacy-request contact; empty = publicContactEmail is used.
    privacyContactEmail: "",
    // Processors named on the privacy page (keep accurate at launch):
    processors: ["Stripe", "Venmo", "website hosting", "Google Forms/Sheets/Gmail", "email delivery"]
  },

  // ---- Support campaign (crowdfunding-style, updated by hand) ----
  // There is no live payment feed: as support arrives via Venmo / the
  // payment link, update amountRaised + supporterCount here and re-upload
  // this file. Only ever enter real numbers.
  campaign: {
    // Overall campaign goal in USD: $10,000 across all five phases
    // (sensible starting estimates — adjust anytime). 0 would show a
    // "goal being set" state instead. See README for cost rationale.
    campaignGoal: 10000,
    // Real amount raised so far, in USD. Update by hand.
    amountRaised: 0,
    // Real number of supporters so far. Update by hand.
    supporterCount: 0,
    // Date you last updated the two numbers above, e.g. "2026-12-15".
    // Empty = not shown.
    lastUpdated: "",
    // Which roadmap phase is current (1-5). Earlier phases show as
    // completed, later phases as upcoming.
    currentPhase: 1,
    // Suggested support amounts (USD), aligned to tiers: $5/$10
    // Children's (Young Squire), $20 High School (Page), $50 toward
    // College, $100 College (Knight-Scholar), $250 toward Master's,
    // $500 Master's (Master of the Hold), $1,000 Doctorate (Doctor
    // of Avalon). Patron is $2,500 cumulative (custom amount).
    suggestedAmounts: [5, 10, 20, 50, 100, 250, 500, 1000],
    // Note prefilled on Venmo payments, if the provider allows it.
    venmoNote: "Founding support for Pendragon.ltd",
    // Milestone ladder: cumulative USD goals (estimates, editable).
    // Phase 1 $7,500 domain/hosting/email/tools; Phase 2 $22,500 app +
    // Google Play ($25) + Apple Developer ($99/yr) + design/content;
    // Phase 3 $45,000 school launch; Phase 4 $75,000 formal formation
    // (filing fees vary by state); Phase 5 $150,000 first school season.
    milestones: [
      { phase: 1, amount: 7500, title: "Lay the foundation stone",
        detail: "Secure the pendragon.ltd domain, hosting, public email and tools. Ideas at this stage: live website, free unguided Academy library, Cory spotlight ad as our house ad, Donate to Pendragon button, Round Table partner invitations. Investor view: a live public face, a free library building audience at zero acquisition cost, and house advertising inventory already in place." },
      { phase: 2, amount: 22500, title: "Raise the Roundtable Hold",
        detail: "Four apps robust and released — Avalon throne, Roundtable Hold, Learn With Pendragon, Pendragon Academy. Ideas: guided tour with Merlin narration, Personal Safety Center, needs & goals quests, living castle widgets, Google Play release. Investor view: four linked products with retention mechanics — quests, living castle, guided tours — and a founder operations layer no competitor pairs with a school." },
      { phase: 3, amount: 45000, title: "Open the Acceptance Wing",
        detail: "School launches with first cohort. Ideas: Acceptance Wing applications, guided learning (K–8 always free), Academy forum with volunteer moderators, Discord-oriented chat, accredited-school pathways, selling one unobtrusive launch ad in the Library — a short, pretty pop-up in the advertiser's own style, immediate close, no countdown, opt-out honored, family-friendly advertisers only — with free ads for all verified charities we host. Investor view: guided-learning revenue begins, K–8 free as the trust engine, community forum lowering support costs, and a single scarce ad spot opening a second revenue line without spoiling the library." },
      { phase: 4, amount: 75000, title: "Bring Pendragon.ltd into being",
        detail: "Formal company formation — registration, banking, legal, trademark. Ideas: payment/subscription links, supporter tiers live, our own Google Ads campaign, partner outreach to accredited schools, ad-space sales program. Investor view: a formed company with payment rails, supporter tiers, a Google Ads growth channel, and accredited partners lending credibility and pathways." },
      { phase: 5, amount: 150000, title: "First season of the school",
        detail: "First full season of the school. Ideas: expanded courses and library, Merlin shared mentor for top supporters, community events, sold launch-ad rotation with our house ads and free verified-charity spots — every advertiser family-friendly and vetted, every pop-up short with immediate close and opt-out. Investor view: a full season of students, recurring guidance revenue, a trusted family-friendly advertising rotation, and a brand ready to scale beyond one founder." }
    ],
    // Campaign updates, newest first. Add an entry when something happens.
    updates: [
      { date: "", title: "The founding begins",
        body: "Pendragon.ltd is not yet a registered company — this campaign is how it comes into being. The Camelot & Avalon app and the Learn with Pendragon school are built and growing; support here secures the domain, launches the school, and formally founds the company, phase by phase. Thank you for helping lay the first stones. — Uther Pendragon" }
    ],
    // Supporters wall: ONLY add a name with that supporter's explicit
    // permission to be listed publicly (record when/how permission was
    // given; remove immediately on request). Never list students/minors.
    // e.g. { name: "A. Knight", note: "For Camelot!" }
    supporters: []
  }
};
