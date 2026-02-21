/* ============================================================
   GREENSAVE – App Logic
   ============================================================ */

// ─── State ─────────────────────────────────────────────────
const state = {
  lang: localStorage.getItem('gs_lang') || 'en',
  theme: localStorage.getItem('gs_theme') || 'light',
  apiKey: localStorage.getItem('gs_apiKey') || '',
  slots: { grundbuch: null, energieausweis: null, baugenehmigung: null, heizkosten: null },
  extractedTexts: {},
  results: null,
  propertySummary: null,
  analysisLang: null,
  analyzingInterval: null
};

// ─── Language Strings ──────────────────────────────────────
const i18n = {
  en: {
    heroTitle: 'Discover the Savings You Deserve',
    heroSubtitle: 'Upload your property documents and find out which Berlin renovation subsidies you qualify for — in under 60 seconds.',
    startNow: 'Start Now',
    uploadTitle: 'Upload Your Documents',
    uploadDesc: 'Drop your property PDFs below. We accept Grundbuchauszug, Energieausweis, Baugenehmigung, and Heizkostenabrechnung.',
    dropHint: 'Drag & drop your PDF files here or click to browse',
    dropSubhint: 'PDF files only, max 10 MB each',
    grundbuch: 'Grundbuchauszug',
    grundbuchDesc: 'Land register extract',
    energieausweis: 'Energieausweis',
    energieausweisDesc: 'Energy performance certificate',
    baugenehmigung: 'Baugenehmigung',
    baugenehmigungDesc: 'Building permit',
    heizkosten: 'Heizkostenabrechnung',
    heizkostenDesc: 'Latest heating bill',
    incompleteWarning: 'Results will be based on incomplete information. Accuracy improves with all documents uploaded.',
    analyze: 'Analyze',
    analyzingMsg1: 'Reading your documents…',
    analyzingMsg2: 'Matching subsidies…',
    analyzingMsg3: 'Calculating your savings…',
    upTo: 'Up to',
    inGrantsAvailable: 'in grants available',
    eligiblePrograms: 'eligible programs',
    eligible: 'Eligible',
    notEligible: 'Not Eligible',
    grantType: 'Grant Type',
    administrator: 'Administrator',
    calculatedAmount: 'Calculated Amount',
    combinableWith: 'Combinable with',
    alternativeOption: 'Alternative option',
    bestOption: 'Best option',
    chooseOneNote: 'Choose one from this group',
    reasonLabel: 'Why you qualify',
    reasonNotLabel: 'Why you don\'t qualify',
    expertHelp: 'Want expert help applying?',
    freeConsultation: 'Get a Free Consultation',
    downloadReport: 'Download Report',
    settingsTitle: 'Settings',
    apiKeyLabel: 'Gemini API Key',
    apiKeyPlaceholder: 'Enter your Gemini API key',
    apiKeyHint: 'Your key is stored locally in this browser only.',
    save: 'Save',
    cancel: 'Cancel',
    retry: 'Retry',
    disclaimer1: 'This tool provides indicative guidance only and does not constitute financial or legal advice.',
    disclaimer2: 'Subsidy programs change frequently. Always verify current conditions at the official program administrator before applying.',
    disclaimer3: 'Results are based on the documents you provided. Missing documents may affect accuracy.',
    errorApiKey: 'Please set your Gemini API key in Settings first.',
    errorApiCall: 'Analysis failed. Please check your API key or try again.',
    errorInvalidFile: 'Invalid file type. Please upload PDF files only.',
    errorFileTooLarge: 'File is too large. Maximum size is 10 MB per file.',
    errorNoFiles: 'Please upload at least one document.',
    errorParseFail: 'Could not read PDF content. The file may be scanned or corrupted.',
    propertySummary: 'Property Summary',
    location: 'Location',
    ownerType: 'Owner Type',
    constructionYear: 'Construction Year',
    units: 'Units',
    floorArea: 'Floor Area',
    energyClass: 'Energy Class',
    heatingSystem: 'Heating System',
    reassign: 'Reassign document type',
    reanalyze: 'Re-analyze in English',
    pdfTitle: 'Greensave — Subsidy Eligibility Report',
    pdfGenerated: 'Generated on',
    pdfDisclaimer: 'Disclaimer',
    pdfConsult: 'For expert help applying, visit greensave.de/consultation'
  },
  de: {
    heroTitle: 'Entdecken Sie die Förderung, die Ihnen zusteht',
    heroSubtitle: 'Laden Sie Ihre Immobiliendokumente hoch und erfahren Sie in unter 60 Sekunden, welche Berliner Sanierungsförderungen Sie erhalten können.',
    startNow: 'Jetzt starten',
    uploadTitle: 'Dokumente hochladen',
    uploadDesc: 'Ziehen Sie Ihre Immobilien-PDFs hierher. Wir akzeptieren Grundbuchauszug, Energieausweis, Baugenehmigung und Heizkostenabrechnung.',
    dropHint: 'PDF-Dateien hierher ziehen oder klicken zum Durchsuchen',
    dropSubhint: 'Nur PDF-Dateien, max. 10 MB pro Datei',
    grundbuch: 'Grundbuchauszug',
    grundbuchDesc: 'Grundbuchauszug',
    energieausweis: 'Energieausweis',
    energieausweisDesc: 'Energieausweis',
    baugenehmigung: 'Baugenehmigung',
    baugenehmigungDesc: 'Baugenehmigung',
    heizkosten: 'Heizkostenabrechnung',
    heizkostenDesc: 'Letzte Heizkostenabrechnung',
    incompleteWarning: 'Ergebnisse basieren auf unvollständigen Angaben. Die Genauigkeit verbessert sich mit allen hochgeladenen Dokumenten.',
    analyze: 'Analysieren',
    analyzingMsg1: 'Dokumente werden gelesen…',
    analyzingMsg2: 'Förderprogramme werden abgeglichen…',
    analyzingMsg3: 'Einsparungen werden berechnet…',
    upTo: 'Bis zu',
    inGrantsAvailable: 'Förderung möglich',
    eligiblePrograms: 'förderfähige Programme',
    eligible: 'Förderfähig',
    notEligible: 'Nicht förderfähig',
    grantType: 'Förderart',
    administrator: 'Verwalter',
    calculatedAmount: 'Berechneter Betrag',
    combinableWith: 'Kombinierbar mit',
    alternativeOption: 'Alternative Option',
    bestOption: 'Beste Option',
    chooseOneNote: 'Wählen Sie eine aus dieser Gruppe',
    reasonLabel: 'Warum Sie förderfähig sind',
    reasonNotLabel: 'Warum Sie nicht förderfähig sind',
    expertHelp: 'Expertenberatung gewünscht?',
    freeConsultation: 'Kostenlose Beratung anfragen',
    downloadReport: 'Bericht herunterladen',
    settingsTitle: 'Einstellungen',
    apiKeyLabel: 'Gemini API-Schlüssel',
    apiKeyPlaceholder: 'Geben Sie Ihren Gemini API-Schlüssel ein',
    apiKeyHint: 'Ihr Schlüssel wird nur lokal in diesem Browser gespeichert.',
    save: 'Speichern',
    cancel: 'Abbrechen',
    retry: 'Erneut versuchen',
    disclaimer1: 'Dieses Tool bietet nur eine indikative Orientierung und stellt keine Finanz- oder Rechtsberatung dar.',
    disclaimer2: 'Förderprogramme ändern sich häufig. Überprüfen Sie immer die aktuellen Bedingungen beim offiziellen Programmverwalter.',
    disclaimer3: 'Die Ergebnisse basieren auf den von Ihnen bereitgestellten Dokumenten. Fehlende Dokumente können die Genauigkeit beeinträchtigen.',
    errorApiKey: 'Bitte setzen Sie zuerst Ihren Gemini API-Schlüssel in den Einstellungen.',
    errorApiCall: 'Analyse fehlgeschlagen. Bitte überprüfen Sie Ihren API-Schlüssel oder versuchen Sie es erneut.',
    errorInvalidFile: 'Ungültiger Dateityp. Bitte laden Sie nur PDF-Dateien hoch.',
    errorFileTooLarge: 'Datei ist zu groß. Maximale Größe ist 10 MB pro Datei.',
    errorNoFiles: 'Bitte laden Sie mindestens ein Dokument hoch.',
    errorParseFail: 'PDF-Inhalt konnte nicht gelesen werden. Die Datei ist möglicherweise gescannt oder beschädigt.',
    propertySummary: 'Immobilienübersicht',
    location: 'Standort',
    ownerType: 'Eigentümertyp',
    constructionYear: 'Baujahr',
    units: 'Einheiten',
    floorArea: 'Wohnfläche',
    energyClass: 'Energieklasse',
    heatingSystem: 'Heizsystem',
    reassign: 'Dokumenttyp neu zuweisen',
    reanalyze: 'Erneut auf Deutsch analysieren',
    pdfTitle: 'Greensave — Förderfähigkeitsbericht',
    pdfGenerated: 'Erstellt am',
    pdfDisclaimer: 'Haftungsausschluss',
    pdfConsult: 'Für Expertenberatung besuchen Sie greensave.de/beratung'
  }
};

