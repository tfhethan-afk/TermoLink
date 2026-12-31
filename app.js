// TermBridge MVP — local-only description matching and multilingual comparison.
const state = {
  terms: [],
  currentLanguage: "en",
  translations: {},
  lastResults: []
};

const UI = {
  en: {
    heroTitle: 'From your words to <span>scientific knowledge.</span>',
    heroDescription: 'Describe a concept in your own words and discover the scientific terms that connect Arabic, French and English.',
    startSearching: 'Start searching <span aria-hidden="true">→</span>', exploreTerms: 'Explore terms',
    heroNote: 'A student-friendly prototype for discovering scientific vocabulary.',
    featureDescribe: 'Describe', featureDescribeText: 'Explain the concept naturally.',
    featureDiscover: 'Discover', featureDiscoverText: 'Find related scientific terms.',
    featureConnect: 'Connect', featureConnectText: 'Compare Arabic, French and English.',
    searchTitle: 'Describe your concept', searchSubtitle: 'Write what you understand. TermBridge will look for the closest descriptions in its local sample dictionary.',
    descriptionLabel: 'Your description', descriptionLanguage: 'Description language', subjectLabel: 'Subject',
    searchButton: 'Find matching terms <span aria-hidden="true">→</span>', clearButton: 'Clear', tryExample: 'Try an example:',
    searchTipTitle: 'Search tip', searchTipText: 'Describe what happens, what it affects, or what it is used for. You do not need to know the scientific term.',
    prototypeNoticeTitle: 'Prototype notice', prototypeNoticeText: 'Similarity is calculated locally using simple word matching. It is not a trained AI model and does not measure scientific correctness.',
    resultsEmptyTitle: 'Your results will appear here', resultsEmptyText: 'Enter a description above to explore matching scientific terms.',
    comparisonTitle: 'Compare scientific terms', comparisonSubtitle: 'Choose a concept to view its Arabic, French and English terminology side by side.',
    chooseTerm: 'Choose a term', comparisonHint: 'Select any term to update the comparison.',
    definitionHeading: 'Simplified descriptions', relatedLabel: 'Related concepts:', sourceTitle: 'Data sources & methodology',
    sourcesSubtitle: 'Understand where this sample vocabulary comes from and how the prototype works.',
    sampleTerms: 'Sample terms', languagesSupported: 'Languages supported', localOnly: 'Local', processingLabel: 'Browser-based processing',
    sourceTableTitle: 'Reference overview', sourceTableSubtitle: 'Suggested references for further validation.',
    sourceName: 'Source', sourceUse: 'Potential use', sourceLink: 'Website',
    wikidataUse: 'Multilingual labels and concept identifiers', iateUse: 'European multilingual terminology',
    unescoUse: 'Education, science and related vocabulary', openstaxUse: 'Open educational explanations and definitions',
    sourceFootnote: "These are suggested reference resources, not a claim that this prototype's 12 sample entries were imported or verified from them.",
    methodOneTitle: 'Local sample dictionary', methodOneText: 'The browser loads 12 example concepts from terms.json. Each entry contains labels and a simplified description in three languages.',
    methodTwoTitle: 'Simple similarity', methodTwoText: 'The prototype normalizes text, removes common words and compares overlapping keywords. The score is an experimental ranking signal only.',
    methodThreeTitle: 'Human review', methodThreeText: 'Students should verify definitions and translations with trusted textbooks, teachers and terminology references before relying on a result.',
    transparencyText: '<strong>Be transparent:</strong> this MVP uses a small illustrative dataset and a basic local matching algorithm. Similarity percentage is not model accuracy, confidence, or proof that a term is correct.',
    footerText: 'A student prototype for connecting scientific ideas across languages.',
    resultsTitle: 'Matching concepts', experimental: 'Experimental similarity', viewCompare: 'View comparison →',
    noResults: 'No close matches were found. Try a more detailed description or choose another subject.',
    noTerms: 'The local term dictionary could not be loaded. Please run this folder through a local web server and check terms.json.',
    scoreNote: 'Similarity is a simple keyword overlap score for demonstration. It is not an AI confidence score or scientific validation.'
  },
  fr: {
    heroTitle: 'De vos mots à la <span>connaissance scientifique.</span>',
    heroDescription: 'Décrivez un concept avec vos propres mots et découvrez les termes scientifiques en arabe, français et anglais.',
    startSearching: 'Commencer la recherche <span aria-hidden="true">→</span>', exploreTerms: 'Explorer les termes',
    heroNote: 'Un prototype pédagogique pour découvrir le vocabulaire scientifique.',
    featureDescribe: 'Décrire', featureDescribeText: 'Expliquez le concept naturellement.',
    featureDiscover: 'Découvrir', featureDiscoverText: 'Trouvez des termes scientifiques liés.',
    featureConnect: 'Relier', featureConnectText: 'Comparez l’arabe, le français et l’anglais.',
    searchTitle: 'Décrivez votre concept', searchSubtitle: 'Écrivez ce que vous comprenez. TermBridge cherchera les descriptions les plus proches dans son dictionnaire local.',
    descriptionLabel: 'Votre description', descriptionLanguage: 'Langue de description', subjectLabel: 'Matière',
    searchButton: 'Trouver des termes <span aria-hidden="true">→</span>', clearButton: 'Effacer', tryExample: 'Essayez un exemple :',
    searchTipTitle: 'Conseil de recherche', searchTipText: 'Décrivez le phénomène, ses effets ou son utilité. Vous n’avez pas besoin de connaître le terme scientifique.',
    prototypeNoticeTitle: 'Note sur le prototype', prototypeNoticeText: 'La similarité est calculée localement par comparaison de mots. Il ne s’agit pas d’un modèle d’IA entraîné et cela ne mesure pas l’exactitude scientifique.',
    resultsEmptyTitle: 'Vos résultats apparaîtront ici', resultsEmptyText: 'Saisissez une description ci-dessus pour découvrir des termes scientifiques.',
    comparisonTitle: 'Comparer les termes scientifiques', comparisonSubtitle: 'Choisissez un concept pour afficher les termes en arabe, français et anglais.',
    chooseTerm: 'Choisir un terme', comparisonHint: 'Sélectionnez un terme pour actualiser la comparaison.',
    definitionHeading: 'Descriptions simplifiées', relatedLabel: 'Concepts associés :', sourceTitle: 'Sources de données et méthode',
    sourcesSubtitle: 'Découvrez les références proposées et le fonctionnement du prototype.',
    sampleTerms: 'Termes exemples', languagesSupported: 'Langues disponibles', localOnly: 'Local', processingLabel: 'Traitement dans le navigateur',
    sourceTableTitle: 'Aperçu des références', sourceTableSubtitle: 'Ressources suggérées pour une validation complémentaire.',
    sourceName: 'Source', sourceUse: 'Utilisation possible', sourceLink: 'Site web',
    wikidataUse: 'Libellés multilingues et identifiants de concepts', iateUse: 'Terminologie multilingue européenne',
    unescoUse: 'Vocabulaire lié à l’éducation et aux sciences', openstaxUse: 'Explications et définitions éducatives ouvertes',
    sourceFootnote: "Ces ressources sont des références suggérées. Cela ne signifie pas que les 12 entrées de ce prototype en proviennent ou ont été vérifiées auprès d'elles.",
    methodOneTitle: 'Dictionnaire local', methodOneText: 'Le navigateur charge 12 concepts exemples depuis terms.json. Chaque entrée contient des termes et une description simplifiée dans trois langues.',
    methodTwoTitle: 'Similarité simple', methodTwoText: 'Le prototype normalise le texte, retire des mots fréquents et compare les mots-clés communs. Le score sert uniquement au classement expérimental.',
    methodThreeTitle: 'Vérification humaine', methodThreeText: 'Les élèves doivent vérifier les définitions et traductions avec des manuels, des enseignants et des références terminologiques fiables.',
    transparencyText: '<strong>Transparence :</strong> ce MVP utilise un petit jeu de données illustratif et un algorithme local simple. Le pourcentage de similarité n’est ni une précision de modèle, ni une confiance, ni une preuve de validité.',
    footerText: 'Un prototype étudiant pour relier les idées scientifiques entre les langues.',
    resultsTitle: 'Concepts correspondants', experimental: 'Similarité expérimentale', viewCompare: 'Comparer →',
    noResults: 'Aucun résultat proche. Essayez une description plus détaillée ou une autre matière.',
    noTerms: 'Le dictionnaire local est introuvable. Lancez le dossier avec un serveur local et vérifiez terms.json.',
    scoreNote: 'Le score est un simple chevauchement de mots-clés à des fins de démonstration. Ce n’est pas un score de confiance IA ni une validation scientifique.'
  },
  ar: {
    heroTitle: 'من كلماتك إلى <span>المعرفة العلمية.</span>',
    heroDescription: 'صِف المفهوم بكلماتك واكتشف المصطلحات العلمية المقابلة بالعربية والفرنسية والإنجليزية.',
    startSearching: 'ابدأ البحث <span aria-hidden="true">←</span>', exploreTerms: 'استكشف المصطلحات',
    heroNote: 'نموذج تعليمي لمساعدة الطلاب على اكتشاف المفردات العلمية.',
    featureDescribe: 'صِف', featureDescribeText: 'اشرح المفهوم بطريقتك.',
    featureDiscover: 'اكتشف', featureDiscoverText: 'اعثر على المصطلحات العلمية المرتبطة.',
    featureConnect: 'اربط', featureConnectText: 'قارن العربية والفرنسية والإنجليزية.',
    searchTitle: 'صِف المفهوم الذي تبحث عنه', searchSubtitle: 'اكتب ما تعرفه عن المفهوم، وسيبحث TermBridge عن أقرب الأوصاف في قاموسه المحلي التجريبي.',
    descriptionLabel: 'وصفك للمفهوم', descriptionLanguage: 'لغة الوصف', subjectLabel: 'المادة',
    searchButton: 'ابحث عن المصطلحات <span aria-hidden="true">←</span>', clearButton: 'مسح', tryExample: 'جرّب مثالاً:',
    searchTipTitle: 'نصيحة للبحث', searchTipText: 'اشرح ما الذي يحدث أو ما تأثيره أو فيما يُستخدم. لا تحتاج إلى معرفة المصطلح العلمي مسبقاً.',
    prototypeNoticeTitle: 'تنبيه حول النموذج', prototypeNoticeText: 'يُحسب التشابه محلياً بمقارنة الكلمات. هذه ليست خوارزمية ذكاء اصطناعي مدرّبة ولا تقيس الصحة العلمية.',
    resultsEmptyTitle: 'ستظهر النتائج هنا', resultsEmptyText: 'أدخل وصفاً في الأعلى لاستكشاف المصطلحات العلمية المطابقة.',
    comparisonTitle: 'مقارنة المصطلحات العلمية', comparisonSubtitle: 'اختر مفهوماً لعرض مصطلحه بالعربية والفرنسية والإنجليزية جنباً إلى جنب.',
    chooseTerm: 'اختر مصطلحاً', comparisonHint: 'اختر أي مصطلح لتحديث المقارنة.',
    definitionHeading: 'أوصاف مبسطة', relatedLabel: 'مفاهيم مرتبطة:', sourceTitle: 'مصادر البيانات والمنهجية',
    sourcesSubtitle: 'تعرّف على المراجع المقترحة وكيفية عمل النموذج الأولي.',
    sampleTerms: 'مصطلحات تجريبية', languagesSupported: 'لغات مدعومة', localOnly: 'محلي', processingLabel: 'معالجة داخل المتصفح',
    sourceTableTitle: 'نظرة على المراجع', sourceTableSubtitle: 'مصادر مقترحة للتحقق والتوسع لاحقاً.',
    sourceName: 'المصدر', sourceUse: 'الاستخدام المحتمل', sourceLink: 'الموقع',
    wikidataUse: 'تسميات متعددة اللغات ومعرّفات المفاهيم', iateUse: 'مصطلحات متعددة اللغات في الاتحاد الأوروبي',
    unescoUse: 'مفردات التعليم والعلوم والمجالات المرتبطة', openstaxUse: 'شروحات وتعريفات تعليمية مفتوحة',
    sourceFootnote: 'هذه مراجع مقترحة فقط؛ ولا يعني ذلك أن المصطلحات الـ12 في هذا النموذج جُمعت منها أو تم التحقق منها عبرها.',
    methodOneTitle: 'قاموس محلي تجريبي', methodOneText: 'يحمّل المتصفح 12 مفهوماً مثالياً من terms.json. يحتوي كل سجل على المصطلح ووصف مبسط بثلاث لغات.',
    methodTwoTitle: 'حساب تشابه بسيط', methodTwoText: 'تُوحّد صيغة النص وتُستبعد الكلمات الشائعة، ثم تُقارن الكلمات المفتاحية المشتركة. الدرجة مخصصة لترتيب النتائج التجريبي فقط.',
    methodThreeTitle: 'مراجعة بشرية', methodThreeText: 'ينبغي للطلاب التحقق من التعريفات والترجمات باستخدام الكتب الموثوقة والمعلمين والمراجع الاصطلاحية.',
    transparencyText: '<strong>الشفافية مهمة:</strong> يستخدم هذا النموذج مجموعة بيانات صغيرة توضيحية وخوارزمية مطابقة محلية بسيطة. نسبة التشابه ليست دقة النموذج ولا درجة ثقته ولا دليلاً على صحة المصطلح.',
    footerText: 'نموذج طلابي لربط المفاهيم العلمية بين اللغات.',
    resultsTitle: 'المفاهيم الأقرب', experimental: 'تشابه تجريبي', viewCompare: 'عرض المقارنة ←',
    noResults: 'لم نعثر على نتائج قريبة. جرّب وصفاً أكثر تفصيلاً أو اختر مادة أخرى.',
    noTerms: 'تعذّر تحميل قاموس المصطلحات المحلي. شغّل المجلد عبر خادم محلي وتحقق من ملف terms.json.',
    scoreNote: 'هذه الدرجة ناتجة عن تداخل بسيط للكلمات لأغراض العرض. وليست درجة ثقة للذكاء الاصطناعي أو تحققاً علمياً.'
  }
};

