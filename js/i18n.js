'use strict';

/* ── Language toggle ──
   The page is written in English (the base language of the code).
   This file only holds the Italian translations: elements marked with
   data-i18n / data-i18n-placeholder are swapped when "IT" is chosen,
   and restored from the original English when switching back. */

const IT = {
  'nav.gallery':      'Galleria',
  'nav.about':        'Chi siamo',
  'nav.services':     'Servizi',
  'nav.reviews':      'Recensioni',
  'nav.contact':      'Contattaci',

  'hero.eyebrow':     'Foto &amp; video di matrimonio',
  'hero.title':       'Il vostro matrimonio<br><em>merita di durare.</em>',
  'hero.sub':         'Matrimoni &middot; Elopement &middot; Engagement',
  'hero.cta':         'Guarda la galleria',
  'hero.scroll':      'Scorri',

  'intro.eyebrow':    'Il nostro credo',
  'intro.heading':    'Non mettiamo in posa i momenti.<br><em>Li lasciamo accadere.</em>',
  'intro.body':       'Sguardi condivisi, gesti spontanei, attimi di silenzio tra voi due — i dettagli che rendono unica la vostra storia.',

  'gallery.title':    'Galleria',

  'about.label':      'Colosseo · Roma',
  'about.eyebrow':    'Chi siamo',
  'about.name':       'Siamo Matteo&nbsp;&amp;&nbsp;Letizia',
  'about.lead':       'Una coppia sposata, insieme nella vita e dietro l’obiettivo.',
  'about.text1':      'Il nostro obiettivo è raccontare la storia di ogni coppia, custodendo i piccoli momenti intimi che rendono unico il loro amore!',
  'about.text2':      'Non ci sentiamo solo fotografi, ma una coppia come voi. Ci siamo passati anche noi: conosciamo le emozioni, l’entusiasmo e i piccoli momenti del giorno del matrimonio, e siamo qui per catturarli con il cuore e con l’anima.',
  'about.cta':        'Lavoriamo insieme',

  'services.eyebrow': 'Cosa offriamo',
  'services.title':   'Servizi',
  's1.name':          'Matrimoni',
  's1.desc':          'Tutta la vostra giornata, dai preparativi all’ultimo ballo — raccontata in modo naturale.',
  's1.tag':           'Giornata intera &middot; Cerimonia e ricevimento',
  's2.desc':          'Solo voi due e un luogo che amate. Intimo, semplice, indimenticabile.',
  's2.tag':           '3h &middot; Location a scelta',
  's3.desc':          'Proposte, fidanzamenti e anniversari — la vostra storia prima del grande giorno.',
  's3.tag':           '1h &middot; Outdoor / Indoor',

  'faq.title':        'Domande frequenti',
  'faq.q1':           'E se non sappiamo come metterci in posa?',
  'faq.a1':           'Nessuna preoccupazione! Vi guideremo durante tutto il servizio, suggerendovi pose diverse e dandovi indicazioni. Non dovrete stressarvi su cosa fare o come posare. Rilassatevi, godetevi il momento e siate voi stessi: al resto pensiamo noi.',
  'faq.q2':           'Le spese di viaggio sono incluse nei pacchetti?',
  'faq.a2':           'Le spese di viaggio sono calcolate a parte, in base alla location del matrimonio e agli spostamenti necessari.',
  'faq.q3':           'E se il giorno del matrimonio non troviamo abbastanza tempo per le foto di coppia?',
  'faq.a3':           'Il giorno del matrimonio può essere frenetico e vorrete passare più tempo possibile con i vostri cari. Per questo offriamo anche sessioni after-wedding: un servizio fotografico rilassato con i vostri abiti da sposi, senza i tempi stretti del grande giorno.',
  'faq.q4':           'Possiamo condividere con voi idee e ispirazioni prima del matrimonio?',
  'faq.a4':           'Assolutamente sì! Amiamo Pinterest, quindi saremmo felicissimi di vedere tutte le vostre idee, moodboard e ispirazioni… condividetele con noi! Ci piace conoscere la vostra visione e trovare il modo di realizzarla, mantenendo il nostro stile creativo.',

  'rev.title':        'Recensioni',
  'rev.1':            '&ldquo;Abbiamo creduto in voi fin dall’inizio, e se c’è una cosa di cui siamo davvero orgogliosi del nostro matrimonio è avervi scelto per raccontarlo. Se potessimo tornare indietro e rifare tutto, sceglieremmo voi ogni singola volta. Amiamo profondamente quello che fate e non sappiamo davvero in quale altro modo ringraziarvi.&rdquo;',
  'rev.2':            '&ldquo;Sinceramente, è tutto più che bellissimo. Sono così felice di aver trovato la vostra pagina. Spero siate orgogliosi di voi stessi: siete meravigliosi in quello che fate.&rdquo;',
  'rev.3':            '&ldquo;Avete reso questi momenti così speciali e unici per noi. Ci siamo sentiti a nostro agio con voi fin dal primo istante. Siete stati gentilissimi, professionali e, soprattutto, incredibilmente talentuosi. Le foto sono stupende e hanno superato ogni nostra aspettativa. Grazie ancora per il vostro meraviglioso lavoro!&rdquo;',

  'contact.eyebrow':  'Iniziamo',
  'contact.title':    'Raccontateci<br><em>la vostra storia</em>',
  'contact.sub':      'Scriveteci data e location — vi rispondiamo entro 24 ore.',
  'form.name':        'Il vostro nome',
  'form.service':     'Tipo di servizio',
  'form.wedding':     'Matrimonio',
  'form.other':       'Altro',
  'form.date':        'Data desiderata (gg/mm/aaaa)',
  'form.message':     'Raccontateci la vostra storia...',
  'form.send':        'Invia messaggio',
  'form.success':     'Grazie! Vi rispondiamo entro 24 ore.',
  'form.error':       'Qualcosa è andato storto. Scriveteci su Instagram.',
  'form.consent':     'Inviando il modulo accettate la nostra <a href="privacy.html">Privacy Policy</a>.',

  'footer.contact':   'Contatti',
  'footer.copy':      '&copy; 2026 Ethereall Frames &middot; Tutti i diritti riservati',
};