// ─── Subsidy Database (for prompt context) ─────────────────
const SUBSIDY_CSV = `Program,Administrator,Type,Status,Landlord Eligible,Max Grant/Unit,Rate,Max Loan/Unit,Building Age Req.,Technical Requirements,Bonuses,Combinable With,Notes
"KfW 261 – EH 40 EE/NH","KfW (via bank)","Loan + Grant","Active","Yes","€67,500","Up to 45% (incl. bonuses)","€150,000","≥5 years old","EH 40 level + EE or NH class","WPB +10%, SerSan +15% (max combined +20%)","IBB interest subsidy, SolarPLUS, ENEO","Apply before construction starts; 24-month completion window"
"KfW 261 – EH 55 EE/NH","KfW (via bank)","Loan + Grant","Active","Yes","€45,000","Up to 35% (incl. bonuses)","€150,000","≥5 years old","EH 55 level + EE or NH class","WPB +10%, SerSan +15% (max combined +20%)","IBB interest subsidy, SolarPLUS, ENEO","Apply before construction starts"
"KfW 261 – EH 70 EE/NH","KfW (via bank)","Loan + Grant","Active","Yes","€37,500","Up to 25% (incl. bonuses)","€150,000","≥5 years old","EH 70 level + EE or NH class","WPB +10%","IBB interest subsidy, ENEO","Apply before construction starts"
"KfW 261 – EH 85 EE/NH","KfW (via bank)","Loan + Grant","Active","Yes","€22,500","Up to 15% (incl. bonuses)","€150,000","≥5 years old","EH 85 level + EE or NH class","WPB +10%","IBB interest subsidy, ENEO","Minimum viable level for WPB bonus"
"BAFA BEG EM – Envelope Measures","BAFA","Direct Grant","Active","Yes","€12,000 (with iSFP)","15–20%","N/A","Any existing building","Wall U≤0.20; Roof U≤0.14; Basement U≤0.25; Windows U≤0.95 W/(m²K)","iSFP bonus +5% and doubles cost ceiling to €60,000/unit","KfW 359, KfW 458/459, IBB loans","Cannot combine with §35c EStG tax deduction on same costs"
"KfW 458/459 – Heating Replacement","KfW","Direct Grant","Active","Yes (excl. income/speed bonuses)","~€48,000 for 10-unit MFH","30–35% (landlords)","N/A","Any existing building","Heat pump, biomass, or district heating; 65% renewables rule applies after Wärmeplanung","+5% Effizienzbonus for geothermal/groundwater/natural refrigerant heat pumps","BAFA BEG EM, KfW 359, IBB loans","Klimageschwindigkeitsbonus (20%) and Einkommensbonus (30%) NOT available to landlords"
"KfW 359 – Ergänzungskredit","KfW","Supplementary Loan","Active","Yes","","~3.4% effective","€120,000","Any existing building","Must have prior BAFA or KfW grant Zusage","None","BAFA BEG EM, KfW 458/459","Apply within 12 months of grant Zusage"
"KfW 261 – Baubegleitung","KfW","Grant","Active","Yes","€2,000/unit (max €20,000/project)","50% of eligible costs","€4,000/unit (max €40,000)","≥5 years old","Linked to active KfW 261 application; dena-listed expert required","None","KfW 261 main program","Must use same expert who submitted BzA"
"IBB Energetische Gebäudesanierung – Effizienzhaus","IBB Berlin","Interest Subsidy","Active","Yes","Savings equiv. to 0.6% p.a.","Up to –0.6% vs. KfW base rate","€150,000","≥5 years old, Berlin-located","Same as KfW 261; apply via IBB Kundenportal","NOT counted toward 60% Kumulierungsgrenze","KfW 261, BAFA BEG EM","Effectively free additional benefit on top of KfW 261"
"IBB Energetische Gebäudesanierung – Einzelmaßnahmen","IBB Berlin","Interest Subsidy","Active","Yes","Savings equiv. to 0.2% p.a.","Up to –0.2% vs. KfW base rate","€60,000","Any existing building, Berlin-located","Same as KfW 359; apply via IBB","NOT counted toward 60% Kumulierungsgrenze","KfW 359, BAFA BEG EM","Berlin's enhanced version of KfW 359"
"IBB Wohnraum Modernisieren","IBB Berlin","Subsidized Loan","Active","Yes","","Subsidized; up to 20-year fixed","€100,000","Any existing building, Berlin-located","Covers energy, barrier reduction, PV, general modernization, extensions","1-year repayment-free start","KfW 261, BAFA BEG EM, SolarPLUS","Broader scope than BEG; can supplement federal programs"
"ENEO – Energy Audit Grant","IBB Berlin","Direct Grant","Active","Yes","Up to €2,000 per building","Up to 50% of audit cost","N/A","Any existing building, Berlin-located","Apply before commissioning audit; implement ≥1 measure within 12 months","Max 3 ENEO grants per owner per year","All other programs (starting point)","50% paid after audit, 50% after measure implementation"
"SolarPLUS – Battery Storage","IBB Berlin","Direct Grant","Active (reopened Jan 2026)","Yes","€30,000 per building","Up to 65%; €300/kWh","N/A","Any existing building, Berlin-located","PV installation + battery storage; Mieterstrom infrastructure eligible","+bonus for facade PV or combined Gründach+PV","GründachPLUS, IBB Wohnraum Modernisieren","€13M budget for 2026; apply before installation"
"GründachPLUS – Green Roof","IBB Berlin","Direct Grant","Active","Yes","€60,000 per building","75% of investment; max €60/m²","N/A","Any existing building, Berlin-located","Green roof installation; combinable with PV for bonus","Combination with SolarPLUS triggers additional bonus","SolarPLUS","Planning costs separately funded up to €10,000"
"KfW 296 – Klimafreundlicher Neubau (KNN-WG)","KfW","Interest-subsidized loan","Active","Yes","N/A (Loan only)","Subsidized interest rate","€100,000","New Construction / First Purchase","KNN-WG standard: QNG-PLUS LCA (GWP100 max 24 kg), EH 55, LCC limits, space optimization, no fossil/biomass heating","None","BAFA BEG EM, IBB programs","Must be maintained 10 years; excludes double funding with BEG WG/WEF/KFN on same unit"
"SolarPLUS L – Studies & Grid/Electrical","IBB Berlin","Direct Grant","Active","Yes","€15,000 (Studies) / €10,000 (Grid)","30% - 65% depending on company size","N/A","Any existing building, Berlin-located","Must install a new PV system; applies to multi-family homes and commercial","Higher rate for small enterprises/WEGs (up to 65% for studies, 50% for grid)","IBB Wohnraum Modernisieren","Funding scales down for medium/large enterprises"
"GründachPLUS – Facade Greening","IBB Berlin","Direct Grant","Active","Yes","Max 50% of costs per building","50% of investment","N/A","Any existing building, Berlin-located","Min 50m² ground-bound or 10m² wall-bound facade greening; 10-year maintenance contract","Planning costs funded up to 85% if combined with roof greening","SolarPLUS","Must start within 1 year of approval"`;