const examples = {
  heat: {
    en: "The process where heat moves from a warmer object to a cooler one.",
    fr: "Le processus par lequel la chaleur passe d'un objet chaud à un objet plus froid.",
    ar: "عملية انتقال الحرارة من جسم ساخن إلى جسم أبرد."
  },
  cell: {
    en: "The smallest basic unit of a living organism.",
    fr: "La plus petite unité de base d'un organisme vivant.",
    ar: "أصغر وحدة أساسية في بناء الكائن الحي."
  },
  gravity: {
    en: "A force that attracts objects with mass toward each other.",
    fr: "Une force qui attire les objets ayant une masse les uns vers les autres.",
    ar: "قوة تجذب الأجسام التي لها كتلة نحو بعضها."
  }
};

const stopWords = new Set([
  "the","a","an","and","or","of","to","in","is","are","that","with","from","for","by","on","into","it","its","as","be","this","which",
  "le","la","les","un","une","des","du","de","et","ou","dans","est","sont","qui","que","avec","pour","par","sur","au","aux","d",
  "في","من","على","إلى","عن","هو","هي","ما","و","أو","الذي","التي","هذا","هذه","مع","أن","تكون","يكون","هي","هو","عند","بين"
]);

function normalizeText(text) {
  return text.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/).filter(word => word.length > 1 && !stopWords.has(word));
}

