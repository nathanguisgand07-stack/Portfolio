/* =====================================================================
   ✏️  ZONE À MODIFIER — tout ton contenu est ici, pas besoin de toucher
   au reste du code. Chaque texte a une version fr et une version en.
   ===================================================================== */

/* ---------- Textes fixes de l'interface ---------- */
const UI = {
  fr: {
    nav_about:"À propos", nav_skills:"Compétences", nav_path:"Parcours", nav_projects:"Projets", nav_contact:"Contact",
    hero_sub:'Étudiant en BUT Réseaux et Télécommunications spécialisé en <span class="text-white font-semibold">Cybersécurité</span>.',
    hero_cta:"Me contacter",
    about_title:"À propos de moi",
    about_text:"Passionné par l'informatique et particulièrement intéressé par la cybersécurité. Je suis motivé à développer mes compétences et à renforcer mon expérience professionnelle dans le domaine des réseaux.",
    profile_title:"Profil personnel",
    skills_title:"Compétences", path_title:"Parcours", projects_title:"Projets",
    projects_empty:"Aucun projet dans cette catégorie.",
    contact_title:"Contact",
    contact_text:"Je suis actuellement ouvert à de nouvelles opportunités de stage ou d'alternance dans le domaine du réseau et de la sécurité.",
    footer:"© 2025 Nathan Guisgand — Tous droits réservés.",
    all:"Tous", level:"Niveau"
  },
  en: {
    nav_about:"About", nav_skills:"Skills", nav_path:"Background", nav_projects:"Projects", nav_contact:"Contact",
    hero_sub:'Network & Telecommunications (BUT) student specialising in <span class="text-white font-semibold">Cybersecurity</span>.',
    hero_cta:"Contact me",
    about_title:"About me",
    about_text:"Passionate about IT and especially interested in cybersecurity. I'm motivated to develop my skills and strengthen my professional experience in networking.",
    profile_title:"Personal profile",
    skills_title:"Skills", path_title:"Background", projects_title:"Projects",
    projects_empty:"No projects in this category.",
    contact_title:"Contact",
    contact_text:"I'm currently open to internship or work-study opportunities in networking and security.",
    footer:"© 2025 Nathan Guisgand — All rights reserved.",
    all:"All", level:"Level"
  }
};

/* ---------- À propos ---------- */
const TRAITS = [
  { color:"text-blue-400",   title:{fr:"Persévérant",     en:"Persistent"},  sub:{fr:"Déterminé dans mes projets", en:"Determined in my projects"} },
  { color:"text-purple-400", title:{fr:"Esprit d'équipe", en:"Team player"}, sub:{fr:"Collaboratif et ouvert",     en:"Collaborative and open"} }
];
const PROFILE = [
  { label:{fr:"Qualités",en:"Strengths"}, value:{fr:"Autonome, Organisé", en:"Autonomous, Organised"} },
  { label:{fr:"Sports",en:"Sports"},      value:{fr:"Basket-ball (5 ans), Plongée (Niveau 1)", en:"Basketball (5 years), Scuba diving (Level 1)"} },
  { label:{fr:"Langues",en:"Languages"},  value:{fr:"Anglais (Bac), Espagnol (B1)", en:"English (Baccalauréat), Spanish (B1)"} }
];

/* ---------- Compétences ----------
   level = 0 à 100 → c'est la portion du cercle qui est remplie.
   cat   = clé de SKILL_CATS (sert au filtre).                       */
const SKILL_CATS = {
  dev:    {fr:"Développement", en:"Development"},
  reseau: {fr:"Réseaux",       en:"Networking"},
  secu:   {fr:"Sécurité",      en:"Security"}
};
const SKILLS = [
  { name:"Python",      icon:"fab fa-python",       level:50, cat:"dev",    color:"#60a5fa" },
  { name:"HTML / CSS",  icon:"fab fa-html5",        level:70, cat:"dev",    color:"#60a5fa" },
  { name:"JavaScript",        icon:"fab fa-js",                 level:25, cat:"dev",    color:"#facc15" },
  { name:{fr:"Systèmes & Réseaux",en:"Systems & Networks"}, icon:"fas fa-network-wired", level:45, cat:"reseau", color:"#a78bfa" },
  { name:{fr:"Config. serveurs",  en:"Server config"},      icon:"fas fa-server",        level:40, cat:"reseau", color:"#a78bfa" },
  { name:{fr:"Fondamentaux cyber",en:"Cyber fundamentals"}, icon:"fas fa-shield", level:45, cat:"secu",  color:"#4ade80" },
  { name:"MOOC ANSSI (2025)", icon:"fas fa-certificate", level:100, cat:"secu", color:"#4ade80" }
  /* ➕ Copie une ligne pour ajouter une compétence */
];