// ─── DOM References ────────────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  html: document.documentElement,
  body: document.body,
  settingsModal: $('#settings-modal'),
  apiKeyInput: $('#api-key-input'),
  settingsSave: $('#settings-save'),
  settingsCancel: $('#settings-cancel'),
  settingsClose: $('#settings-close'),
  settingsBtn: $('#settings-btn'),
  langToggle: $('#lang-toggle'),
  themeToggle: $('#theme-toggle'),
  themeIconLight: $('#theme-icon-light'),
  themeIconDark: $('#theme-icon-dark'),
  startBtn: $('#start-btn'),
  dropZone: $('#drop-zone'),
  fileInput: $('#file-input'),
  docSlots: $('#doc-slots'),
  warningBanner: $('#warning-banner'),
  analyzeBtn: $('#analyze-btn'),
  analyzingOverlay: $('#analyzing-overlay'),
  analyzingMessage: $('#analyzing-message'),
  resultsSection: $('#results-section'),
  totalAmount: $('#total-amount'),
  eligibleCount: $('#eligible-count'),
  propertySummaryEl: $('#property-summary'),
  propertyFacts: $('#property-facts'),
  resultsCards: $('#results-cards'),
  downloadBtn: $('#download-btn'),
  errorToast: $('#error-toast'),
  errorMessage: $('#error-message'),
  errorRetry: $('#error-retry'),
  errorDismiss: $('#error-dismiss')
};

