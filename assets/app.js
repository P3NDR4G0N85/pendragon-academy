(function () {
  var c = window.PENDRAGON_CONFIG || {};
  function setLink(id, url, liveText) {
    var el = document.getElementById(id);
    if (!el) return;
    if (url) {
      el.href = url;
      el.removeAttribute("aria-disabled");
      if (liveText) el.textContent = liveText;
    } else {
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      el.addEventListener("click", function (e) { e.preventDefault(); });
    }
  }
  var venmo = c.venmoHandle ? "https://venmo.com/u/" + encodeURIComponent(c.venmoHandle.replace(/^@/, "")) : "";
  setLink("venmo-btn", venmo, "Donate to Pendragon");
  setLink("company-btn", c.companyPaymentUrl || "", "Support the founding of Pendragon.ltd");
  setLink("acceptance-btn", c.acceptanceWingUrl || "", "Apply at the Acceptance Wing");
  var email = document.getElementById("contact-email");
  if (email) {
    if (c.publicContactEmail) {
      email.innerHTML = "";
      var a = document.createElement("a");
      a.href = "mailto:" + c.publicContactEmail;
      a.textContent = c.publicContactEmail;
      email.appendChild(a);
    } else {
      email.textContent = "A public contact address is coming soon.";
    }
  }
  var social = document.getElementById("social-links");
  if (social && Array.isArray(c.socialLinks) && c.socialLinks.length) {
    c.socialLinks.forEach(function (s) {
      if (!s || !s.url || !s.label) return;
      var a = document.createElement("a");
      a.href = s.url; a.textContent = s.label; a.rel = "noopener";
      social.appendChild(a);
    });
  }
  setLink("supporter-access-btn", c.supporterAccessUrl || "", "Open the materials library");
  var supEmail = document.getElementById("supporter-contact-email");
  if (supEmail) {
    var addr = c.supporterContactEmail || c.publicContactEmail || "";
    if (addr) {
      supEmail.innerHTML = "";
      var sa = document.createElement("a");
      sa.href = "mailto:" + addr + "?subject=" + encodeURIComponent("Supporter materials access");
      sa.textContent = addr;
      supEmail.appendChild(sa);
    } else {
      supEmail.textContent = "A public supporter contact address is coming soon.";
    }
  }
  // Access-code placeholder: this static page cannot verify codes or
  // grant secure entitlements. It only points supporters to the link /
  // contact they were sent after donating. Real accounts come later.
  var codeForm = document.getElementById("access-code-form");
  if (codeForm) {
    codeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("access-code-status");
      var code = (document.getElementById("access-code") || {}).value || "";
      if (!code.trim()) {
        if (status) status.textContent = "Enter the access code you were sent after donating — or use the materials link in that message.";
        return;
      }
      if (c.supporterAccessUrl) {
        if (status) status.textContent = "Opening the materials library… keep your code private; it is for your personal learning use.";
        window.location.href = c.supporterAccessUrl;
      } else if (status) {
        status.textContent = "Venmo support is live; tier codes are verified by hand — nothing is issued automatically yet. If you donated via Venmo, or upgraded by donating the difference, write to the supporter contact above with your payment date, method, and cumulative total (never card details) so your tier can be verified and your code sent.";
      }
    });
  }
  // Tier helpers (config-driven; cumulative thresholds in USD)
  function tiers() { return Array.isArray(c.tiers) ? c.tiers : []; }
  function tierForAmount(amount) {
    var best = null;
    tiers().forEach(function (t) {
      if (amount >= Number(t.threshold || 0) && (!best || t.threshold >= best.threshold)) best = t;
    });
    return best;
  }
  function tierById(id) {
    var found = null;
    tiers().forEach(function (t) { if (t.id === id) found = t; });
    return found;
  }
  function money(n) { return "$" + Number(n || 0).toLocaleString("en-US"); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  // Tier comparison table / cards (Support + Materials pages)
  var tierTable = document.getElementById("tier-table");
  if (tierTable && tiers().length) {
    tierTable.innerHTML =
      '<table class="tier-table"><thead><tr><th scope="col">Tier</th><th scope="col">Cumulative donation</th><th scope="col">Guidance level</th></tr></thead><tbody>' +
      tiers().map(function (t) {
        var amt = t.threshold === 0 ? "Free" :
          t.id === "children" ? "Any donation ($1+ suggested)" :
          money(t.threshold) + "+ cumulative";
        return "<tr><th scope=\"row\"><span class=\"tier-badge tier-" + esc(t.id) + "\">" + esc(t.level) + "</span><br>" + esc(t.name) + "</th>" +
          "<td>" + esc(amt) + "</td><td><strong>" + esc(t.blurb) + "</strong><ul>" +
          (t.includes || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
          "</ul></td></tr>";
      }).join("") + "</tbody></table>" +
      '<p class="muted">Donations are cumulative — gifts add up, and upgrading means donating the difference. ' +
      'College, master\'s, and doctorate tiers are levels of materials/access within Learn with Pendragon, ' +
      'not accredited degrees, diplomas, or college credit; no degree is conferred. ' +
      'Source code is never included at any tier. ' +
      'Family plan: one code covers up to ' + (c.familySeats || 5) + ' individuals (you + up to 4 family/household members), each with the tier access the code carries.</p>';
  }

  // Subscription plans + time-to-tier table (Support page)
  var plansEl = document.getElementById("subscription-plans");
  if (plansEl && Array.isArray(c.subscriptionPlans)) {
    plansEl.innerHTML = c.subscriptionPlans.map(function (plan) {
      var btn = plan.paymentUrl
        ? '<a class="btn dark sub-btn" data-href="' + esc(plan.paymentUrl) + '" aria-disabled="true" rel="noopener">Subscribe ' + esc(plan.label) + "</a>"
        : '<a class="btn" aria-disabled="true">Coming soon</a>';
      var reach = "";
      if (plan.monthly > 0) {
        reach = tiers().filter(function (t) { return t.threshold > 1; }).map(function (t) {
          var months = Math.ceil(t.threshold / plan.monthly);
          return "<li>" + esc(t.level) + " (" + esc(t.name) + ") in month " + months + "</li>";
        }).join("");
        reach = "<p class=\"muted\">K–8 guidance is always free. Young Squire extras begin with the first payment. Then:</p><ul>" + reach + "</ul>";
      } else {
        reach = "<p class=\"muted\">Choose your own monthly amount — every payment adds to your cumulative total toward the next tier.</p>";
      }
      return '<article class="card plan-card"><h3>' + esc(plan.label) + "</h3>" + reach + "<p>" + btn + "</p></article>";
    }).join("") +
      (c.annualNote ? '<div class="note">' + esc(c.annualNote) + "</div>" : "");
  }
  var monthsEl = document.getElementById("months-table");
  if (monthsEl && Array.isArray(c.subscriptionPlans) && tiers().length) {
    var paidPlans = c.subscriptionPlans.filter(function (x) { return x.monthly > 0; });
    monthsEl.innerHTML =
      '<table class="tier-table"><thead><tr><th scope="col">Tier (cumulative)</th>' +
      paidPlans.map(function (x) { return '<th scope="col">' + money(x.monthly) + "/month</th>"; }).join("") +
      "</tr></thead><tbody>" +
      tiers().filter(function (t) { return t.id !== "preview"; }).map(function (t) {
        return '<tr><th scope="row"><span class="tier-badge tier-' + esc(t.id) + '">' + esc(t.level) + "</span> " +
          esc(t.name) + (t.threshold > 1 ? " · " + money(t.threshold) : " · any donation") + "</th>" +
          paidPlans.map(function (x) {
            var m = t.threshold <= 1 ? 1 : Math.ceil(t.threshold / x.monthly);
            return "<td>Month " + m + "</td>";
          }).join("") + "</tr>";
      }).join("") + "</tbody></table>" +
      '<p class="muted">Months assume subscription payments only, starting from $0. One-time donations combine with subscription payments under the same email, so you can reach any tier faster — or instantly.</p>';
  }

  // Materials catalog with level filters + tier badges
  var catalog = document.getElementById("materials-catalog");
  if (catalog && Array.isArray(c.materials)) {
    var filtersEl = document.getElementById("materials-filters");
    var levels = [{ id: "all", label: "All levels" }].concat(
      tiers().map(function (t) { return { id: t.id, label: t.level }; }));
    function badge(levelId) {
      var t = tierById(levelId);
      return t ? '<span class="tier-badge tier-' + esc(t.id) + '">' + esc(t.level) + " · " + esc(t.name) + "</span>" : "";
    }
    function renderCatalog(filter) {
      var items = c.materials.filter(function (m) { return filter === "all" || m.level === filter; });
      catalog.innerHTML = items.length ? items.map(function (m) {
        var t = tierById(m.level);
        var lock = m.access === "preview"
          ? '<p class="muted">✦ Free preview — open to everyone</p>'
          : '<p class="muted">🔒 Requires ' + esc(t ? t.name + " (" + t.level + ")" : m.level) +
            (t && t.threshold > 1 ? " — " + money(t.threshold) + "+ cumulative" :
             t && t.id === "children" ? " — any donation" : "") +
            ' · <a href="../support/">Guided tier</a></p>';
        return '<article class="card material-card" data-level="' + esc(m.level) + '">' +
          badge(m.level) + "<h3>" + esc(m.title) + "</h3><p>" + esc(m.detail) + "</p>" + lock + "</article>";
      }).join("") : '<p class="muted">No materials at this level yet.</p>';
    }
    if (filtersEl) {
      filtersEl.innerHTML = levels.map(function (l, i) {
        return '<button type="button" class="filter-btn" data-filter="' + esc(l.id) +
          '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + esc(l.label) + "</button>";
      }).join("");
      Array.prototype.forEach.call(filtersEl.children, function (btn) {
        btn.addEventListener("click", function () {
          Array.prototype.forEach.call(filtersEl.children, function (x) {
            x.setAttribute("aria-pressed", x === btn ? "true" : "false");
          });
          renderCatalog(btn.getAttribute("data-filter"));
        });
      });
    }
    renderCatalog("all");
  }

  // Thank-you page: reveal the code for the tier reached, automatically
  // after a Pendragon.ltd donation. Phase 1 is amount/tier-aware via
  // ?tier=<id> or ?amount=<dollars> on the payment redirect URL.
  var codeEl = document.getElementById("supporter-code");
  if (codeEl) {
    var params = new URLSearchParams(window.location.search);
    var plan = (Array.isArray(c.subscriptionPlans) ? c.subscriptionPlans : [])
      .filter(function (x) { return x.id === params.get("plan"); })[0];
    var tier = tierById(params.get("tier") || "") ||
      (params.get("amount") ? tierForAmount(parseFloat(params.get("amount"))) : null) ||
      (plan && plan.monthly ? tierForAmount(plan.monthly) : null) ||
      tierById("children");
    var planNoteEl = document.getElementById("subscription-note");
    if (planNoteEl && plan) {
      planNoteEl.textContent = "Your " + plan.label + " subscription is active. Every monthly payment adds to your lifetime cumulative total; when it crosses the next tier threshold, your guidance tier rises. Earned tiers are kept even if you later cancel — cancel anytime via the provider portal, no lock-in.";
    }
    var tierNameEl = document.getElementById("supporter-tier-name");
    if (tierNameEl && tier) {
      tierNameEl.textContent = tier.name + " — " + tier.level + " materials";
    }
    var tierBlurbEl = document.getElementById("supporter-tier-blurb");
    if (tierBlurbEl && tier) tierBlurbEl.textContent = tier.blurb;
    var code = tier && tier.code ? tier.code : "";
    if (code) {
      codeEl.textContent = code;
    } else {
      codeEl.textContent = "Your " + (tier ? tier.name : "supporter") +
        " code will be set at launch — if you have just donated and see this, contact the Roundtable Hold with your payment date and cumulative total and it will be sent to you.";
    }
    var copyCode = document.getElementById("copy-code-btn");
    if (copyCode) copyCode.addEventListener("click", function () {
      var st = document.getElementById("code-status");
      if (!code) { if (st) st.textContent = "No code is set yet — see the note above."; return; }
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () {
        if (st) st.textContent = "Code copied. Share it with up to 4 family/household members (5 people total) — never publicly.";
      }, function () { if (st) st.textContent = "Copy your code above and keep it somewhere safe."; });
      else if (st) st.textContent = "Copy your code above and keep it somewhere safe.";
    });
    var saveCode = document.getElementById("save-code-btn");
    if (saveCode) saveCode.addEventListener("click", function () {
      var text = "Pendragon.ltd supporter access\nTier: " + (tier ? tier.name + " (" + tier.level + ")" : "Supporter") +
        "\nCode: " + (code || "(set at launch)") +
        "\nMaterials: https://pendragon.ltd/materials/" +
        "\nYour tier's materials are included; source code is excluded at every tier. " +
        "Levels are materials/access within Learn with Pendragon, not accredited degrees or credit. " +
        "Family plan: this code covers up to " + (c.familySeats || 5) + " individuals in your family/household — share it with up to 4 of them, never publicly or for resale.";
      var a = document.createElement("a");
      a.href = "data:text/plain;charset=utf-8," + encodeURIComponent(text);
      a.download = "pendragon-supporter-code.txt";
      document.body.appendChild(a); a.click(); a.remove();
    });
  }
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Privacy consent banner — ONLY if analytics are ever enabled in
  // config (currently none; no trackers load on this site). Opt-in,
  // default OFF: nothing analytics-related runs until the visitor
  // explicitly agrees. Choice is stored locally on their device.
  var priv = c.privacy || {};
  if (priv.analyticsEnabled) {
    var KEY = "pendragon-analytics-consent";
    var saved = null;
    try { saved = window.localStorage.getItem(KEY); } catch (e) {}
    window.PENDRAGON_ANALYTICS_OPT_IN = saved === "yes";
    if (saved !== "yes" && saved !== "no") {
      var banner = document.createElement("div");
      banner.className = "consent-banner";
      banner.setAttribute("role", "region");
      banner.setAttribute("aria-label", "Privacy choice");
      banner.innerHTML =
        "<p><strong>Your privacy choice.</strong> We do not track you outside this site, " +
        "and we never sell personal information. May we use " +
        esc(priv.analyticsProvider || "privacy-respecting analytics") +
        " on this site only, to see anonymous aggregate usage? Nothing loads unless you agree. " +
        '<a href="' + (window.location.pathname.indexOf("/privacy/") === -1 ? "" : "") +
        '/privacy/">Read the privacy policy</a>.</p>' +
        '<div class="consent-actions">' +
        '<button type="button" class="btn" id="consent-yes">Yes, allow analytics</button>' +
        '<button type="button" class="btn ghost-dark" id="consent-no">No thanks</button></div>';
      document.body.appendChild(banner);
      function choose(v) {
        window.PENDRAGON_ANALYTICS_OPT_IN = v === "yes";
        try { window.localStorage.setItem(KEY, v); } catch (e) {}
        banner.remove();
        // Analytics loader hook: only ever called after opt-in.
        if (v === "yes" && typeof window.PENDRAGON_LOAD_ANALYTICS === "function") {
          window.PENDRAGON_LOAD_ANALYTICS();
        }
      }
      document.getElementById("consent-yes").addEventListener("click", function () { choose("yes"); });
      document.getElementById("consent-no").addEventListener("click", function () { choose("no"); });
    } else if (saved === "yes" && typeof window.PENDRAGON_LOAD_ANALYTICS === "function") {
      window.PENDRAGON_LOAD_ANALYTICS();
    }
  }
})();