/* ---------- Parcours ----------
   type = "exp" (expérience) ou "edu" (éducation)                    */
const PATH = [
  { type:"edu", date:{fr:"2026 — Actuel",en:"2026 — Present"}, color:"#60a5fa",
    title:{fr:"BUT Réseaux et Télécommunications",en:"BUT Networks & Telecommunications"},
    place:{fr:"IUT de Béziers",en:"IUT of Béziers"}, desc:{fr:"",en:""} },
  { type:"exp", date:{fr:"Juillet 2025",en:"July 2025"}, color:"#a78bfa",
    title:{fr:"Service au comptoir",en:"Counter service"},
    place:{fr:"Boulangerie Ange, Sisteron",en:"Boulangerie Ange, Sisteron"}, desc:{fr:"",en:""} },
  { type:"edu", date:{fr:"2024 — 2025",en:"2024 — 2025"}, color:"#6b7280",
    title:{fr:"Baccalauréat Général",en:"General Baccalauréat"},
    place:{fr:"Options Mathématiques et NSI — École Emmanuel D'Alzon, Nîmes",en:"Maths and Computer Science (NSI) — École Emmanuel D'Alzon, Nîmes"}, desc:{fr:"",en:""} },
  { type:"exp", date:{fr:"Novembre 2022",en:"November 2022"}, color:"#6b7280",
    title:{fr:"Stage d'observation",en:"Work-experience placement"},
    place:{fr:"Ordisys, Nîmes (2 semaines)",en:"Ordisys, Nîmes (2 weeks)"}, desc:{fr:"",en:""} }
];

/* ---------- Projets ----------
   Pour ajouter un projet : copie le modèle vide en bas, remplis-le.
   Un projet dont le titre est vide n'est PAS affiché.
   cat   = clés de PROJECT_CATS (filtres)
   links = boutons optionnels : { label:"PDF", url:"fichier.pdf" }     */
