# Pendragon.ltd Website

## Three apps + Free Library by subject × grade (v2.4)

**Three separate apps, not one:** **Roundtable Hold** (founder: stat sheet,
halls, castle, Merlin reserved, goals, connections/import, vault control),
**Learn With Pendragon** (client version of the Hold — same stat sheet/
halls/castle/own guide/goals/connections — plus free library + public Uther
face/campaign/donations), **Pendragon Academy** (shared school both link
to: Acceptance, cohorts/classes/circles, tiered materials, subscription/
family, $500+ Merlin confidentiality, side by side, no accreditation).
Site copy updated throughout (home, learn, support, about, terms) plus a
new **`/apps/` get-the-app page** (install fallback for cross-app deep
links; store links placeholder at launch). Apps link seamlessly: shared
Pendragon Suite bar, contextual deep links (goal→course, library→quest,
tier/code unlock, Merlin→Hold), custom schemes + https app-link
placeholders, same preferred email/tier across apps, no private Hold data
passed except user-initiated explicit quest/course fields.

**`/library/`** is now organized **by subject (13) × grade level (8)**:
browse matrix (tap a cell), subject/grade filters, search, saved favorites;
74 resources / 63 providers, each tagged subject(s)+grade(s)+format+
provider+license+official link; **86/104 shelves filled**, gaps named
honestly as the curation roadmap on the page. **Credits & attribution at
the bottom** (`#credits`): every provider with license notes (CC BY,
public domain, U.S. government work, free-to-access), "all resources
belong to their creators; Pendragon.ltd aggregates links and does not
claim ownership; no affiliation/endorsement implied", corrections/takedown
placeholder (set public contact before launch), separate no-accreditation
disclaimer. Mission verbatim on home/learn/library/copyright: *"We aren't
copying the knowledge, we're simply making it more accessible for anyone
looking."* Library free forever; tiers never paywall it.


Static site for **Pendragon.ltd — a venture in formation**, being brought

> Rename note (2026-12-15): the founder's personal version, formerly "My Keep", is now **the Roundtable Hold**. Public name only: Uther Pendragon.
into being by Uther Pendragon, founder of the Roundtable Hold. Pendragon.ltd is not
yet a publicly owned, established, or registered company, and the site copy
says so honestly: it tells the founding story (Camelot & Avalon app, Learn
with Pendragon school, Acceptance Wing) and what support funds, without
promising returns, equity, or charitable status.

No build step: upload this folder to any static host and it works.

## v2.4 — client side, shared academy & Merlin access

- **Clients get THE SAME:** gamified stat sheet, four halls (medical /
  financial / social / familial), living growing castle, personal guide
  bot (own name/moniker), personalized goals. Founder side = the
  Roundtable Hold with Merlin; client side = their own hold. One app,
  role chosen at onboarding.
- **THE ACADEMY:** Learn with Pendragon at Avalon Academy is a shared
  academy — both sides link to it and founder + clients attend/learn
  side by side: courses by level, cohorts, study circles, shared class
  quests, discussion, events, announcements, opt-in leaderboards
  (public name only), Acceptance Wing admissions. Honest timing: courses
  work in the app now; community sync opens when the academy launches
  online. Not accredited; no degrees/credit conferred.
- **Code of Conduct** (`/code-of-conduct/` on Pendragon.ltd; summary
  section on Acceptance Wing): kindness, child safety, guardian consent,
  moderation, private hall data never shared, leaderboard opt-in,
  reporting/blocking when online. Privacy: private halls never
  shared/sold, no tracking outside site without permission, personal
  info only for specified purposes + permission.
- **🧙 Merlin access at $500+ cumulative** (Master of the Hold /
  Doctorate / Patron), in addition to the client's own guide. Below
  $500, Merlin is the founder's guide/academy figure, not personally
  accessible. Merlin retains teachings in a **Knowledge Vault** (curated
  vision/curriculum/decisions/public writings; Uther controls entries,
  public-teaching vs private-never-share) and answers only from that
  vault + academy materials + the client's own data. **HARD
  confidentiality:** Merlin NEVER hands out personal information about
  Uther Pendragon or private conversations (real name, contact, Hold
  data, private chats, codes, accounts); refusal: "That is Uther's
  private matter, and not mine to share. Ask me instead about what he
  has taught me for the academy, or about your own path." No client
  data shared to other clients. In-app vault Q&A now; full AI Merlin at
  backend launch. Config: `merlinAccessThreshold: 500`.