function getTermSearchText(term, language) {
  const description = term.descriptions?.[language] || "";
  const otherDescriptions = Object.values(term.descriptions || {}).join(" ");
  return `${term.name?.[language] || ""} ${description} ${otherDescriptions}`;
}

function calculateSimilarity(query, term, language) {
  const queryWords = new Set(normalizeText(query));
  const termWords = new Set(normalizeText(getTermSearchText(term, language)));
  if (!queryWords.size || !termWords.size) return 0;
  let overlap = 0;
  queryWords.forEach(word => { if (termWords.has(word)) overlap++; });
  // Dice coefficient: simple and explainable, not semantic AI similarity.
  return Math.round((2 * overlap / (queryWords.size + termWords.size)) * 100);
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function getName(term, language) {
  return term.name?.[language] || term.name?.en || "Unnamed term";
}

function getDescription(term, language) {
  return term.descriptions?.[language] || term.descriptions?.en || "";
}

function applyLanguage(language) {
  state.currentLanguage = language;
  const dictionary = UI[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("arabic-ui", language === "ar");
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });
  renderComparison();
  if (state.lastResults.length) renderResults(state.lastResults);
}

function renderTermOptions() {
  const select = document.getElementById("termSelect");
  select.innerHTML = state.terms.map(term =>
    `<option value="${escapeHTML(term.id)}">${escapeHTML(getName(term, state.currentLanguage))}</option>`
  ).join("");
  renderComparison();
}