const PROJECT_CATS = {
  reseau: {fr:"Réseaux",     en:"Networking"},
  secu:   {fr:"Cybersécurité",en:"Cybersecurity"},
  dev:    {fr:"Développement",en:"Development"},
  ecole:  {fr:"École",       en:"School"},
  perso:  {fr:"Perso",       en:"Personal"}
};
const PROJECTS = [
  { title:{fr:"Ce portfolio",en:"This portfolio"},
    date:{fr:"2026",en:"2026"}, role:{fr:"Auteur",en:"Author"},
    desc:{fr:"Site personnel en HTML, Tailwind CSS et JavaScript, bilingue, avec contenu éditable depuis un seul bloc de données.",
          en:"Personal website in HTML, Tailwind CSS and JavaScript, bilingual, with content editable from a single data block."},
    tags:["HTML","Tailwind","JS"], cat:["dev","perso"], links:[] },

  { title:{fr:"SAE 103 — Certification du réseau d'une maison d'hôte",en:"SAE 103 — Copper network certification for a guesthouse"},
    date:{fr:"2026",en:"2026"}, role:{fr:"Technicien certification — binôme",en:"Certification technician — pair work"},
    desc:{fr:"Mission réalisée pour un client fictif (maison d'hôte « Chez Tata Jacqueline »), au sein d'une entreprise fictive, R'n T Solution : certification du câblage cuivre avec un certificateur professionnel Fluke DSX-602. Prise en main de l'appareil (tutoriel pour les futurs stagiaires), analyse des rapports de test (NEXT, RL, IL, longueur, marges…), localisation des liaisons RG/SR sur le plan du bâtiment, puis certification de câbles réels. Mesures reproduites en laboratoire (oscilloscope, générateur, multimètre) et comparées à celles du certificateur. Livrables : un rapport pour le client (conformité et recommandations) et un rapport technique interne (tutoriel, glossaire, analyse approfondie).",
          en:"Assignment for a fictional client (the guesthouse « Chez Tata Jacqueline ») within a fictional company, R'n T Solution: certification of the copper cabling using a professional Fluke DSX-602 certifier. Learned to operate the device (tutorial for future interns), analysed test reports (NEXT, RL, IL, length, margins…), located the links on the building plan (main/sub distribution frame), then certified real cables. Measurements reproduced in the lab (oscilloscope, generator, multimeter) and compared with the certifier's results. Deliverables: a client report (compliance and recommendations) and an internal technical report (tutorial, glossary, in-depth analysis)."},
    tags:["Fluke DSX-602","Câblage cuivre","Certification","NEXT / RL / IL","Rapport technique"], cat:["reseau","ecole"], links:[] },

  { title:{fr:"SAE 105 — Traitement de données (parkings et vélos de Montpellier)",en:"SAE 105 — Data processing (Montpellier car parks and bikes)"},
    date:{fr:"2026 — En cours",en:"2026 — Ongoing"}, role:{fr:"Analyste de données — binôme",en:"Data analyst — pair work"},
    desc:{fr:"Étude pour la mairie de Montpellier (cas fictif) : taux d'occupation des parkings voiture et vélo, périodes de saturation, jours et mois d'affluence, et lien entre l'usage de la voiture et celui des vélos. Projet en cours, actuellement en phase de collecte : un script Python interroge régulièrement l'API open data de la ville (parkings et stations vélo) et enregistre chaque relevé en JSON. Prochaines étapes : analyse, graphiques, puis synthèse sous forme de page web ou de notebook publié sur GitHub.",
          en:"Study for the city of Montpellier (fictional case): occupancy rates of car and bike parks, saturation periods, busiest days and months, and the link between car use and bike use. Ongoing project, currently in the data-collection phase: a Python script regularly queries the city's open data API (car parks and bike stations) and saves each snapshot as JSON. Next steps: analysis, charts, then a summary as a web page or notebook published on GitHub."},
    tags:["Python","API open data","JSON","Analyse de données","GitHub"], cat:["dev","ecole"], links:[] },

  /* ⬇️ MODÈLE VIDE — copie-le, colle-le au-dessus de cette ligne et remplis-le */
  { title:{fr:"",en:""}, date:{fr:"",en:""}, role:{fr:"",en:""},
    desc:{fr:"",en:""}, tags:[], cat:[], links:[] }
];

/* =====================================================================
   FIN DE LA ZONE À MODIFIER — le code ci-dessous construit la page.
   ===================================================================== */

let lang = 'fr', skillF = 'all', pathF = 'all', projF = 'all';
try { const s = localStorage.getItem('lang'); if (s === 'fr' || s === 'en') lang = s; } catch(e){}
const $ = id => document.getElementById(id);
const tr = v => (v && typeof v === 'object') ? (v[lang] ?? v.fr ?? '') : (v ?? '');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function chips(el, cats, current, setter, withAll=true){
  const items = (withAll ? [['all', UI[lang].all]] : []).concat(Object.entries(cats).map(([k,v]) => [k, tr(v)]));
  el.innerHTML = items.map(([k,l]) =>
    `<button class="chip ${k===current?'active':''}" data-k="${k}">${esc(l)}</button>`).join('');
  el.querySelectorAll('button').forEach(b => b.onclick = () => { setter(b.dataset.k); render(); });
}

