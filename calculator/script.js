(function () {
  "use strict";

  var VERIFIED = "2 December 2026";

  var TOOLS = {
    "instantly-light-speed": {
      label: "Instantly Outreach Light Speed",
      monthly: 358,
      annualPerMonth: 286.3,
      perSeat: false,
      emails: "500,000",
      contacts: "100,000",
      note: "Closest high-volume monthly analogue to FoxReach Enterprise (800,000 emails and unlimited contacts). Warmup is included on Instantly Outreach plans."
    },
    "instantly-hypergrowth": {
      label: "Instantly Outreach Hypergrowth",
      monthly: 107,
      annualPerMonth: 85.58,
      perSeat: false,
      emails: "125,000",
      contacts: "25,000",
      note: "Late-November 2026 help-center and tracker readouts listed Hypergrowth at $107/mo ($85.58/mo billed annually). FoxReach’s own comparison table still used $97/mo. Re-check Instantly’s checkout. This preset uses $107."
    },
    "instantly-growth": {
      label: "Instantly Outreach Growth",
      monthly: 47,
      annualPerMonth: 37.6,
      perSeat: false,
      emails: "5,000",
      contacts: "1,000",
      note: "A much smaller send cap than FoxReach Growth lifetime (100,000 emails a month)."
    },
    "smartlead-prime": {
      label: "Smartlead Unlimited Prime",
      monthly: 379,
      annualPerMonth: 315,
      perSeat: false,
      emails: "500,000",
      contacts: "Unlimited",
      note: "Annual figure is about $315/mo from a published 17% annual discount ($379 × 0.83). Prime included a large verified-email allotment on the pricing page we read; FoxReach verification is metered separately at $2.50 per 1,000."
    },
    "smartlead-smart": {
      label: "Smartlead Unlimited Smart",
      monthly: 174,
      annualPerMonth: 144,
      perSeat: false,
      emails: "150,000",
      contacts: "Unlimited",
      note: "FoxReach Growth lifetime is 100,000 emails a month, so this is not a perfect volume match. Scale ($599, 200,000 emails) or Enterprise may be the cleaner high-volume comparison."
    },
    "smartlead-pro": {
      label: "Smartlead Pro",
      monthly: 94,
      annualPerMonth: 78,
      perSeat: false,
      emails: "90,000",
      contacts: "30,000",
      note: ""
    },
    "lemlist-multichannel": {
      label: "lemlist Multichannel",
      monthly: 109,
      annualPerMonth: 87,
      perSeat: true,
      emails: "Not a direct volume match",
      contacts: "Per seat",
      note: "List price is per user. lemlist Multichannel also includes LinkedIn, SMS and other channels FoxReach is not claiming to replace. This is a software-cost comparison only."
    },
    "lemlist-email": {
      label: "lemlist Email",
      monthly: 69,
      annualPerMonth: 55,
      perSeat: false,
      emails: "Unlimited users and senders on the Email plan (volume starts from the entry tier)",
      contacts: "",
      note: "The Email plan is listed with unlimited users, so team size does not multiply this preset unless you turn on “price is per seat.”"
    },
    custom: {
      label: "Custom tool",
      monthly: 0,
      annualPerMonth: 0,
      perSeat: false,
      emails: "",
      contacts: "",
      note: "Enter the monthly software price you actually pay, or the list price you are comparing. If that bill is per seat, check the box."
    }
  };

  var LIFETIME = [
    { name: "Starter", price: 59, discounted: 53.1, emails: "15,000", contacts: "5,000", seats: "1", workspaces: "1", warmup: "10" },
    { name: "Professional", price: 159, discounted: 143.1, emails: "40,000", contacts: "20,000", seats: "5", workspaces: "2", warmup: "40" },
    { name: "Growth", price: 399, discounted: 359.1, emails: "100,000", contacts: "50,000", seats: "15", workspaces: "3", warmup: "100" },
    { name: "Scale", price: 599, discounted: 539.1, emails: "200,000", contacts: "100,000", seats: "25", workspaces: "5", warmup: "200" },
    { name: "Agency", price: 799, discounted: 719.1, emails: "400,000", contacts: "Unlimited", seats: "Unlimited", workspaces: "15", warmup: "Unlimited" },
    { name: "Enterprise", price: 1199, discounted: 1079.1, emails: "800,000", contacts: "Unlimited", seats: "Unlimited", workspaces: "25", warmup: "Unlimited" }
  ];

  var MONTHLY_PLANS = [
    { name: "Starter", monthly: 34, annualPerMonth: 27, emails: "10,000", contacts: "5,000", seats: "5", workspaces: "1" },
    { name: "Growth", monthly: 89, annualPerMonth: 71, emails: "100,000", contacts: "50,000", seats: "15", workspaces: "3" },
    { name: "Agency", monthly: 169, annualPerMonth: 135, emails: "500,000", contacts: "200,000", seats: "Unlimited", workspaces: "30" }
  ];

  var ADDON = { mailbox: 4.5, revealPack: 9.5, verifyThousand: 2.5 };

  function money(n) {
    if (!isFinite(n)) return "—";
    return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
  }

  function monthsToPayback(price, monthlyBill) {
    if (!monthlyBill || monthlyBill <= 0) return "—";
    return (price / monthlyBill).toFixed(1) + " months";
  }

  function foxMonthlyCost(monthly, years) {
    var months = years * 12;
    if (months <= 3) return monthly * 0.9 * months;
    return monthly * 0.9 * 3 + monthly * (months - 3);
  }

  function el(id) { return document.getElementById(id); }

  function currentInputs() {
    var toolKey = el("tool").value;
    var tool = TOOLS[toolKey];
    var billing = el("billing").value;
    var monthly = parseFloat(el("monthly").value);
    var seats = parseInt(el("seats").value, 10);
    var years = parseInt(el("years").value, 10);
    var perSeat = el("perSeat").checked;
    var mailboxes = parseInt(el("mailboxes").value, 10) || 0;
    var revealPacks = parseInt(el("revealPacks").value, 10) || 0;
    var verifyThousands = parseInt(el("verifyThousands").value, 10) || 0;
    if (!isFinite(monthly) || monthly < 0) monthly = 0;
    if (!isFinite(seats) || seats < 1) seats = 1;
    if (!isFinite(years) || years < 1) years = 1;
    if (years > 10) years = 10;
    var unit = monthly;
    var monthlyBill = perSeat ? unit * seats : unit;
    var software = monthlyBill * 12 * years;
    var addons = mailboxes * ADDON.mailbox * 12 * years + revealPacks * ADDON.revealPack + verifyThousands * ADDON.verifyThousand;
    return {
      toolKey: toolKey, tool: tool, billing: billing, monthly: monthly, seats: seats, years: years,
      perSeat: perSeat, monthlyBill: monthlyBill, software: software, addons: addons,
      mailboxes: mailboxes, revealPacks: revealPacks, verifyThousands: verifyThousands
    };
  }

  function syncTool() {
    var tool = TOOLS[el("tool").value];
    var billing = el("billing").value;
    if (el("tool").value !== "custom") {
      el("monthly").value = billing === "annual" && tool.annualPerMonth ? tool.annualPerMonth : tool.monthly;
    }
    el("perSeat").checked = !!tool.perSeat;
    el("tool-note").textContent = tool.note || "";
  }

  function render(inp) {
    var years = inp.years;
    var yearLabel = years === 1 ? "1 year" : years + " years";
    var billingLabel = inp.billing === "annual" ? "annual list price (converted to a monthly rate)" : "monthly list price";
    var seatNote = inp.perSeat ? " × " + inp.seats + " seats" : "";

    var html = "";
    html += "<h2>Results</h2>";
    html += "<p>Figures are USD, before tax, using list prices last verified on " + VERIFIED + ". Your current tool is billed here at the " + billingLabel + " you entered.</p>";
    html += '<div class="stat-row">';
    html += '<div class="stat"><div class="label">Current tool, software only</div><div class="value">' + money(inp.software) + '</div><div class="sub">' + money(inp.monthlyBill) + " / mo" + seatNote + " for " + yearLabel + "</div></div>";
    html += '<div class="stat"><div class="label">FoxReach add-ons you entered</div><div class="value">' + money(inp.addons) + '</div><div class="sub">Mailboxes, reveal packs and verification only. Other tools usually still need mailboxes too.</div></div>';
    html += '<div class="stat"><div class="label">Enterprise lifetime vs that software bill</div><div class="value">' + money(inp.software - 1199) + '</div><div class="sub">Positive means the $1,199 Enterprise license is cheaper than staying on the current tool for ' + yearLabel + ". Add-ons are separate.</div></div>";
    html += "</div>";

    html += "<h3>FoxReach lifetime licenses (one payment)</h3>";
    html += "<p>The “If 10% applies” column is arithmetic on the list price (10% off the one-time price). Checkout was not completed, so confirm the total on the payment screen. How to apply the lifetime discount is in the <a href=\"/review/#discount\">review</a>.</p>";
    html += "<table><thead><tr><th>Tier</th><th>List price</th><th>If 10% applies</th><th>Emails / mo</th><th>Contacts</th><th>Seats</th><th>Workspaces</th><th>Difference vs current tool (" + yearLabel + ")</th><th>Payback at current monthly bill</th></tr></thead><tbody>";
    LIFETIME.forEach(function (tier) {
      html += "<tr>";
      html += "<td>" + (tier.name === "Enterprise" ? "<strong>Enterprise</strong>" : tier.name) + "</td>";
      html += "<td>" + money(tier.price) + "</td>";
      html += "<td>" + money(tier.discounted) + "</td>";
      html += "<td>" + tier.emails + "</td>";
      html += "<td>" + tier.contacts + "</td>";
      html += "<td>" + tier.seats + "</td>";
      html += "<td>" + tier.workspaces + "</td>";
      html += "<td>" + money(inp.software - tier.price) + "</td>";
      html += "<td>" + monthsToPayback(tier.price, inp.monthlyBill) + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table>";

    html += "<h3>FoxReach monthly and annual subscriptions</h3>";
    html += "<p>Paid subscriptions include unlimited warmup and can be changed later. Referred monthly plans get 10% off the <strong>first three months only</strong>, then the normal list price. The “Monthly, with first 3 months at 10% off” column uses that rule. Annual figures are list prices ($27 / $71 / $135 per month billed annually). How an annual invoice is discounted was not verified at checkout, so no 10% is applied to the annual column.</p>";
    html += "<table><thead><tr><th>Plan</th><th>Monthly list</th><th>Monthly, with first 3 months at 10% off (" + yearLabel + ")</th><th>Annual list (" + yearLabel + ")</th><th>Emails / mo</th><th>Contacts</th><th>Workspaces</th></tr></thead><tbody>";
    MONTHLY_PLANS.forEach(function (plan) {
      var withDiscount = foxMonthlyCost(plan.monthly, years);
      var annualTotal = plan.annualPerMonth * 12 * years;
      html += "<tr>";
      html += "<td>" + plan.name + "</td>";
      html += "<td>" + money(plan.monthly) + "</td>";
      html += "<td>" + money(withDiscount) + "</td>";
      html += "<td>" + money(annualTotal) + "</td>";
      html += "<td>" + plan.emails + "</td>";
      html += "<td>" + plan.contacts + "</td>";
      html += "<td>" + plan.workspaces + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table>";

    if (inp.addons > 0) {
      html += "<h3>Add-ons you entered (FoxReach rates)</h3>";
      html += "<ul>";
      if (inp.mailboxes) html += "<li>" + inp.mailboxes + " managed mailbox" + (inp.mailboxes === 1 ? "" : "es") + " at $4.50/mo for " + yearLabel + ": " + money(inp.mailboxes * ADDON.mailbox * 12 * years) + "</li>";
      if (inp.revealPacks) html += "<li>" + inp.revealPacks + " reveal pack" + (inp.revealPacks === 1 ? "" : "s") + " of 500 at $9.50: " + money(inp.revealPacks * ADDON.revealPack) + "</li>";
      if (inp.verifyThousands) html += "<li>" + inp.verifyThousands + " × 1,000 verification credits at $2.50: " + money(inp.verifyThousands * ADDON.verifyThousand) + "</li>";
      html += "</ul>";
      html += "<p>Add " + money(inp.addons) + " to any FoxReach software total above if you will buy those items in FoxReach.</p>";
    }

    html += "<h3>What this does not include</h3>";
    html += "<ul>";
    html += "<li>Tax, payment-processor fees, and domain registration.</li>";
    html += "<li>A competitor’s mailbox, domain, or data-credit bill, unless you folded those into a custom monthly price.</li>";
    html += "<li>Feature parity. FoxReach is not a Lemlist-style LinkedIn/SMS suite, and Lead Finder does not fully replace a data platform such as Apollo.</li>";
    html += "<li>Unlimited sending. Lifetime means the software license; monthly email and AI-credit caps still reset each month.</li>";
    html += "</ul>";
    html += "<p>Sources: FoxReach plans-and-billing docs and pricing page, Instantly Outreach plans (instantly.ai/pricing and Plans Overview help), Smartlead pricing, and lemlist pricing, all checked " + VERIFIED + ".</p>";

    var box = el("results");
    box.innerHTML = html;
    box.hidden = false;
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function init() {
    var form = el("calc-form");
    if (!form) return;
    el("tool").addEventListener("change", syncTool);
    el("billing").addEventListener("change", function () {
      if (el("tool").value !== "custom") syncTool();
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      render(currentInputs());
    });
    syncTool();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
