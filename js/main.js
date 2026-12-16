// 1. Dictionnaire FR / EN / MG
const translations = {
  fr: {
    brand_sub: "Freelance IT & Digital",
    nav_home: "Accueil",
    nav_services: "Services",
    nav_projects: "Projets",
    nav_background: "Parcours",
    nav_contact: "Contact",
    nav_cta: "Devis",
    hero_pill: "Toamasina, Madagascar · Télétravail & Sur site",
    hero_title: "Développeur Web, Support Applicatif & Community Manager",
    hero_lead: "Titulaire d'une Licence en Informatique et en cours de Master. J'accompagne les entreprises, startups et marques dans la création d'applications web fiables, la résolution rapide d'incidents techniques et l'animation de communautés engagées en français, anglais et malagasy.",
    badge_lang: "Trilingue (FR · EN · MG)",
    badge_permit: "Permis A & B",
    badge_reactive: "Réactif & Autonome",
    cta_contact: "Discuter de votre projet",
    cta_cv: "Télécharger mon CV",
    profile_role: "Développeur Web · Support · Community Manager",
    stat_edu_lbl: "Formation :",
    stat_edu_val: "Licence & Master Info",
    stat_loc_lbl: "Basé à :",
    stat_loc_val: "Toamasina, Madagascar",
    stat_avail_lbl: "Disponibilité :",
    stat_avail_val: "Immédiate",
    srv_title: "Mes Services Freelance",
    srv_sub: "Trois expertises complémentaires pour développer, sécuriser et animer vos projets numériques.",
    srv1_title: "Développement & Maintenance Web",
    srv1_desc: "Conception d'applications web sur mesure, optimisation de code, correction de bugs et maintenance corrective ou évolutive.",
    srv2_title: "Support Applicatif & Assistance",
    srv2_desc: "Analyse et diagnostic précis de dysfonctionnements, résolution d'incidents logiciels/systèmes et assistance aux utilisateurs.",
    srv3_title: "Community Management & Modération",
    srv3_desc: "Animation de communautés, modération, création de contenus, engagement client et support utilisateur en français, anglais et malagasy.",
    prj_title: "Projets & Réalisations",
    prj_sub: "Sélection de projets de développement et d'accompagnement digital.",
    flt_all: "Tous",
    flt_web: "Développement Web",
    flt_data: "Data / IA",
    flt_cm: "Community & Support",
    cat_web: "Développement Web",
    cat_data: "Projet de Mémoire",
    cat_cm: "Community & Support",
    prj1_desc: "Plateforme de publicité et d'annonces en ligne réalisée en Python.",
    prj2_title: "Plateforme de vidéo en ligne",
    prj2_desc: "Conception et développement d'une plateforme dédiée à la diffusion de vidéos en ligne.",
    prj3_title: "Système de recommandation",
    prj3_desc: "Conception d'un système de recommandation de contenus développé en Python dans le cadre du mémoire.",
    prj4_title: "Animation & Support Utilisateurs",
    prj4_desc: "Modération, animation de communauté, accompagnement utilisateurs et résolution d'incidents multilingues.",
    bg_title: "Parcours & Compétences",
    bg_sub: "Expériences professionnelles, formation universitaire et compétences techniques.",
    exp_title: "Expériences & Formation",
    exp1_role: "Développeur Web — DNA Web Hosting",
    exp1_desc: "Conception et développement d'applications sur mesure, optimisation du code, estimation des délais, maintenance corrective et évolutive.",
    exp2_role: "Stagiaire informaticien — L'AMI INFORMATIQUE",
    exp2_desc: "Diagnostic et résolution des incidents sur logiciels et systèmes, installation et mise à jour de logiciels, assistance aux utilisateurs.",
    edu1_date: "Présent",
    edu1_title: "Master en Informatique — Université de Toamasina",
    edu2_title: "Licence en Informatique Académique — Université de Toamasina",
    edu3_title: "Baccalauréat série D — Lycée d'Enseignement Général, Fénérive Est",
    skl_title: "Compétences, Langues & Intérêts",
    skl_dev_lbl: "Développement & Langages",
    skl_sup_lbl: "Support Applicatif & Environnements",
    skl_sup_val: "Assistance utilisateurs, analyse et diagnostic de bugs, résolution d'incidents, maintenance, Windows, macOS, Android, Microsoft Office, installation et configuration de postes/logiciels.",
    skl_lng_lbl: "Langues & Qualités",
    skl_lng_val: "Malagasy (langue maternelle), Français (courant), Anglais (courant). Autonomie, réactivité, adaptation, rigueur, bon relationnel.",
    skl_int_lbl: "Centres d'intérêt",
    skl_int_val: "Football (équipe nationale AS3A et équipe universitaire), Volley-ball.",
    cnt_title: "Contact",
    cnt_sub: "Disponible pour vos missions de développement web, support applicatif et community management.",
    cnt_direct: "Coordonnées",
    cnt_tel: "Tél. :",
    cnt_loc: "Adresse :",
    frm_name: "Nom complet",
    frm_srv: "Service",
    frm_msg: "Message",
    frm_btn: "Envoyer"
  },
  en: {
    brand_sub: "Freelance IT & Digital",
    nav_home: "Home",
    nav_services: "Services",
    nav_projects: "Projects",
    nav_background: "Background",
    nav_contact: "Contact",
    nav_cta: "Quote",
    hero_pill: "Toamasina, Madagascar · Remote & On-site",
    hero_title: "Web Developer, Application Support & Community Manager",
    hero_lead: "Computer Science Bachelor's graduate and current Master's student. I help businesses, startups, and brands build reliable web applications, resolve technical issues fast, and grow engaged communities in French, English, and Malagasy.",
    badge_lang: "Trilingual (FR · EN · MG)",
    badge_permit: "Driving Licenses A & B",
    badge_reactive: "Responsive & Autonomous",
    cta_contact: "Discuss your project",
    cta_cv: "Download CV",
    profile_role: "Web Developer · Support · Community Manager",
    stat_edu_lbl: "Education:",
    stat_edu_val: "B.Sc. & M.Sc. CS",
    stat_loc_lbl: "Based in:",
    stat_loc_val: "Toamasina, Madagascar",
    stat_avail_lbl: "Availability:",
    stat_avail_val: "Immediate",
    srv_title: "Freelance Services",
    srv_sub: "Three complementary skill sets to build, maintain, and engage around your digital products.",
    srv1_title: "Web Development & Maintenance",
    srv1_desc: "Custom web application development, code optimization, bug fixing, and corrective or evolutionary maintenance.",
    srv2_title: "Application Support & Assistance",
    srv2_desc: "Malfunction analysis and diagnostics, software/system incident resolution, and user assistance.",
    srv3_title: "Community Management & Moderation",
    srv3_desc: "Community engagement, moderation, content creation, client interaction, and multilingual support in French, English, and Malagasy.",
    prj_title: "Projects & Work",
    prj_sub: "Selected development and digital support projects.",
    flt_all: "All",
    flt_web: "Web Development",
    flt_data: "Data / AI",
    flt_cm: "Community & Support",
    cat_web: "Web Development",
    cat_data: "Thesis Project",
    cat_cm: "Community & Support",
    prj1_desc: "Online advertising and classifieds platform built with Python.",
    prj2_title: "Online Video Platform",
    prj2_desc: "Design and development of an online video streaming platform.",
    prj3_title: "Recommendation System",
    prj3_desc: "Content recommendation system built in Python as a thesis project.",
    prj4_title: "Community & User Support",
    prj4_desc: "Moderation, community engagement, user guidance, and multilingual issue resolution.",
    bg_title: "Background & Skills",
    bg_sub: "Work experience, academic background, and technical skills.",
    exp_title: "Experience & Education",
    exp1_role: "Web Developer — DNA Web Hosting",
    exp1_desc: "Custom application design and development, code optimization, timeline estimation, corrective and evolutionary maintenance.",
    exp2_role: "IT Intern — L'AMI INFORMATIQUE",
    exp2_desc: "Software and system incident diagnosis and resolution, software installation/updates, user assistance.",
    edu1_date: "Present",
    edu1_title: "Master's in Computer Science — University of Toamasina",
    edu2_title: "Bachelor's in Academic Computer Science — University of Toamasina",
    edu3_title: "Baccalauréat Series D — Lycée d'Enseignement Général, Fénérive Est",
    skl_title: "Skills, Languages & Interests",
    skl_dev_lbl: "Development & Languages",
    skl_sup_lbl: "Application Support & Environments",
    skl_sup_val: "User support, bug analysis and diagnostics, incident resolution, maintenance, Windows, macOS, Android, Microsoft Office, workstation/software setup.",
    skl_lng_lbl: "Languages & Soft Skills",
    skl_lng_val: "Malagasy (native), French (fluent), English (fluent). Autonomy, responsiveness, adaptability, rigor, strong interpersonal skills.",
    skl_int_lbl: "Interests",
    skl_int_val: "Football (AS3A national team & university team), Volleyball.",
    cnt_title: "Contact",
    cnt_sub: "Available for web development, application support, and community management.",
    cnt_direct: "Contact Details",
    cnt_tel: "Phone:",
    cnt_loc: "Location:",
    frm_name: "Full name",
    frm_srv: "Service",
    frm_msg: "Message",
    frm_btn: "Send"
  },
  mg: {
    brand_sub: "Freelance IT & Digital",
    nav_home: "Fandraisana",
    nav_services: "Tolotra",
    nav_projects: "Tetikasa",
    nav_background: "Parcours",
    nav_contact: "Fifandraisana",
    nav_cta: "Devis",
    hero_pill: "Toamasina, Madagascar · Miasa lavitra & Mivantana",
    hero_title: "Développeur Web, Support Applicatif & Community Manager",
    hero_lead: "Manana Licence en Informatique ary manohy Master. Manampy orinasa, startups ary marika amin'ny famoronana tranonkala/application matotra, famahana olana ara-teknika haingana, ary fitantanana vondrom-piarahamonina amin'ny teny Frantsay, Anglisy, sy Malagasy.",
    badge_lang: "Teny 3 (FR · EN · MG)",
    badge_permit: "Permis A & B",
    badge_reactive: "Haingana & Mahaleo tena",
    cta_contact: "Hiresaka tetikasa",
    cta_cv: "Haka ny CV (PDF)",
    profile_role: "Développeur Web · Support · Community Manager",
    stat_edu_lbl: "Fianarana :",
    stat_edu_val: "Licence & Master Info",
    stat_loc_lbl: "Toerana :",
    stat_loc_val: "Toamasina, Madagascar",
    stat_avail_lbl: "Fahafahana :",
    stat_avail_val: "Vonona avy hatrany",
    srv_title: "Tolotra Freelance",
    srv_sub: "Fahaizana telo mifameno hanampiana ny tetikasanao nomerika.",
    srv1_title: "Développement & Maintenance Web",
    srv1_desc: "Famoronana application web, fanatsarana kaody, fanitsiana bugs, ary fikojakojana tetikasa.",
    srv2_title: "Support Applicatif & Assistance",
    srv2_desc: "Famakafakana sy fitadiavana ny antony mahatonga ny olana, famahana tranga ara-lozisialy/rafitra, ary fanampiana mpampiasa.",
    srv3_title: "Community Management & Modération",
    srv3_desc: "Fanentanana communauté, modération, famoronana votoaty, fifandraisana amin'ny mpanjifa amin'ny teny FR, EN, ary MG.",
    prj_title: "Tetikasa & Zava-bita",
    prj_sub: "Tetikasa natao sy traikefa nomerika.",
    flt_all: "Rehetra",
    flt_web: "Développement Web",
    flt_data: "Data / IA",
    flt_cm: "Community & Support",
    cat_web: "Développement Web",
    cat_data: "Tetikasa Mémoire",
    cat_cm: "Community & Support",
    prj1_desc: "Plateforme dokam-barotra sy filazana an-tserasera natao tamin'ny Python.",
    prj2_title: "Plateforme vidéo an-tserasera",
    prj2_desc: "Famolavolana sy fampandrosoana plateforme fandefasana vidéo an-tserasera.",
    prj3_title: "Système de recommandation",
    prj3_desc: "Système de recommandation natao tamin'ny Python (Tetikasa Mémoire).",
    prj4_title: "Animation & Support Utilisateurs",
    prj4_desc: "Modération, fanentanana communauté, fanohanana mpampiasa sy famahana olana amin'ny fiteny samihafa.",
    bg_title: "Parcours & Fahaiza-manao",
    bg_sub: "Traikefa matihanina, fianarana, ary fahaizana ara-teknika.",
    exp_title: "Traikefa & Fianarana",
    exp1_role: "Développeur Web — DNA Web Hosting",
    exp1_desc: "Famolavolana sy fampandrosoana application, fanatsarana kaody, tombana fe-potoana, maintenance.",
    exp2_role: "Stagiaire informaticien — L'AMI INFORMATIQUE",
    exp2_desc: "Famahana olana ara-lozisialy/rafitra, fametrahana sy fanavaozana logiciel, fanampiana mpampiasa.",
    edu1_date: "Mandeha ankehitriny",
    edu1_title: "Master en Informatique — Université de Toamasina",
    edu2_title: "Licence en Informatique Académique — Université de Toamasina",
    edu3_title: "Baccalauréat série D — Lycée d'Enseignement Général, Fénérive Est",
    skl_title: "Fahaiza-manao, Fiteny & Fialamboly",
    skl_dev_lbl: "Développement & Fiteny programmation",
    skl_sup_lbl: "Support Applicatif & Environnements",
    skl_sup_val: "Fanampiana mpampiasa, fitiliana bugs, famahana olana, maintenance, Windows, macOS, Android, Microsoft Office, fametrahana logiciel/poste.",
    skl_lng_lbl: "Fiteny & Toetra",
    skl_lng_val: "Malagasy (teny nibeazana), Frantsay (mahay tsara), Anglisy (mahay tsara). Fahaleovantena, fahakingana, fahamalinana, fifandraisana tsara.",
    skl_int_lbl: "Fialamboly",
    skl_int_val: "Football (ekipa nasionaly AS3A sy ekipa oniversite), Volley-ball.",
    cnt_title: "Fifandraisana",
    cnt_sub: "Vonona amin'ny asa développement web, support applicatif, sy community management.",
    cnt_direct: "Antsipiriany",
    cnt_tel: "Finday :",
    cnt_loc: "Toerana :",
    frm_name: "Anarana feno",
    frm_srv: "Tolotra",
    frm_msg: "Hafatra",
    frm_btn: "Alefaso"
  }
};