function renderComparison() {
  const select = document.getElementById("termSelect");
  const term = state.terms.find(item => item.id === select.value) || state.terms[0];
  const target = document.getElementById("comparisonResult");
  if (!term || !target) return;
  const languages = [
    { code: "AR", key: "ar", label: "العربية" },
    { code: "FR", key: "fr", label: "Français" },
    { code: "EN", key: "en", label: "English" }
  ];
  const cards = languages.map(language => `
    <article class="language-card" lang="${language.key}" ${language.key === "ar" ? 'dir="rtl"' : 'dir="ltr"'}>
      <span class="language-code">${language.code}</span>
      <h3>${escapeHTML(getName(term, language.key))}</h3>
      <p>${escapeHTML(language.label)}</p>
    </article>`).join("");
  const descriptions = languages.map(language => `
    <p lang="${language.key}" ${language.key === "ar" ? 'dir="rtl"' : 'dir="ltr"'}>${escapeHTML(getDescription(term, language.key))}</p>`).join("");
  const related = (term.related || []).map(id => {
    const relatedTerm = state.terms.find(item => item.id === id);
    return relatedTerm ? getName(relatedTerm, state.currentLanguage) : "";
  }).filter(Boolean).join(" · ");
  target.innerHTML = `
    <div class="comparison-grid">${cards}</div>
    <article class="definition-panel">
      <h3>${escapeHTML(UI[state.currentLanguage].definitionHeading)}</h3>
      <div class="definition-columns">${descriptions}</div>
      ${related ? `<div class="related-line"><strong>${escapeHTML(UI[state.currentLanguage].relatedLabel)}</strong> ${escapeHTML(related)}</div>` : ""}
    </article>`;
}

