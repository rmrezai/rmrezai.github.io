/*!
 * Clinistry AI Medical Receptionist — 1-Line Floating Website Widget (v11.0.0)
 * Official Live Platform: https://www.clinistryhealth.com/ai-receptionist
 * 24/7 Automated Demo Phone Line: +1 (910) 983-2572
 * License: MIT (Client Embed Loader) · Zero Dependencies · < 2.5 KB
 */
(function () {
  "use strict";
  var s = document.currentScript;
  var customOrigin = s && s.getAttribute("data-origin");
  var baseUrl = (customOrigin || "https://www.clinistryhealth.com/ai-receptionist").replace(/\/+$/, "");
  var biz = (s && s.getAttribute("data-business")) || "Medical Clinic Front Desk";
  var spec = (s && s.getAttribute("data-specialty")) || "multi_specialty";
  var st = (s && s.getAttribute("data-state")) || "NC";
  var promo = (s && s.getAttribute("data-promo")) || "AURAFOUNDER20";
  var label = (s && s.getAttribute("data-label")) || "Talk to AI Receptionist";
  var position = (s && s.getAttribute("data-position")) === "left" ? "left:20px;" : "right:20px;";

  var btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = label;
  btn.setAttribute("aria-label", label);
  btn.setAttribute("aria-expanded", "false");
  btn.style.cssText =
    "position:fixed;" +
    position +
    "bottom:20px;z-index:2147483646;padding:12px 20px;min-height:46px;border-radius:999px;border:1px solid #004c96;" +
    "background:#005eb8;color:#ffffff;font:600 14px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',Inter,sans-serif;" +
    "box-shadow:0 8px 24px rgba(15,23,42,.20);cursor:pointer;letter-spacing:-0.01em;";

  var panel = document.createElement("div");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", biz + " AI Receptionist");
  panel.style.cssText =
    "display:none;position:fixed;" +
    position +
    "bottom:78px;width:min(420px,calc(100vw - 32px));height:min(680px,calc(100vh - 112px));z-index:2147483646;" +
    "border-radius:18px;overflow:hidden;background:#fcfcfb;box-shadow:0 20px 48px rgba(15,23,42,.26);border:1px solid #e2e8f0;";

  var iframe = document.createElement("iframe");
  iframe.allow = "microphone; autoplay; clipboard-write";
  iframe.title = biz + " — Clinistry AI Live Receptionist";
  iframe.style.cssText = "width:100%;height:100%;border:0;background:#fcfcfb;";

  var open = false;
  btn.addEventListener("click", function () {
    open = !open;
    if (open && !iframe.src) {
      var qs =
        "?clinic=" + encodeURIComponent(biz) +
        "&specialty=" + encodeURIComponent(spec) +
        "&state=" + encodeURIComponent(st) +
        "&promo=" + encodeURIComponent(promo) +
        "&utm_source=github_widget&utm_medium=embed&utm_campaign=ai_receptionist_v11";
      iframe.src = baseUrl + qs;
      panel.appendChild(iframe);
    }
    panel.style.display = open ? "block" : "none";
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close Receptionist" : label;
  });

  function mount() {
    document.body.appendChild(panel);
    document.body.appendChild(btn);
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