// ─── Internationalisation ──────────────────────────────────
function t(key) {
  return (i18n[state.lang] && i18n[state.lang][key]) || (i18n.en[key]) || key;
}

function applyLanguage() {
  $$('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const str = t(key);
    if (str) el.textContent = str;
  });
  $$('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const str = t(key);
    if (str) el.placeholder = str;
  });
  $$('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    const str = t(key);
    if (str) el.title = str;
  });
  dom.langToggle.textContent = state.lang === 'en' ? 'DE' : 'EN';
  dom.html.setAttribute('lang', state.lang);
}

function toggleLanguage() {
  state.lang = state.lang === 'en' ? 'de' : 'en';
  localStorage.setItem('gs_lang', state.lang);
  applyLanguage();
  if (state.results && state.analysisLang !== state.lang) {
    renderResults(state.results, state.propertySummary);
  }
}

// ─── Theme ─────────────────────────────────────────────────
function applyTheme() {
  dom.html.setAttribute('data-theme', state.theme);
  const isLight = state.theme === 'light';
  dom.themeIconLight.classList.toggle('hidden', !isLight);
  dom.themeIconDark.classList.toggle('hidden', isLight);
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('gs_theme', state.theme);
  applyTheme();
}

// ─── Settings Modal ────────────────────────────────────────
function openSettings() {
  dom.apiKeyInput.value = state.apiKey;
  dom.settingsModal.classList.remove('hidden');
  dom.apiKeyInput.focus();
}

function closeSettings() {
  dom.settingsModal.classList.add('hidden');
}

function saveSettings() {
  state.apiKey = dom.apiKeyInput.value.trim();
  localStorage.setItem('gs_apiKey', state.apiKey);
  closeSettings();
}

// ─── Error Handling ────────────────────────────────────────
let errorTimeout = null;
function showError(msgKey, retryFn) {
  dom.errorMessage.textContent = t(msgKey);
  dom.errorToast.classList.remove('hidden');
  dom.errorRetry.classList.toggle('hidden', !retryFn);
  dom.errorRetry.onclick = () => { hideError(); if (retryFn) retryFn(); };
  clearTimeout(errorTimeout);
  errorTimeout = setTimeout(hideError, 8000);
}

function hideError() {
  dom.errorToast.classList.add('hidden');
  clearTimeout(errorTimeout);
}

// ─── File Handling ─────────────────────────────────────────
const SLOT_KEYS = ['grundbuch', 'energieausweis', 'baugenehmigung', 'heizkosten'];
const MAX_FILE_SIZE = 10 * 1024 * 1024;

function detectSlot(filename) {
  const name = filename.toLowerCase();
  if (name.includes('grundbuch') || name.includes('land_register') || name.includes('landregister')) return 'grundbuch';
  if (name.includes('energieausweis') || name.includes('energy') || name.includes('epc')) return 'energieausweis';
  if (name.includes('baugenehmigung') || name.includes('bauantrag') || name.includes('building_permit') || name.includes('buildingpermit')) return 'baugenehmigung';
  if (name.includes('heizkosten') || name.includes('heating') || name.includes('heizkostenab')) return 'heizkosten';
  return null;
}

function firstEmptySlot() {
  return SLOT_KEYS.find(k => !state.slots[k]);
}

function validateFile(file) {
  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    return 'errorInvalidFile';
  }
  if (file.size > MAX_FILE_SIZE) {
    return 'errorFileTooLarge';
  }
  return null;
}

function handleFiles(files) {
  for (const file of files) {
    const err = validateFile(file);
    if (err) { showError(err); continue; }
    let slot = detectSlot(file.name);
    if (!slot || state.slots[slot]) {
      slot = firstEmptySlot();
    }
    if (!slot) continue;
    state.slots[slot] = file;
  }
  renderSlots();
  updateAnalyzeBtn();
}

function removeFile(slotKey) {
  state.slots[slotKey] = null;
  delete state.extractedTexts[slotKey];
  renderSlots();
  updateAnalyzeBtn();
}

