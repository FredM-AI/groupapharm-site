(() => {
  "use strict";
  const cfg = window.GROUPAPHARM_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Année du pied de page */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* Téléphone (affiché seulement s'il est renseigné) */
  if (cfg.phone) {
    const tel = "tel:" + cfg.phone.replace(/[^\d+]/g, "");
    const way = $(".phone-way"), link = $(".phone-link"), call = $(".dock-call");
    if (way && link) { link.href = tel; link.textContent = cfg.phone; way.hidden = false; }
    if (call) { call.href = tel; call.hidden = false; }
    $$("[data-todo]").filter(el => /téléphone/i.test(el.textContent)).forEach(el => el.remove());
  }

  /* Barre de progression */
  const bar = $(".progress");
  let ticking = false;
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--p", max > 0 ? Math.min(1, scrollY / max) : 0);
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(progress); } }, { passive: true });
  progress();

  /* Menu mobile */
  const btn = $(".menu-btn"), menu = $("#menu");
  const setMenu = open => {
    btn.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    if (open) $("a", menu).focus();
  };
  btn.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); btn.focus(); }
  });
  matchMedia("(min-width:1081px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

  /* Rayon actif dans la navigation */
  const links = $$(".nav a");
  const sections = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.getAttribute("href") === "#" + en.target.id
          ? a.setAttribute("aria-current", "true")
          : a.removeAttribute("aria-current"));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => io.observe(s));
    const hero = $(".hero");
    if (hero) io.observe(hero); /* en haut de page : aucun rayon actif */

    /* Masquer la barre d'action mobile quand le formulaire est visible */
    const dock = $(".dock"), contact = $("#contact");
    if (dock && contact) {
      new IntersectionObserver(([en]) => dock.toggleAttribute("data-hidden", en.isIntersecting), { threshold: 0.15 }).observe(contact);
    }
  }

  /* Gamme Doliderm */
  const products = [
    ["Aqua Minéral", "#39B4C8", "aqua-mineral"],
    ["Nectar de Figue", "#A03428", "nectar-de-figue"],
    ["Verveine Fraîche", "#2E9E5A", "verveine-fraiche"],
    ["Thé Blanc", "#8A7260", "the-blanc"],
    ["Fleur de Monoï", "#D4880C", "fleur-de-monoi"],
    ["Aloe Glacé", "#28A870", "aloe-glace"],
    ["Crème de Coton", "#C8A0A8", "creme-de-coton"],
    ["Fleur d'Oranger", "#E07820", "fleur-d-oranger"],
    ["Elixir d'Argan", "#7A4010", "elixir-d-argan"],
    ["Pêche Blanche", "#E89060", "peche-blanche"],
    ["Fleur de Cerisier", "#D870A0", "fleur-de-cerisier", true]
  ];
  const list = $("#bottles");
  if (list) {
    list.innerHTML = products.map(([name, tone, file, isNew], i) => `
      <li class="bottle" style="--tone:${tone}">
        <div class="bottle-img">
          <img src="assets/img/produit-${file}.webp" alt="Gel douche Doliderm ${name}" loading="lazy" decoding="async">
          ${isNew ? '<span class="new">Nouveau</span>' : ""}
        </div>
        <div class="bottle-label"><small>N° ${String(i + 1).padStart(2, "0")}</small><span>${name}</span></div>
      </li>`).join("");
  }

  /* Intérêt Prime pré-coché depuis les offres */
  const form = $("#contact-form");
  $$("[data-interest]").forEach(a => a.addEventListener("click", () => {
    const box = form && form.elements.prime;
    if (box) box.checked = a.dataset.interest === "prime";
  }));

  /* Formulaire */
  if (!form) return;
  const status = $(".form-status", form);
  const submit = $("button[type=submit]", form);
  const messages = {
    valueMissing: "Ce champ est nécessaire pour vous recontacter.",
    typeMismatch: "Vérifiez l'adresse e-mail, par exemple nom@pharmacie.fr."
  };
  const showError = field => {
    let err = field.parentElement.querySelector(".err");
    if (field.validity.valid) {
      field.removeAttribute("aria-invalid");
      if (err) err.remove();
      return true;
    }
    field.setAttribute("aria-invalid", "true");
    if (!err) {
      err = document.createElement("span");
      err.className = "err";
      err.id = "err-" + field.name;
      field.after(err);
      field.setAttribute("aria-describedby", err.id);
    }
    err.textContent = field.validity.valueMissing ? messages.valueMissing : messages.typeMismatch;
    return false;
  };
  $$("input[required]", form).forEach(f => f.addEventListener("blur", () => f.value && showError(f)));
  $$("input[required]", form).forEach(f => f.addEventListener("input", () => f.hasAttribute("aria-invalid") && showError(f)));

  const labels = { prenom: "Prénom", nom: "Nom", email: "E-mail", telephone: "Téléphone", pharmacie: "Pharmacie", message: "Message" };
  const mailtoFallback = data => {
    const body = Object.keys(labels).map(k => `${labels[k]} : ${data.get(k) || ""}`).join("\n") +
      (data.get("prime") ? "\nIntéressé par l'offre Prime : oui" : "");
    location.href = `mailto:${cfg.email || "gestion@groupapharm.fr"}?subject=${encodeURIComponent("Demande d'audit — " + (data.get("pharmacie") || ""))}&body=${encodeURIComponent(body)}`;
  };

  form.addEventListener("submit", async e => {
    e.preventDefault();
    status.className = "form-status";
    status.textContent = "";
    const fields = $$("input[required]", form);
    const ok = fields.map(showError).every(Boolean);
    if (!ok) { fields.find(f => !f.validity.valid).focus(); return; }
    if (form.elements.botcheck.checked) return;

    const data = new FormData(form);
    if (!cfg.web3formsKey) {
      status.textContent = "Votre messagerie va s'ouvrir avec la demande prête à envoyer.";
      mailtoFallback(data);
      return;
    }
    submit.setAttribute("aria-busy", "true");
    submit.disabled = true;
    const original = submit.textContent;
    submit.textContent = "Envoi en cours…";
    try {
      const payload = Object.fromEntries(data);
      payload.access_key = cfg.web3formsKey;
      payload.subject = "Demande d'audit Groupapharm — " + (payload.pharmacie || "");
      payload.from_name = "Site Groupapharm";
      payload.prime = payload.prime ? "oui" : "non";
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || res.status);
      form.reset();
      status.className = "form-status ok";
      status.textContent = "Merci, votre demande est bien envoyée. Nous vous rappelons rapidement.";
    } catch (err) {
      status.className = "form-status ko";
      status.innerHTML = `L'envoi n'a pas abouti. Réessayez, ou écrivez-nous directement à <a href="mailto:${cfg.email}">${cfg.email}</a>&nbsp;: vos informations sont toujours dans le formulaire.`;
    } finally {
      submit.textContent = original;
      submit.disabled = false;
      submit.removeAttribute("aria-busy");
    }
  });
})();