// ---- Support campaign (only runs on the Support page) ----
(function () {
  var c = window.PENDRAGON_CONFIG || {};
  var camp = c.campaign || {};
  var widget = document.getElementById("goal-widget");
  if (!widget) return;

  function money(n) {
    return "$" + Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 0 });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  var goal = Number(camp.campaignGoal || 0);
  var raised = Number(camp.amountRaised || 0);
  var supporters = Number(camp.supporterCount || 0);
  var currentPhase = Number(camp.currentPhase || 1);

  // Goal widget
  if (goal > 0) {
    var pct = Math.min(100, Math.round((raised / goal) * 100));
    widget.innerHTML =
      '<div class="goal-amount">' + money(raised) + " raised</div>" +
      '<p class="goal-sub">of ' + money(goal) + " goal · " + pct + "% funded</p>" +
      '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + goal +
      '" aria-valuenow="' + raised + '" aria-label="' + pct + '% of goal funded">' +
      '<div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<div class="goal-stats">' +
      "<div><strong>" + supporters.toLocaleString("en-US") + "</strong><span>supporters</span></div>" +
      "<div><strong>Phase " + currentPhase + " of " + ((camp.milestones || []).length || 5) + "</strong><span>current phase</span></div>" +
      "</div>" +
      (camp.lastUpdated ? '<p class="goal-sub">Totals last updated ' + esc(camp.lastUpdated) + " (updated by hand as support arrives).</p>" : "");
  } else {
    widget.innerHTML =
      '<div class="goal-amount">Campaign goal being set</div>' +
      '<p class="goal-sub">The founding goal will be announced here soon. Support is welcome in the meantime once payment options below are live.</p>';
  }

  // Roadmap
  var roadmap = document.getElementById("roadmap");
  if (roadmap && Array.isArray(camp.milestones)) {
    roadmap.innerHTML = camp.milestones.map(function (m) {
      var state = m.phase < currentPhase ? "done" : m.phase === currentPhase ? "current" : "upcoming";
      var badge = state === "done" ? "Completed" : state === "current" ? "Current phase" : "Upcoming";
      var dot = state === "done" ? "✓" : m.phase;
      return '<li class="' + state + '"><span class="phase-dot" aria-hidden="true">' + dot + "</span>" +
        '<div class="phase-card"><div class="phase-meta"><span class="phase-badge">' + badge + "</span>" +
        '<span class="phase-goal">' + money(m.amount) + " cumulative goal</span></div>" +
        "<h3>Phase " + m.phase + " — " + esc(m.title) + "</h3><p>" + esc(m.detail) + "</p></div></li>";
    }).join("");
  }

  // Updates
  var updates = document.getElementById("updates");
  if (updates) {
    var list = Array.isArray(camp.updates) ? camp.updates : [];
    updates.innerHTML = list.length ? list.map(function (u) {
      return '<article class="update"><h3>' + esc(u.title) + "</h3>" +
        (u.date ? '<p class="date">' + esc(u.date) + "</p>" : "") +
        "<p>" + esc(u.body) + "</p></article>";
    }).join("") : '<p class="muted">No updates yet — the first founding update will appear here.</p>';
  }

  // Supporters wall
  var wall = document.getElementById("supporters-wall");
  if (wall) {
    var folks = Array.isArray(camp.supporters) ? camp.supporters : [];
    wall.innerHTML = folks.length
      ? '<div class="supporters">' + folks.map(function (s) {
          return '<div class="supporter"><strong>' + esc(s.name) + "</strong>" +
            (s.note ? "<p>" + esc(s.note) + "</p>" : "") + "</div>";
        }).join("") + "</div>"
      : '<p class="muted">Be the first name on the wall. Supporters are listed here only with their explicit permission, and can be removed at any time on request. We never sell personal information.</p>';
  }

  // Amount selection + payment links
  var selected = null;
  var amountsEl = document.getElementById("amounts");
  var customEl = document.getElementById("custom-amount");
  var venmoBtn = document.getElementById("venmo-btn");
  var companyBtn = document.getElementById("company-btn");

  function tierFor(amount) {
    var list = Array.isArray(c.tiers) ? c.tiers : [];
    var best = null;
    list.forEach(function (t) {
      if (amount >= Number(t.threshold || 0) && (!best || t.threshold >= best.threshold)) best = t;
    });
    return best;
  }
  function refreshLinks() {
    var amt = selected && selected > 0 ? selected : null;
    var tierPreview = document.getElementById("tier-preview");
    if (tierPreview) {
      if (amt) {
        var t = tierFor(amt);
        tierPreview.textContent = t && t.id !== "preview"
          ? money(amt) + " reaches " + t.name + " (" + t.level + ") if it is your cumulative total. Donations add up — upgrading means donating the difference."
          : money(amt) + " — K–8 guidance is always free; any donation adds Young Squire guidance extras.";
      } else {
        tierPreview.textContent = "K–8 guidance is always free; any donation adds Young Squire guidance extras. $20+ cumulative adds high school, $100+ college, $500+ master's level + access to Merlin (shared academy mentor), $1,000+ doctorate level, $2,500+ Round Table Patron.";
      }
    }
    var termsBox = document.getElementById("terms-accept");
    var termsOk = !termsBox || termsBox.checked;
    var termsHint = document.getElementById("terms-hint");
    if (termsHint) termsHint.hidden = termsOk;
    Array.prototype.forEach.call(document.querySelectorAll(".sub-btn"), function (b) {
      if (termsOk && b.getAttribute("data-href")) {
        b.href = b.getAttribute("data-href"); b.removeAttribute("aria-disabled");
      } else { b.removeAttribute("href"); b.setAttribute("aria-disabled", "true"); }
    });
    if (venmoBtn) {
      if (c.venmoHandle && termsOk) {
        var handle = encodeURIComponent(String(c.venmoHandle).replace(/^@/, ""));
        var url = "https://venmo.com/" + handle + "?txn=pay" +
          (amt ? "&amount=" + encodeURIComponent(amt) : "") +
          (camp.venmoNote ? "&note=" + encodeURIComponent(camp.venmoNote) : "");
        venmoBtn.href = url;
        venmoBtn.removeAttribute("aria-disabled");
        venmoBtn.textContent = amt ? "Donate " + money(amt) + " to Pendragon" : "Donate to Pendragon";
      } else {
        venmoBtn.removeAttribute("href");
        venmoBtn.setAttribute("aria-disabled", "true");
        venmoBtn.textContent = c.venmoHandle ? "Donate to Pendragon (agree to Terms first)" : "Donate to Pendragon";
      }
    }
    if (companyBtn) {
      if (c.companyPaymentUrl && termsOk) {
        companyBtn.href = c.companyPaymentUrl;
        companyBtn.removeAttribute("aria-disabled");
        companyBtn.textContent = amt ? "Support " + money(amt) + " — founding fund" : "Support the founding fund";
      } else {
        companyBtn.removeAttribute("href");
        companyBtn.setAttribute("aria-disabled", "true");
        companyBtn.textContent = c.companyPaymentUrl ? "Support the founding fund (agree to Terms first)" : "Founding fund coming soon";
      }
    }
  }

  if (amountsEl && Array.isArray(camp.suggestedAmounts)) {
    camp.suggestedAmounts.forEach(function (amt) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "amount-btn";
      b.textContent = money(amt);
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        var was = selected === amt;
        selected = was ? null : amt;
        if (customEl) customEl.value = "";
        Array.prototype.forEach.call(amountsEl.children, function (x) {
          x.setAttribute("aria-pressed", x === b && !was ? "true" : "false");
        });
        refreshLinks();
      });
      amountsEl.appendChild(b);
    });
  }
  if (customEl) {
    customEl.addEventListener("input", function () {
      var v = parseFloat(customEl.value);
      selected = isFinite(v) && v > 0 ? v : null;
      if (amountsEl) Array.prototype.forEach.call(amountsEl.children, function (x) {
        x.setAttribute("aria-pressed", "false");
      });
      refreshLinks();
    });
  }
  var termsAcceptEl = document.getElementById("terms-accept");
  if (termsAcceptEl) termsAcceptEl.addEventListener("change", refreshLinks);
  refreshLinks();

  // Share
  var status = document.getElementById("share-status");
  var shareBtn = document.getElementById("share-btn");
  var copyBtn = document.getElementById("copy-btn");
  var shareData = {
    title: "Help bring Pendragon.ltd into being",
    text: "Uther Pendragon is founding Pendragon.ltd — the Camelot & Avalon app and Learn with Pendragon school. Any donation unlocks all children's materials; higher cumulative tiers unlock high-school, college, master's, and doctorate-level materials. Support the founding:",
    url: "https://pendragon.ltd/support/"
  };
  if (shareBtn) shareBtn.addEventListener("click", function () {
    if (navigator.share) {
      navigator.share(shareData).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareData.url).then(function () {
        if (status) status.textContent = "Link copied — share it anywhere.";
      });
    }
  });
  if (copyBtn) copyBtn.addEventListener("click", function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareData.url).then(function () {
        if (status) status.textContent = "Link copied: " + shareData.url;
      }, function () {
        if (status) status.textContent = "Copy this link: " + shareData.url;
      });
    } else if (status) {
      status.textContent = "Copy this link: " + shareData.url;
    }
  });
})();