function renderSkills(animate){
  const C = 2*Math.PI*38;
  chips($('skill-filters'), SKILL_CATS, skillF, v => skillF = v);
  const list = SKILLS.filter(s => skillF==='all' || s.cat===skillF);
  $('skills').innerHTML = list.map(s => `
    <div class="glass rounded-2xl p-5 flex flex-col items-center text-center" title="${UI[lang].level} ${s.level}%">
      <div class="relative w-24 h-24">
        <svg viewBox="0 0 90 90" class="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="6"/>
          <circle class="ring-fg" cx="45" cy="45" r="38" fill="none" stroke="${s.color}" stroke-width="6" stroke-linecap="round"
                  stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C*(1-s.level/100)}"/>
        </svg>
        <i class="${s.icon} absolute inset-0 flex items-center justify-center text-2xl" style="color:${s.color}"></i>
      </div>
      <p class="font-semibold mt-3 text-sm">${esc(tr(s.name))}</p>
      <p class="text-xs text-gray-500">${s.level}%</p>
    </div>`).join('');
  requestAnimationFrame(() => requestAnimationFrame(() =>
    document.querySelectorAll('.ring-fg').forEach(c => c.style.strokeDashoffset = c.dataset.off)));
}

function renderPath(){
  chips($('path-filters'), {exp:{fr:"Expérience",en:"Experience"}, edu:{fr:"Éducation",en:"Education"}}, pathF, v => pathF = v);
  $('path').innerHTML = PATH.filter(p => pathF==='all' || p.type===pathF).map(p => `
    <div class="relative pl-8 border-l border-gray-800">
      <div class="absolute -left-1.5 top-0 w-3 h-3 rounded-full" style="background:${p.color}"></div>
      <p class="text-sm mb-1" style="color:${p.color==='#6b7280'?'#9ca3af':p.color}">${esc(tr(p.date))}
        <i class="${p.type==='edu'?'fas fa-graduation-cap':'fas fa-briefcase'} ml-2 text-xs opacity-60"></i></p>
      <h3 class="text-xl font-bold text-white">${esc(tr(p.title))}</h3>
      <p class="text-gray-500">${esc(tr(p.place))}</p>
      ${tr(p.desc) ? `<p class="text-gray-400 text-sm mt-2">${esc(tr(p.desc))}</p>` : ''}
    </div>`).join('');
}

function renderProjects(){
  chips($('project-filters'), PROJECT_CATS, projF, v => projF = v);
  const list = PROJECTS.filter(p => tr(p.title) && (projF==='all' || (p.cat||[]).includes(projF)));
  $('projects-empty').classList.toggle('hide', list.length>0);
  $('projects').innerHTML = list.map(p => `
    <article class="glass rounded-2xl p-6 flex flex-col">
      <div class="flex justify-between items-start gap-3 mb-1">
        <h3 class="text-lg font-bold">${esc(tr(p.title))}</h3>
        <span class="text-xs text-gray-500 whitespace-nowrap">${esc(tr(p.date))}</span>
      </div>
      ${tr(p.role) ? `<p class="text-xs text-blue-400 mb-3">${esc(tr(p.role))}</p>` : ''}
      <p class="text-sm text-gray-400 leading-relaxed flex-1">${esc(tr(p.desc))}</p>
      <div class="flex flex-wrap gap-2 mt-4">${(p.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
      ${(p.links||[]).length ? `<div class="flex gap-3 mt-4">${p.links.map(l =>
        `<a href="${esc(l.url)}" target="_blank" rel="noopener" class="text-xs font-bold glass px-3 py-1.5 rounded-lg hover:text-blue-400 transition">${esc(tr(l.label))}</a>`).join('')}</div>` : ''}
    </article>`).join('');
}

function renderStatic(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = UI[lang][e.dataset.i18n]);
  document.querySelectorAll('[data-i18n-html]').forEach(e => e.innerHTML = UI[lang][e.dataset.i18nHtml]);
  $('traits').innerHTML = TRAITS.map(t => `<div class="glass p-4 rounded-xl"><p class="${t.color} font-bold text-lg">${esc(tr(t.title))}</p><p class="text-xs">${esc(tr(t.sub))}</p></div>`).join('');
  $('profile').innerHTML = PROFILE.map(p => `<li><span class="text-gray-500">${esc(tr(p.label))} :</span> ${esc(tr(p.value))}</li>`).join('');
  ['fr','en'].forEach(l => $('lang-'+l).className = 'px-3 py-1 rounded-full ' + (l===lang ? 'bg-blue-600 text-white' : 'text-gray-400'));
}

function render(){ renderStatic(); renderSkills(); renderPath(); renderProjects(); }
function setLang(l){ lang = l; try{ localStorage.setItem('lang', l); }catch(e){} render(); }
render();