function reassignFile(fromSlot, toSlot) {
  if (fromSlot === toSlot) return;
  const file = state.slots[fromSlot];
  if (!file) return;
  if (state.slots[toSlot]) {
    state.slots[fromSlot] = state.slots[toSlot];
  } else {
    state.slots[fromSlot] = null;
  }
  state.slots[toSlot] = file;
  renderSlots();
}

function renderSlots() {
  SLOT_KEYS.forEach(key => {
    const slotEl = $(`.doc-slot[data-slot="${key}"]`);
    if (!slotEl) return;
    const file = state.slots[key];
    const emptyEl = slotEl.querySelector('.slot-empty');
    const filledEl = slotEl.querySelector('.slot-filled');

    if (file) {
      slotEl.classList.add('has-file');
      emptyEl.classList.add('hidden');
      filledEl.classList.remove('hidden');
      filledEl.querySelector('.slot-filename').textContent = file.name;
      const select = filledEl.querySelector('.slot-reassign');
      select.value = key;
    } else {
      slotEl.classList.remove('has-file');
      emptyEl.classList.remove('hidden');
      filledEl.classList.add('hidden');
    }
  });

  const uploadedCount = SLOT_KEYS.filter(k => state.slots[k]).length;
  if (uploadedCount > 0 && uploadedCount < 4) {
    dom.warningBanner.classList.remove('hidden');
  } else {
    dom.warningBanner.classList.add('hidden');
  }
}

function updateAnalyzeBtn() {
  const hasFiles = SLOT_KEYS.some(k => state.slots[k]);
  dom.analyzeBtn.disabled = !hasFiles;
}

// ─── PDF Text Extraction ──────────────────────────────────
function initPdfJs() {
  if (typeof pdfjsLib !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }
}

async function extractTextFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  let fullText = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map(item => item.str).join(' ');
    fullText += pageText + '\n';
  }
  return fullText.trim();
}

async function extractAllTexts() {
  const tasks = [];
  for (const key of SLOT_KEYS) {
    if (state.slots[key] && !state.extractedTexts[key]) {
      tasks.push(
        extractTextFromPDF(state.slots[key])
          .then(text => { state.extractedTexts[key] = text; })
          .catch(() => { state.extractedTexts[key] = '[PDF text extraction failed for this document]'; })
      );
    }
  }
  await Promise.all(tasks);
}

// ─── Analyzing Overlay ────────────────────────────────────
const ANALYZING_MESSAGES = ['analyzingMsg1', 'analyzingMsg2', 'analyzingMsg3'];
let analyzingStep = 0;

function showAnalyzing() {
  analyzingStep = 0;
  dom.analyzingMessage.textContent = t(ANALYZING_MESSAGES[0]);
  dom.analyzingOverlay.classList.remove('hidden');
  state.analyzingInterval = setInterval(() => {
    analyzingStep = (analyzingStep + 1) % ANALYZING_MESSAGES.length;
    dom.analyzingMessage.style.opacity = '0';
    setTimeout(() => {
      dom.analyzingMessage.textContent = t(ANALYZING_MESSAGES[analyzingStep]);
      dom.analyzingMessage.style.opacity = '1';
    }, 300);
  }, 4000);
}

function hideAnalyzing() {
  dom.analyzingOverlay.classList.add('hidden');
  clearInterval(state.analyzingInterval);
}

// ─── Gemini API ────────────────────────────────────────────
function buildPrompt() {
  const lang = state.lang === 'de' ? 'German' : 'English';
  const docSections = SLOT_KEYS
    .filter(k => state.extractedTexts[k])
    .map(k => {
      const labels = { grundbuch: 'Grundbuchauszug (Land register extract)', energieausweis: 'Energieausweis (Energy performance certificate)', baugenehmigung: 'Baugenehmigung (Building permit)', heizkosten: 'Heizkostenabrechnung (Heating bill)' };
      return `--- ${labels[k]} ---\n${state.extractedTexts[k]}`;
    })
    .join('\n\n');

  const missingDocs = SLOT_KEYS.filter(k => !state.extractedTexts[k]);
  const missingNote = missingDocs.length > 0
    ? `\nNOTE: The following documents were NOT provided: ${missingDocs.join(', ')}. Caveat your assessments for criteria that depend on these documents.`
    : '';

  return `You are an expert German renovation subsidy advisor specializing in Berlin properties. Analyze the following property documents and evaluate eligibility for all subsidy programs listed below.

=== SUBSIDY DATABASE ===
${SUBSIDY_CSV}

=== PROPERTY DOCUMENTS ===
${docSections}
${missingNote}

=== INSTRUCTIONS ===
1. Extract key property facts from the documents: location (city/district), owner type (private/landlord/WEG), construction year, number of units, approximate floor area, current energy class (if Energieausweis provided), heating system type, and any additional relevant notes.

2. Evaluate eligibility for EVERY program in the subsidy database above. Be thorough — evaluate all 17 programs.

3. Return your response as valid JSON (no markdown code fences, just raw JSON) with this exact structure:
{
  "property_summary": {
    "location": "string",
    "owner_type": "string",
    "construction_year": "string or number",
    "units": "string or number",
    "floor_area": "string",
    "energy_class": "string",
    "heating_system": "string",
    "additional_notes": "string"
  },
  "subsidies": [
    {
      "program_name": "string (exact name from database)",
      "administrator": "string",
      "type": "string (grant type)",
      "eligible": true or false,
      "reason": "string (2-3 sentences in ${lang})",
      "calculated_amount": "a single euro amount like €67,500 with no extra text, or null if not eligible",
      "combinable_with": ["string array"],
      "exclusive_group": "string or null — programs that are mutually exclusive alternatives should share the same group name, e.g. all KfW 261 EH levels share group 'KfW 261 EH'. Only the BEST option in each group should have best_in_group: true",
      "best_in_group": true or false
    }
  ]
}

4. Be SPECIFIC in your reasoning — reference actual values from the documents (e.g., "energy class D", "built in 1965", "6 residential units", "located in Berlin-Charlottenburg").

5. CRITICAL — Mutually exclusive programs: KfW 261 EH 40/55/70/85 are ALTERNATIVE levels (you renovate to ONE level, not all). Mark these with the SAME exclusive_group value. Only mark the single best option as best_in_group: true. Do the same for any other mutually exclusive programs. Programs that are independently claimable should have exclusive_group: null and best_in_group: true.

6. For calculated_amount: return ONLY a single euro figure like "€67,500" — no ranges, no parenthetical explanations, no extra text. Estimate the specific grant or savings for THIS property using unit counts, floor area, and eligible cost limits from the database. If you cannot calculate precisely, give your best single estimate. For interest subsidies or loans with no direct grant, use null.

7. All text explanations must be in ${lang}.

8. Sort the subsidies array: eligible programs first (sorted by calculated_amount descending), then ineligible programs.

Return ONLY the JSON object, no additional text.`;
}