(() => {
  const STORE = 'ef-lang';
  const toggle = document.getElementById('langToggle');
  const textEls = document.querySelectorAll('[data-i18n]');
  const phEls = document.querySelectorAll('[data-i18n-placeholder]');

  // Keep the original English so we can switch back
  textEls.forEach(el => { el.dataset.en = el.innerHTML; });
  phEls.forEach(el => { el.dataset.enPh = el.placeholder; });

  function apply(lang) {
    const it = lang === 'it';
    textEls.forEach(el => {
      const t = IT[el.dataset.i18n];
      el.innerHTML = it && t ? t : el.dataset.en;
    });
    phEls.forEach(el => {
      const t = IT[el.dataset.i18nPlaceholder];
      el.placeholder = it && t ? t : el.dataset.enPh;
    });
    document.documentElement.lang = it ? 'it' : 'en';
    if (toggle) {
      toggle.textContent = it ? 'EN' : 'IT';
      toggle.lang = it ? 'en' : 'it';
      toggle.setAttribute('aria-label', it ? 'Read the site in English' : 'Leggi il sito in italiano');
    }
  }

  let lang = 'en';
  try { lang = localStorage.getItem(STORE) === 'it' ? 'it' : 'en'; } catch (_) {}
  if (lang === 'it') apply('it');

  if (toggle) {
    toggle.addEventListener('click', () => {
      lang = lang === 'it' ? 'en' : 'it';
      apply(lang);
      try { localStorage.setItem(STORE, lang); } catch (_) {}
    });
  }
})();