// 2. Fanovana fiteny (FR / EN / MG)
const langButtons = document.querySelectorAll(".lang-btn");

function setLanguage(lang) {
  const dict = translations[lang] || translations.fr;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setLanguage(btn.getAttribute("data-lang"));
  });
});

// 3. Sivana tetikasa
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");
    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      card.style.display = filter === "all" || category === filter ? "block" : "none";
    });
  });
});

// 4. Formulaire contact (E-mail & WhatsApp)
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");

function buildMessageText() {
  const name = contactForm.name.value.trim() || "Non renseigné";
  const email = contactForm.email.value.trim() || "Non renseigné";
  const service = contactForm.service.value;
  const message = contactForm.message.value.trim() || "Bonjour Serginot, je souhaite avoir plus d'informations.";
  return { name, email, service, message };
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, email, service, message } = buildMessageText();

    const subject = encodeURIComponent(`[Portfolio] ${service} - ${name}`);
    const body = encodeURIComponent(
      `Nom : ${name}\nE-mail : ${email}\nService : ${service}\n\nMessage :\n${message}`
    );

    formFeedback.textContent = "Ouverture de votre messagerie e-mail...";
    window.location.href = `mailto:esperanceserginot223@gmail.com?subject=${subject}&body=${body}`;
  });
}

if (sendWhatsappBtn && contactForm) {
  sendWhatsappBtn.addEventListener("click", () => {
    const { name, email, service, message } = buildMessageText();
    const text = encodeURIComponent(
      `Bonjour Serginot,\nNom : ${name}\nE-mail : ${email}\nService : ${service}\nMessage : ${message}`
    );

    formFeedback.textContent = "Ouverture de WhatsApp...";
    window.open(`https://wa.me/261344012481?text=${text}`, "_blank", "noopener,noreferrer");
  });
}