function renderResults(results) {
  const area = document.getElementById("resultsArea");
  const dictionary = UI[state.currentLanguage];
  if (!results.length) {
    area.innerHTML = `<div class="results-empty"><span class="empty-icon">⌕</span><h3>${escapeHTML(dictionary.noResults)}</h3></div>`;
    return;
  }
  const heading = `<div class="results-header"><h3>${escapeHTML(dictionary.resultsTitle)}</h3><span class="experimental-label">${escapeHTML(dictionary.experimental)}</span></div>`;
  const cards = results.slice(0, 6).map((item, index) => {
    const term = item.term;
    return `<article class="result-card">
      <div>
        <span class="result-rank">#${index + 1}</span><h4>${escapeHTML(getName(term, state.currentLanguage))}</h4>
        <p class="result-translations">${escapeHTML(getName(term, "ar"))} · ${escapeHTML(getName(term, "fr"))} · ${escapeHTML(getName(term, "en"))}</p>
        <button class="result-open" type="button" data-open-term="${escapeHTML(term.id)}">${escapeHTML(dictionary.viewCompare)}</button>
      </div>
      <div class="score-area"><span class="score-value">${item.score}%</span><div class="score-track"><div class="score-fill" style="width:${item.score}%"></div></div></div>
    </article>`;
  }).join("");
  area.innerHTML = `${heading}${cards}<p class="results-disclaimer">${escapeHTML(dictionary.scoreNote)}</p>`;
  area.querySelectorAll("[data-open-term]").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("termSelect").value = button.dataset.openTerm;
      renderComparison();
      document.getElementById("comparison").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function performSearch(event) {
  event.preventDefault();
  const query = document.getElementById("descriptionInput").value.trim();
  const language = document.getElementById("searchLanguage").value;
  const subject = document.getElementById("subjectFilter").value;
  const area = document.getElementById("resultsArea");
  if (!query) return;
  if (!state.terms.length) {
    area.innerHTML = `<div class="results-empty">${escapeHTML(UI[state.currentLanguage].noTerms)}</div>`;
    return;
  }
  const results = state.terms
    .filter(term => subject === "all" || term.subject === subject)
    .map(term => ({ term, score: calculateSimilarity(query, term, language) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);
  state.lastResults = results;
  renderResults(results);
}

function setExample(exampleKey) {
  const language = document.getElementById("searchLanguage").value;
  const example = examples[exampleKey];
  document.getElementById("descriptionInput").value = example[language] || example.en;
}

async function loadTerms() {
  const area = document.getElementById("resultsArea");
  try {
    const response = await fetch("terms.json");
    if (!response.ok) throw new Error("Could not load terms.json");
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("Invalid terms data");
    state.terms = data;
    document.getElementById("termCount").textContent = data.length;
    renderTermOptions();
  } catch (error) {
    console.error(error);
    area.innerHTML = `<div class="results-empty"><span class="empty-icon">!</span><h3>${escapeHTML(UI[state.currentLanguage].noTerms)}</h3><p>Tip: run <code>python -m http.server 8000</code> inside the TermBridge folder, then open <code>http://localhost:8000</code>.</p></div>`;
  }
}

function setupNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      nav.querySelectorAll("a").forEach(item => item.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

function init() {
  document.getElementById("searchForm").addEventListener("submit", performSearch);
  document.getElementById("termSelect").addEventListener("change", renderComparison);
  document.getElementById("uiLanguage").addEventListener("change", event => applyLanguage(event.target.value));
  document.getElementById("clearSearch").addEventListener("click", () => {
    document.getElementById("descriptionInput").value = "";
    state.lastResults = [];
    document.getElementById("resultsArea").innerHTML = `<div class="results-empty"><span class="empty-icon">⌕</span><h3>${escapeHTML(UI[state.currentLanguage].resultsEmptyTitle)}</h3><p>${escapeHTML(UI[state.currentLanguage].resultsEmptyText)}</p></div>`;
  });
  document.querySelectorAll(".example-chip").forEach(button => {
    button.addEventListener("click", () => {
      setExample(button.dataset.example);
      document.getElementById("descriptionInput").focus();
    });
  });
  setupNavigation();
  applyLanguage("en");
  loadTerms();
}

document.addEventListener("DOMContentLoaded", init);
