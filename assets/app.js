(function(){
  const cfg = window.SITE_CFG || {};
  const displayPhone = cfg.DISPLAY_PHONE || "01 84 00 00 00";
  const e164 = cfg.TEL_PHONE_E164 || "+33184000000";
  const label = cfg.LABEL || "France";
  const phoneText = document.getElementById("phoneText");
  const statusPill = document.getElementById("statusPill");
  const callBtn = document.getElementById("callBtn");
  const smsBtn = document.getElementById("smsBtn");
  const year = document.getElementById("year");
  if(phoneText) phoneText.textContent = displayPhone;
  if(statusPill) statusPill.textContent = "📍 " + label;
  const telHref = "tel:" + (e164 || "").replace(/\s+/g,"");
  if(callBtn) callBtn.setAttribute("href", telHref);
  const smsBody = "Bonjour, j’ai besoin d’un plombier à " + label + ". Mon code postal est ____ . Problème: ____ . Merci de me rappeler.";
  const smsHref = "sms:" + (e164 || "").replace(/\s+/g,"") + "?&body=" + encodeURIComponent(smsBody);
  if(smsBtn) smsBtn.setAttribute("href", smsHref);
  if(year) year.textContent = new Date().getFullYear();
})();

// Cookie consent (very simple)
(function(){
  try{
    const KEY="cookie_consent_v1";
    const has = localStorage.getItem(KEY);
    const banner = document.getElementById("cookieBanner");
    if(!banner) return;
    if(has){ banner.remove(); return; }
    const accept = document.getElementById("cookieAccept");
    const reject = document.getElementById("cookieReject");
    const set = (v)=>{ localStorage.setItem(KEY, v); banner.remove(); };
    if(accept) accept.addEventListener("click", ()=>set("accepted"));
    if(reject) reject.addEventListener("click", ()=>set("rejected"));
  }catch(e){}
})();

// ---- Lead tracking events (GA4) ----
(function(){
  function fire(eventName, params){
    try{
      if(typeof gtag === "function"){
        gtag('event', eventName, params || {});
      }
    }catch(e){}
  }

  document.addEventListener("click", function(e){
    const a = e.target && e.target.closest ? e.target.closest("a[href^='tel:']") : null;
    if(a){
      fire('click_call', {link_url: a.getAttribute('href') || '', page_location: location.href});
    }
    const s = e.target && e.target.closest ? e.target.closest("a[href^='sms:']") : null;
    if(s){
      fire('click_sms', {link_url: s.getAttribute('href') || '', page_location: location.href});
    }
  }, true);

  document.addEventListener("submit", function(e){
    const form = e.target;
    if(form && form.matches && form.matches("form[data-track='lead_form']")){
      fire('lead_submitted', {page_location: location.href});
    }
  }, true);
})();