- Campaign/tiers/legal unchanged otherwise: Children any donation /
  HS $20 / College $100 / Master's $500 / Doctorate $1000 / Patron
  $2500 cumulative, subscription accumulation, family 5 seats,
  automatic code. Public name only — no real name/personal info.

## Pages / URL structure

- `/` — Home: founding story + public roadmap
- `/support/` — founding campaign + tiered access + monthly subscription
  plans ($5/$10/$20/$50/custom) that accumulate toward tiers. Clear copy:
  contributions are not charitable donations, not tax-deductible, no equity.
- `/give/` — Give to good causes (Wikipedia/Wikimedia, St. Jude, Khan Academy)
- `/learn/` — the shared academy (Learn with Pendragon at Avalon
  Academy) + Acceptance Wing admissions + Merlin access ($500+)
- `/materials/` — Materials library by level (Children's / High School /
  College / Master's / Doctorate / Patron filters, tier badges, locked
  states showing required tier) + tier comparison table
- `/about/` — About Uther Pendragon, founding Pendragon.ltd
  (Merlin = Uther's guide; $500+ cumulative unlocks Merlin access)
- `/contact/` — Contact
- `/privacy/` — Privacy (incl. private halls + Merlin confidentiality)
- `/code-of-conduct/` — Code of Conduct (shared-academy community rules)
- `/terms/`, `/legal/`, `/child-safety/`, `/accessibility/`, `/copyright/`
- `/404.html`, `robots.txt`, `sitemap.xml`, `favicon.svg`

The app's Pendragon.ltd button should point to **https://pendragon.ltd/support/**
once the site is live.

## Configure (config.js)

One file controls everything still pending. Empty = honest "coming soon":

- `venmoHandle` — Venmo handle without "@" (none invented; add when ready)
- `companyPaymentUrl` — Stripe Payment Link / PayPal.me URL you create to
  receive founding support (key name kept for compatibility)
- `acceptanceWingUrl` — hosted Acceptance Wing URL
- `publicContactEmail` — public venture email (never a personal address)
- `socialLinks` — array of `{label, url}`
- `supporterAccessUrl` — private materials-library link sent after donating
- `supporterContactEmail` — public supporter contact (empty = publicContactEmail)
- `tiers[]` — tier definitions: id, name, level, cumulative threshold,
  Phase-1 shared `code` per tier (set real codes only in deployed copy)
- `materials[]` — catalog entries with level + preview/locked state
- `subscriptionPlans[]` — monthly plans ($5/$10/$20/$50/custom) with
  Stripe subscription Payment Link placeholders (`paymentUrl`)
- `annualNote` — annual-plan offer text; empty = not promised

Never put passwords, card details, or personal email/phone in this site.
Public name only: Uther Pendragon / Pendragon.ltd. Real name and personal
information stay off every public page (grep-verified before delivery).

## Go-live steps

1. **Domain.** Confirm you own or register `pendragon.ltd` at a registrar
   (e.g. Cloudflare Registrar, Porkbun, Namecheap). Turn ON WHOIS privacy
   protection so your real name and address stay private. Note: as of
   2026-12-15 the domain resolved to a tiny placeholder page — ownership
   must be confirmed before anything is pointed at it.
2. **Hosting (free tiers work).** Cloudflare Pages, Netlify, or GitHub Pages:
   create a project, upload/drag this folder (or connect a repo), deploy.
3. **DNS.** In the host's custom-domain settings add `pendragon.ltd` and
   `www.pendragon.ltd`; copy the DNS records it shows (usually a CNAME or
   A/AAAA records) into your registrar. Enable HTTPS (automatic on all
   three hosts) and redirect www → root (or root → www, pick one).
4. **Venmo.** Put your handle in `config.js` (`venmoHandle`). The button
   links to `https://venmo.com/u/<handle>`.
5. **Venture payments.** Create a Stripe Payment Link (stripe.com → Payment
   Links) or PayPal.me link to receive founding support, paste it into
   `companyPaymentUrl`. Until the company is formed this will be in your
   own name as an individual/sole proprietor — that's normal for a venture
   in formation; move it under the company once formed (see roadmap).
   This site never collects card details.
6. **Wire the app.** In the Camelot app's private settings, set the
   Pendragon.ltd button to `https://pendragon.ltd/support/` and the Venmo
   handle to match. Set `acceptanceWingUrl` here once the Acceptance Wing
   page is hosted (it can live at `pendragon.ltd/acceptance/`).

## Formation roadmap (bringing Pendragon.ltd into being)

General information only, **not legal or tax advice**. Work through this
with an attorney and/or accountant when the venture is ready, and before
taking significant money.

- [ ] **Secure the name online.** Register/confirm `pendragon.ltd` (and
      consider matching social handles) with WHOIS privacy ON, so your real
      name and address stay off the public record. Use a public venture
      email address, never a personal one.
- [ ] **Trademark check.** Search the USPTO (and your state) trademark
      database for "Pendragon" in education/software/app categories before
      investing heavily in the brand; an attorney can run a fuller clearance
      search. Note "Pendragon" is a common Arthurian word — expect company.
- [ ] **Choose entity type + jurisdiction.** When ready, pick a form
      (commonly an LLC for a one-person venture; alternatives include sole
      proprietorship to start, S-corp, or nonprofit if the school becomes
      the mission — each has different tax/liability/charitable rules) and
      the state (or country) to register in. File formation documents with
      that state/country and keep a registered agent/address that doesn't
      expose your home address.
- [ ] **Name vs. legal suffix.** ".ltd" in the domain is branding, not a
      legal status. The registered entity's legal suffix may differ by
      jurisdiction (e.g. "Pendragon LLC" in most US states; "Ltd" is used
      in the UK and some other countries). The site should only claim the
      status actually held — update copy when formation happens.
- [ ] **EIN / tax ID.** After formation, get an Employer Identification
      Number from the IRS (free) so business accounts don't use your SSN.
- [ ] **Business bank account.** Open a separate account in the company's
      name with its EIN; keep venture money out of personal accounts from
      day one (even before formation, a separate account/ledger helps).
- [ ] **Payments under the company.** Once formed, create Stripe/PayPal
      accounts in the company's name + EIN, replace `companyPaymentUrl`,
      and decide whether Venmo stays personal or moves to a business
      profile. Update site copy to match reality.
- [ ] **Accounting & records.** Keep a simple ledger of every contribution
      received (date, amount, source, purpose) and every expense; save
      receipts. Support income is generally taxable; it is not charitable
      and not tax-deductible for givers. Use bookkeeping software or a
      spreadsheet, and reconcile monthly.
- [ ] **Licenses, permits, insurance.** Check local business license,
      sales-tax, and — for the school/Acceptance Wing — education,
      child-safety, privacy, and guardian-consent requirements before
      enrolling students, especially minors.
- [ ] **Contracts & policies.** Terms of use, privacy policy, refund/support
      policy, and contributor/volunteer agreements as the venture grows.
- [ ] **Professional advice.** Consult an attorney (formation, trademark,
      school compliance) and an accountant (entity tax treatment, records)
      before formalizing or taking significant money.

## ⚖️ Legal hardening — ATTORNEY REVIEW REQUIRED BEFORE LAUNCH

Best-effort plain-language legal pages are built (Terms incl. Support &
Subscription Terms + Materials License, Privacy, Copyright/DMCA,
Child Safety, Accessibility, Legal hub). **This is not legal advice and
nothing is guaranteed "airtight."** Have a qualified attorney review
and finalize everything before taking money or enrolling students —
especially: venture/entity status and who contracts with supporters,
governing law/venue placeholder in Terms §10, DMCA designated-agent
registration, subscription/auto-renew and charitable-solicitation
rules, consumer/refund law, child-privacy (COPPA/state/GDPR),
education/accreditation wording, tax treatment of support, and
trademark clearance below.

### Asset audit
See `ASSET-LICENSES.md`: only original artwork/code/text, public-domain
Arthurian sources (attributed), system fonts, Unicode symbols. No
photos, stock, charity logos, hotlinks, or third-party branding.
Follow its rules before adding any asset.

### Trademark hygiene (search before launch)
Names in use: Pendragon.ltd, Learn with Pendragon, Uther Pendragon,
Camelot & Avalon, Avalon Academy, Acceptance Wing, the Roundtable Hold. Site uses
™ (common-law claim) — never ® unless/until registered.
Before public launch / spending on branding:
- [ ] Search USPTO TESS + state trademark databases for each name
      (education, software/app, entertainment classes)
- [ ] Search web/app stores/domain/social handles for confusing uses
- [ ] Check "Pendragon" conflicts in publishing/games/education
- [ ] Attorney clearance opinion; file intent-to-use/use applications
      for core marks when venture is formed
- [ ] Use marks consistently as adjectives/brands; keep first-use
      records (dated screenshots, campaign launch, app release)
- [ ] Domain WHOIS privacy ON; matching social handles reserved

### Consent flows (implemented)
- Support page: Terms/Privacy acceptance checkbox gates Venmo,
  founding-fund, and subscription buttons (auto-renew + cancel-anytime
  disclosed at the checkbox).
- Acceptance Wing: required specified-purpose consent (incl. Terms/
  Privacy agreement, guardian consent under 18) + separate optional
  updates opt-in, unchecked.
- Supporters wall: explicit permission only. Analytics: none;
  opt-in banner ready if ever enabled (default off).

## Privacy & consent (agreed policy — keep site copy matching this)

The founder's agreed position, implemented on `/privacy/` and in consent UX:

- **No tracking anyone outside our site/app without permission.** No
  cross-site tracking, advertising trackers, behavioral advertising, or
  third-party fonts. Currently **no analytics at all**; if
  privacy-respecting analytics are ever added, set
  `privacy.analyticsEnabled` in `config.js` — an opt-in consent banner
  (default OFF, nothing loads until the visitor agrees) is built in.
  Update `/privacy/` before enabling anything.
- **Personal information is never sold** — not supporters', students',
  children's, or guardians'. No sharing for marketing.
- **Non-personal aggregate information** given/gathered on our site
  (campaign totals, supporter/tier counts, materials popularity,
  anonymous usage statistics) **belongs to Pendragon.ltd** to use for
  improving materials, roadmap planning, and operations. Never combine
  it with personal information to identify people for marketing/sale.
- **Personal information** (name, email, application details, seat
  activations, cumulative total/tier) is used **only for specified
  purposes with user permission**: deliver access codes, manage family
  seats, process applications, send updates only if opted in, and
  support. New purpose = specify it and ask first.
- **Family seats** are counted with SHA-256 hashes of emails (worker
  `seatHash`) — no IP-address identification/tracking. Hosting
  providers may keep standard security logs (incl. IP); do not use them
  to identify/track individuals or sell information.
- **Supporters wall:** explicit permission only; record when/how it was
  given; remove immediately on request; never list students/minors.
- **Children/students:** guardian consent, minimum collection (age
  range only), no sale/sharing for marketing, no behavioral ads.

### Data inventory (what we hold, why, where)

| Data | Purpose (specified) | Where | Retention |
|---|---|---|---|
| Supporter email, cumulative total, tier, subscription status | Deliver codes, honor cumulative/earned tiers | Stripe/Venmo records; worker KV / private ledger | While access is honored; delete on request (may end access) |
| Family-seat hashes (max 5/code) | Enforce family plan | Worker KV | While code active; owner reset/release |
| Student/guardian application details | Admissions reply, placement, learning | Google Forms/Sheets/Gmail or form endpoint | Active relationship; delete on request |
| Updates opt-in + consent records | Prove permission, send updates | Form/ledger/email provider | Until opt-out/deletion |
| Supporters-wall name/note + permission record | Public listing | `config.js` (public) | Until removal requested |
| Contact messages | Reply/support | Public venture inbox | Until resolved |
| Aggregate counts/totals/popularity | Materials, roadmap, campaign reporting | `config.js` campaign numbers, notes | Ongoing (non-personal) |
| Hosting security logs (may incl. IP) | Host security/reliability | Hosting provider | Per provider; never for tracking/sale |

**Consent records guidance:** keep a private record of each permission
(who, what, when, how — wall listing, updates opt-in, guardian consent,
analytics opt-in if ever enabled). Honor withdrawal as easily as consent
was given. Processors to name accurately at launch: Stripe, Venmo,
hosting provider, Google Forms/Sheets/Gmail, email delivery.

**Do-not-sell commitment:** do not sell or share personal information
for marketing, ever — including if a future platform offers it as a
default. **Legal note:** this is plain-language policy, not legal
advice; get a privacy/child-safety legal consult (COPPA, state privacy
laws, GDPR where applicable) before enrolling minors or scaling.
Keep real name and personal information off every public page.

## Support campaign (crowdfunding-style page)

`/support/` is a founding campaign page: story, goal widget with progress
bar, milestone roadmap, updates feed, supporters wall, and a sticky
support panel with suggested amounts ($5/$10/$20/$50/$100/$250/$500/$1,000/custom, aligned to tiers), subscription plan cards, and a months-to-tier table, Venmo and
founding-fund buttons, and share/copy-link buttons. Original design in the
site's own style — no crowdfunding platform branding.

**Configured goals (sensible starting estimates — adjust anytime in
`config.js` → `campaign`):** overall goal **$10,000**, current phase
**Phase 1**, amount raised **$0**, supporters **0** (honest defaults;
only ever enter real numbers).

| Phase | Cumulative goal | Unlocks | Rough cost rationale |
|---|---|---|---|
| 1. Lay the foundation stone | $500 | Domain + WHOIS privacy, hosting, public email, basic tools | Domain ~$30–60/yr (.ltd), hosting free–$20/mo, email ~$6/mo, tools/misc |
| 2. Raise the Roundtable Hold | $1,500 | App made robust, Google Play release, iPhone path, design/content | Play developer account $25 one-time, Apple Developer $99/yr, design/content time & assets |
| 3. Open the Acceptance Wing | $3,000 | School launch, first cohort | Hosting/forms, course production, safety/privacy setup |
| 4. Bring Pendragon.ltd into being | $5,000 | Formal company formation | State filing $50–$500+ (varies), registered agent ~$100–300/yr, EIN free, banking, legal/accounting consult, trademark check/filing |
| 5. First season of the school | $10,000 | First students, expanded courses, public launch | Student support, course expansion, community launch |

Amounts are goals/estimates, never money already raised.

### Updating the campaign by hand

There is no live payment feed. As support arrives via Venmo / the payment
link: edit `config.js` → `campaign.amountRaised`, `supporterCount`, and
`lastUpdated`; advance `currentPhase` when a phase completes; add entries
to `campaign.updates` (newest first) and — only with permission — names to
`campaign.supporters`. Re-upload `config.js` to the host. Suggested
amounts prefill on Venmo (amount + note) once `venmoHandle` is set; the
founding-fund button opens `companyPaymentUrl`. This site never collects
card details, and support copy states plainly: not a charitable donation,
not tax-deductible, no equity/returns.


## Tiered donor access + subscription model

| Tier | Level | Cumulative threshold | Unlocks |
|---|---|---|---|
| Free Preview | Preview | Free | Samples at every level, public pages |
| Young Squire | Children's | Any donation ($1+ suggested) | ALL children's stories/lessons/quizzes/worksheets + early access |
| Page | High School | $20+ | + all high-school courses, guided readings, essays/projects, study guides, quizzes |
| Knight-Scholar | College | $100+ | + college seminars, primary-source readings, research projects, advanced quizzes |
| Master of the Hold | Master's | $500+ | + 🧙 **access to Merlin** (shared academy mentor, Knowledge Vault only) + advanced seminars, critical editions/manuscript studies, research methods, capstone/thesis-style projects, annotated bibliographies |
| Doctor of Avalon | Doctorate | $1,000+ | + 🧙 Merlin access + original-research colloquia, dissertation-style projects, primary-source archives, scholarly debates, mentorship/office-hours when offered |
| Round Table Patron | Patron | $2,500+ | 🧙 Merlin access + all levels + all future materials, earliest access, wall prominence, insider updates |

**Not accredited:** college/master's/doctorate tiers are levels of
materials/access within Learn with Pendragon — not accredited degrees,
diplomas, or college credit; **no degree is conferred** at any tier.
**Source code is never included at any tier**, nor private Roundtable Hold
data or anyone else's personal information. Charity donations
(Wikipedia/St. Jude/Khan Academy) do not count toward tiers.

**Cumulative + subscription model:** one-time donations and monthly
subscriptions ($5/$10/$20/$50/custom) both add to one lifetime
cumulative total under the same email. Examples: $10/mo reaches High
School in month 2, College in month 10; $20/mo reaches College in
month 5, Master's in month 25; $50/mo reaches Doctorate in month 20,
Patron in month 50. Upgrading = donating the difference, or letting
subscription payments accumulate. **Earned tiers are kept even if a
subscription is cancelled/paused**; active subscribers also get new
materials at their tier as released. Cancel anytime via the provider
portal, no lock-in. Failed payments don't count; refunds reduce the
cumulative total and may drop access to the tier the remaining total
reaches. Annual option (e.g. pay 10 months, get 12) is configurable
via `annualNote` — only promise it once actually set up. Venmo
recurring is manual: track cumulative totals by hand from the email
in the payment note.

Plain-language license: personal learning use at your tier's level;
no redistribution/sale/public posting or code sharing; short attributed
quotes appreciated; revocation for abuse; refunds reduce cumulative
total (see above).

### Automatic tier-code delivery with a Pendragon.ltd donation/subscription

**The code is given automatically with a donation to Pendragon.ltd,
reflecting the tier reached:**

- **Phase 1 (static):** create Stripe Payment Links — one-time links
  per tier/amount and subscription links per plan ($5/$10/$20/$50/
  custom monthly). Redirect after payment to
  `/support/thanks/?tier=<tier id>` (one-time) or
  `/support/thanks/?plan=<plan id>` (subscription), or `?amount=<dollars>`.
  The thanks page reveals that tier's shared code from
  `config.js` → `tiers[].code` (set real codes only in the deployed
  copy; rotate per tier anytime). Cumulative tracking across payments
  is manual in Phase 1: keep a private ledger by email (one-time +
  subscription), verify Venmo/upgrades by cumulative total, send the
  higher tier code when crossed. Honest limit: static thanks URLs can
  be shared/guessed and deployed config is public — honor-system
  shared codes, not secure entitlement.
- **Phase 2 (unique codes + cumulative automation):** `serverless/`
  Cloudflare Worker verifies Checkout Sessions, issues unique
  tier-coded codes (`PENDRAGON-PAGE-…`, `-MASTER-`, `-DOCTOR-`, …),
  and its `/webhook` handles `invoice.paid`,
  `checkout.session.completed`, `customer.subscription.deleted/paused`
  (earned tier kept), and `charge.refunded` (total reduced), tracking
  cumulative totals per customer in Workers KV and emailing a new
  tier code whenever a threshold is crossed. Idempotent by payment id.
- **Venmo** cannot auto-deliver or auto-track recurring payments:
  steer automatic access through Pendragon.ltd; verify Venmo
  cumulative totals by hand.

**Family plan:** one supporter code covers **up to 5 individuals**
(donor + up to 4 family/household members they choose), each with the
tier access the code carries and their own progress/profile where the
app supports it. Seats can be reassigned within the family; owner can
release/reset seats. A 6th person needs their own code (any donation
starts their own Young Squire access) or a group plan for
classrooms/larger groups — contact the Roundtable Hold. No public posting or
resale of codes; abuse may revoke access. Phase 1 shared codes:
5-person limit is honor-system. Phase 2 worker: unique codes track
seats in KV (`POST /activate`, max 5 emails, 6th blocked;
`POST /seats/release` owner-only with `ADMIN_SECRET`).