async function callGemini(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(state.apiKey)}`;

  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.6, maxOutputTokens: 10000 }
    })
  });

  if (!resp.ok) {
    const errData = await resp.json().catch(() => null);
    throw new Error(errData?.error?.message || `API error: ${resp.status}`);
  }

  const data = await resp.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini');
  return text;
}

function parseGeminiResponse(rawText) {
  let cleaned = rawText.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  }
  return JSON.parse(cleaned);
}

// ─── Analysis Flow ─────────────────────────────────────────
async function runAnalysis() {
  if (!state.apiKey) {
    showError('errorApiKey');
    openSettings();
    return;
  }

  const hasFiles = SLOT_KEYS.some(k => state.slots[k]);
  if (!hasFiles) { showError('errorNoFiles'); return; }

  showAnalyzing();

  try {
    await extractAllTexts();
    const prompt = buildPrompt();
    const rawResponse = await callGemini(prompt);
    const parsed = parseGeminiResponse(rawResponse);

    state.results = parsed.subsidies || [];
    state.propertySummary = parsed.property_summary || null;
    state.analysisLang = state.lang;

    hideAnalyzing();
    showResults();
  } catch (err) {
    hideAnalyzing();
    console.error('Analysis error:', err);
    showError('errorApiCall', runAnalysis);
  }
}

// ─── Amount Parsing ────────────────────────────────────────
function parseAmount(str) {
  if (!str) return 0;
  const match = str.match(/(\d[\d.,]*)/);
  if (!match) return 0;
  const cleaned = match[0].replace(/[.,]/g, '');
  const num = parseInt(cleaned, 10);
  return (!isNaN(num) && num > 0 && num < 1e8) ? num : 0;
}

// ─── Results Rendering ─────────────────────────────────────
function showResults() {
  dom.resultsSection.classList.remove('hidden');
  dom.downloadBtn.classList.remove('hidden');
  renderResults(state.results, state.propertySummary);
  dom.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function computeTotals(eligible) {
  const groups = {};
  let independentTotal = 0;

  eligible.forEach(s => {
    const amt = parseAmount(s.calculated_amount);
    if (!s.exclusive_group) {
      independentTotal += amt;
    } else {
      if (!groups[s.exclusive_group]) groups[s.exclusive_group] = [];
      groups[s.exclusive_group].push({ subsidy: s, amount: amt });
    }
  });

  let bestCaseGroupTotal = 0;
  let worstCaseGroupTotal = 0;

  Object.values(groups).forEach(members => {
    const amounts = members.map(m => m.amount).filter(a => a > 0);
    if (amounts.length > 0) {
      bestCaseGroupTotal += Math.max(...amounts);
      worstCaseGroupTotal += Math.min(...amounts);
    }
  });

  return {
    max: independentTotal + bestCaseGroupTotal,
    min: independentTotal + worstCaseGroupTotal,
    hasExclusiveGroups: Object.keys(groups).length > 0
  };
}

function renderResults(subsidies, summary) {
  const eligible = subsidies.filter(s => s.eligible);
  const ineligible = subsidies.filter(s => !s.eligible);

  const totals = computeTotals(eligible);

  if (totals.hasExclusiveGroups && totals.min !== totals.max) {
    dom.totalAmount.textContent = '€' + totals.min.toLocaleString('de-DE') + ' – €' + totals.max.toLocaleString('de-DE');
  } else {
    dom.totalAmount.textContent = '€' + totals.max.toLocaleString('de-DE');
  }
  dom.eligibleCount.textContent = eligible.length;

  if (summary) {
    dom.propertySummaryEl.classList.remove('hidden');
    renderPropertySummary(summary);
  }

  dom.resultsCards.innerHTML = '';

  if (state.analysisLang && state.analysisLang !== state.lang) {
    const banner = document.createElement('div');
    banner.className = 'reanalyze-banner';
    banner.innerHTML = `<p>${t('reanalyze')}</p><button class="btn-primary btn-small" id="reanalyze-btn">${t('analyze')}</button>`;
    banner.querySelector('#reanalyze-btn').addEventListener('click', runAnalysis);
    dom.resultsCards.appendChild(banner);
  }

  eligible.forEach((s, i) => {
    dom.resultsCards.appendChild(createSubsidyCard(s, true, i * 80));
  });
  ineligible.forEach((s, i) => {
    dom.resultsCards.appendChild(createSubsidyCard(s, false, (eligible.length + i) * 80));
  });
}

function renderPropertySummary(summary) {
  const fields = [
    { key: 'location', value: summary.location },
    { key: 'ownerType', value: summary.owner_type },
    { key: 'constructionYear', value: summary.construction_year },
    { key: 'units', value: summary.units },
    { key: 'floorArea', value: summary.floor_area },
    { key: 'energyClass', value: summary.energy_class },
    { key: 'heatingSystem', value: summary.heating_system }
  ];

  dom.propertyFacts.innerHTML = fields
    .filter(f => f.value && f.value !== 'N/A' && f.value !== 'Unknown')
    .map(f => `
      <div class="property-fact">
        <span class="property-fact-label">${t(f.key)}</span>
        <span class="property-fact-value">${f.value}</span>
      </div>
    `).join('');
}

function createSubsidyCard(subsidy, isEligible, delay) {
  const card = document.createElement('div');
  card.className = `subsidy-card ${isEligible ? 'eligible' : 'ineligible'} fade-in`;
  card.style.animationDelay = `${delay}ms`;

  const badgeIcon = isEligible
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';

  const badgeText = isEligible ? t('eligible') : t('notEligible');
  const badgeClass = isEligible ? 'badge-eligible' : 'badge-ineligible';

  const amountHtml = isEligible && subsidy.calculated_amount
    ? `<div class="card-amount">${subsidy.calculated_amount}</div>`
    : '';

  const typeHtml = subsidy.type
    ? `<span class="card-type">${subsidy.type}</span>`
    : '';

  let groupHtml = '';
  if (isEligible && subsidy.exclusive_group) {
    const isBest = subsidy.best_in_group;
    const label = isBest ? t('bestOption') : t('alternativeOption');
    const cls = isBest ? 'group-tag-best' : 'group-tag-alt';
    groupHtml = `<div class="card-group-tag ${cls}"><span>${label}</span> <span class="group-name">${subsidy.exclusive_group} — ${t('chooseOneNote')}</span></div>`;
  }

  const reasonLabel = isEligible ? t('reasonLabel') : t('reasonNotLabel');

  let combinableHtml = '';
  if (isEligible && subsidy.combinable_with && subsidy.combinable_with.length > 0) {
    const tags = subsidy.combinable_with.map(c => `<span class="combinable-tag">${c}</span>`).join('');
    combinableHtml = `
      <div class="card-combinable">
        <span class="card-combinable-label">${t('combinableWith')}</span>
        ${tags}
      </div>`;
  }

  card.innerHTML = `
    ${groupHtml}
    <div class="card-header">
      <div class="card-title-group">
        <div class="card-title">${subsidy.program_name}</div>
        <div class="card-admin">${subsidy.administrator}</div>
      </div>
      <span class="card-badge ${badgeClass}">${badgeIcon} ${badgeText}</span>
    </div>
    ${amountHtml}
    ${typeHtml}
    <div class="card-reason"><strong>${reasonLabel}:</strong> ${subsidy.reason}</div>
    ${combinableHtml}
  `;

  return card;
}

// ─── PDF Report Generation ─────────────────────────────────
function generatePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const addPage = () => { doc.addPage(); y = margin; };
  const checkPage = (needed) => { if (y + needed > 275) addPage(); };

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(45, 122, 79);
  doc.text('Greensave', margin, y);
  y += 8;

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100);
  doc.text(t('pdfTitle'), margin, y);
  y += 6;

  const today = new Date().toLocaleDateString(state.lang === 'de' ? 'de-DE' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
  doc.setFontSize(9);
  doc.text(`${t('pdfGenerated')} ${today}`, margin, y);
  y += 12;

  doc.setDrawColor(45, 122, 79);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 10;

  if (state.propertySummary) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(30);
    doc.text(t('propertySummary'), margin, y);
    y += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(60);

    const summary = state.propertySummary;
    const facts = [
      [t('location'), summary.location],
      [t('ownerType'), summary.owner_type],
      [t('constructionYear'), String(summary.construction_year || '')],
      [t('units'), String(summary.units || '')],
      [t('floorArea'), summary.floor_area],
      [t('energyClass'), summary.energy_class],
      [t('heatingSystem'), summary.heating_system]
    ].filter(([, v]) => v && v !== 'N/A' && v !== 'Unknown');

    facts.forEach(([label, value]) => {
      doc.setFont('helvetica', 'bold');
      doc.text(`${label}: `, margin, y);
      const labelWidth = doc.getTextWidth(`${label}: `);
      doc.setFont('helvetica', 'normal');
      doc.text(String(value), margin + labelWidth, y);
      y += 5;
    });

    y += 8;
  }

  const eligible = (state.results || []).filter(s => s.eligible);
  const ineligible = (state.results || []).filter(s => !s.eligible);

  checkPage(20);
  doc.setFillColor(45, 122, 79);
  doc.roundedRect(margin, y, contentWidth, 16, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(255);
  const totals = computeTotals(eligible);
  const totalStr = (totals.hasExclusiveGroups && totals.min !== totals.max)
    ? `\u20AC${totals.min.toLocaleString('de-DE')} \u2013 \u20AC${totals.max.toLocaleString('de-DE')}`
    : `\u20AC${totals.max.toLocaleString('de-DE')}`;
  doc.text(`${t('upTo')} ${totalStr} ${t('inGrantsAvailable')}  |  ${eligible.length} ${t('eligiblePrograms')}`, margin + 6, y + 10);
  y += 24;

  eligible.forEach(subsidy => {
    checkPage(40);
    doc.setFillColor(240, 255, 240);
    doc.roundedRect(margin, y, contentWidth, 4, 1, 1, 'F');
    doc.setDrawColor(45, 122, 79);
    doc.setLineWidth(0.8);
    doc.line(margin, y, margin, y + 4);
    y += 8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30);
    doc.text(subsidy.program_name, margin, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text(`${subsidy.administrator}  |  ${subsidy.type}`, margin, y);
    y += 5;

    if (subsidy.calculated_amount) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(45, 122, 79);
      doc.text(subsidy.calculated_amount, margin, y);
      y += 6;
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(60);
    const reasonLines = doc.splitTextToSize(subsidy.reason, contentWidth);
    checkPage(reasonLines.length * 4 + 4);
    doc.text(reasonLines, margin, y);
    y += reasonLines.length * 4 + 8;
  });

  if (ineligible.length > 0) {
    checkPage(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(150);
    doc.text(t('notEligible'), margin, y);
    y += 8;

    ineligible.forEach(subsidy => {
      checkPage(25);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(130);
      doc.text(subsidy.program_name, margin, y);
      y += 5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(150);
      const reasonLines = doc.splitTextToSize(subsidy.reason, contentWidth);
      doc.text(reasonLines, margin, y);
      y += reasonLines.length * 3.5 + 6;
    });
  }

  checkPage(30);
  y += 4;
  doc.setDrawColor(200);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(130);
  doc.text(t('pdfDisclaimer'), margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(150);
  [t('disclaimer1'), t('disclaimer2'), t('disclaimer3')].forEach(d => {
    const lines = doc.splitTextToSize('• ' + d, contentWidth);
    checkPage(lines.length * 3.5 + 2);
    doc.text(lines, margin, y);
    y += lines.length * 3.5 + 2;
  });

  y += 6;
  checkPage(10);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(45, 122, 79);
  doc.text(t('pdfConsult'), margin, y);

  doc.save('greensave-report.pdf');
}

// ─── Drag & Drop ───────────────────────────────────────────
function setupDragDrop() {
  const dz = dom.dropZone;

  ['dragenter', 'dragover'].forEach(evt => {
    dz.addEventListener(evt, e => {
      e.preventDefault();
      e.stopPropagation();
      dz.classList.add('drag-over');
    });
  });

  ['dragleave', 'drop'].forEach(evt => {
    dz.addEventListener(evt, e => {
      e.preventDefault();
      e.stopPropagation();
      dz.classList.remove('drag-over');
    });
  });

  dz.addEventListener('drop', e => {
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  });

  dz.addEventListener('click', () => dom.fileInput.click());
  dz.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dom.fileInput.click(); } });

  dom.fileInput.addEventListener('change', () => {
    if (dom.fileInput.files.length > 0) {
      handleFiles(Array.from(dom.fileInput.files));
      dom.fileInput.value = '';
    }
  });
}

function setupSlotListeners() {
  dom.docSlots.addEventListener('click', e => {
    const removeBtn = e.target.closest('.slot-remove');
    if (removeBtn) {
      const slot = removeBtn.closest('.doc-slot').dataset.slot;
      removeFile(slot);
    }
  });

  dom.docSlots.addEventListener('change', e => {
    const select = e.target.closest('.slot-reassign');
    if (select) {
      const fromSlot = select.closest('.doc-slot').dataset.slot;
      const toSlot = select.value;
      reassignFile(fromSlot, toSlot);
    }
  });
}

// ─── Event Listeners ───────────────────────────────────────
function setupEvents() {
  dom.langToggle.addEventListener('click', toggleLanguage);
  dom.themeToggle.addEventListener('click', toggleTheme);
  dom.settingsBtn.addEventListener('click', openSettings);
  dom.settingsSave.addEventListener('click', saveSettings);
  dom.settingsCancel.addEventListener('click', closeSettings);
  dom.settingsClose.addEventListener('click', closeSettings);
  dom.errorDismiss.addEventListener('click', hideError);

  dom.settingsModal.addEventListener('click', e => {
    if (e.target === dom.settingsModal) closeSettings();
  });

  dom.startBtn.addEventListener('click', () => {
    document.getElementById('upload-section').scrollIntoView({ behavior: 'smooth' });
  });

  dom.analyzeBtn.addEventListener('click', runAnalysis);
  dom.downloadBtn.addEventListener('click', generatePDF);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!dom.settingsModal.classList.contains('hidden')) closeSettings();
      hideError();
    }
  });

  setupDragDrop();
  setupSlotListeners();
}

// ─── Initialization ────────────────────────────────────────
function init() {
  initPdfJs();
  applyTheme();
  applyLanguage();
  renderSlots();
  updateAnalyzeBtn();
  setupEvents();
}

document.addEventListener('DOMContentLoaded', init);
