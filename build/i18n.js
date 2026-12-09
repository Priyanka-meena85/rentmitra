/**
 * RentMitraa — UI string dictionary
 * =====================================================================
 * English is the source language and the fallback. Hindi covers the shell,
 * navigation, mega-menu and the page chrome — the surfaces a visitor meets
 * before they commit to reading.
 *
 * Long-form body copy on the 32 feature pages is English only. When the user
 * switches to Hindi those paragraphs stay in English rather than being shown
 * as machine-mangled Hindi. `t()` falls back silently, so adding a Hindi
 * string later is a one-line change with no code edit.
 *
 * Generated into assets/js/rm-i18n.js by build/build-pages.js.
 * =====================================================================
 */

const LANGS = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी',  short: 'हि' }
];

const STRINGS = {
  en: {
    /* ---- navigation ---- */
    'nav.features':    'Features',
    'nav.solutions':   'Solutions',
    'nav.pricing':     'Pricing',
    'nav.search':      'Find a Property',
    'nav.home':        'Home',
    'nav.whatsapp':    'WhatsApp',
    'nav.openMenu':    'Open menu',
    'nav.closeMenu':   'Close menu',
    'nav.call':        'Call',
    'nav.language':    'Language',
    'nav.brandHome':   'home',

    /* ---- features mega-menu ---- */
    'mega.whoYouAre':      'Who you are',
    'mega.whatWeDo':       'What we do',
    'mega.allSolutions':   'All solutions',
    'mega.allFeatures':    'All {n} features',
    'mega.notOnList':      'Not on the list?',
    'mega.customTitle':    'We build custom flows too.',
    'mega.customBody':     'Running something a little different — land, co-living, a managed community? Tell us the problem and we will build that flow for you.',
    'mega.customCta':      'Tell us your problem',
    'mega.customWaMsg':    'Hello! I need something custom for my property business.',

    /* ---- solutions mega-menu ---- */
    'mega.fourProblems':   'Four big problems',
    'mega.yourProblem':    'What is your problem?',
    'mega.fullChart':      'Full problem-solution chart',
    'mega.moreProblems':   '{n} more problems',
    'mega.justAsk':        'Just ask',
    'mega.talkTitle':      'Talk to Mitraa.',
    'mega.talkBody':       'Describe your problem in your own words. Mitraa will tell you which feature fixes it — or put you straight through to a human.',
    'mega.talkCta':        'Start a chat',

    /* ---- mobile drawer ---- */
    'mob.allFeatures':  'All features ({n})',
    'mob.solutions':    'Solutions',

    /* ---- shared chrome ---- */
    'ui.region':        'Region',
    'ui.regionIndia':   'Available in India',
    'ui.online':        'Online',
    'ui.back':          'Back',
    'ui.learnMore':     'Learn more',
    'ui.getStarted':    'Get started',
    'ui.talkToTeam':    'Talk to our team',
    'ui.assistantAsk':  'Ask Mitraa',
    'ui.assistantSub':  'Assistant',
    'ui.langChanged':   'Language set to English'
  },

  hi: {
    /* ---- navigation ---- */
    'nav.features':    'फीचर्स',
    'nav.solutions':   'समाधान',
    'nav.pricing':     'कीमत',
    'nav.search':      'प्रॉपर्टी ढूंढें',
    'nav.home':        'होम',
    'nav.whatsapp':    'व्हाट्सऐप',
    'nav.openMenu':    'मेन्यू खोलें',
    'nav.closeMenu':   'मेन्यू बंद करें',
    'nav.call':        'कॉल करें',
    'nav.language':    'भाषा',
    'nav.brandHome':   'होम',

    /* ---- features mega-menu ---- */
    'mega.whoYouAre':      'आप कौन हैं',
    'mega.whatWeDo':       'हम क्या करते हैं',
    'mega.allSolutions':   'सभी समाधान',
    'mega.allFeatures':    'सभी {n} फीचर्स',
    'mega.notOnList':      'लिस्ट में नहीं है?',
    'mega.customTitle':    'हम कस्टम भी बनाते हैं।',
    'mega.customBody':     'आपका काम थोड़ा अलग है — ज़मीन, को-लिविंग, या मैनेज्ड सोसाइटी? समस्या बताइए, हम वो फ्लो आपके लिए बना देंगे।',
    'mega.customCta':      'अपनी समस्या बताइए',
    'mega.customWaMsg':    'नमस्ते! मुझे अपने प्रॉपर्टी बिज़नेस के लिए कुछ कस्टम चाहिए।',

    /* ---- solutions mega-menu ---- */
    'mega.fourProblems':   'चार बड़ी दिक्कतें',
    'mega.yourProblem':    'आपकी क्या समस्या है?',
    'mega.fullChart':      'पूरा प्रॉब्लम-सॉल्यूशन चार्ट',
    'mega.moreProblems':   '{n} और समस्याएं',
    'mega.justAsk':        'सीधे पूछिए',
    'mega.talkTitle':      'मित्रा से बात करें।',
    'mega.talkBody':       'अपनी दिक्कत अपने शब्दों में लिखिए। मित्रा बता देगा कि कौन सा फीचर उसे ठीक करता है — या सीधे इंसान से बात करवा देगा।',
    'mega.talkCta':        'चैट शुरू करें',

    /* ---- mobile drawer ---- */
    'mob.allFeatures':  'सभी फीचर्स ({n})',
    'mob.solutions':    'समाधान',

    /* ---- shared chrome ---- */
    'ui.region':        'क्षेत्र',
    'ui.regionIndia':   'भारत में उपलब्ध',
    'ui.online':        'ऑनलाइन',
    'ui.back':          'वापस',
    'ui.learnMore':     'और जानें',
    'ui.getStarted':    'शुरू करें',
    'ui.talkToTeam':    'हमारी टीम से बात करें',
    'ui.assistantAsk':  'मित्रा से पूछें',
    'ui.assistantSub':  'असिस्टेंट',
    'ui.langChanged':   'भाषा हिन्दी कर दी गई'
  }
};

module.exports = { LANGS, STRINGS };
