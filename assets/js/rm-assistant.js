/* =====================================================================
   Mitraa chat widget  —  assets/js/rm-assistant.js
   Talks to POST /api/assistant when a server is there. If the page is
   opened from the filesystem or the server is down, it runs the SAME
   engine locally against the SAME knowledge base — so the answers match.
   ===================================================================== */
(function () {
  'use strict';

  var C = window.RM_CATALOG;
  if (!C) return;
  var B = C.brand;

  var SESSION = 'rm-' + Math.random().toString(36).slice(2, 10);
  var apiOk = null;          // null = untested, true/false after first try
  var busy = false;
  var history = [];

  /* ---------------- markup ---------------- */
  function mount() {
    if (document.getElementById('rmAiPanel')) return;

    var fab = document.createElement('button');
    fab.className = 'rm-ai-fab';
    fab.id = 'rmAiFab';
    fab.setAttribute('aria-label', 'Mitraa se baat karein');
    fab.innerHTML =
      '<span class="rm-ai-fab__av"><i class="fa-solid fa-comment-dots"></i></span>' +
      '<span><span class="rm-ai-fab__t">' + B.assistantName + ' se poochhein</span>' +
      '<span class="rm-ai-fab__s">Online</span></span>';

    var panel = document.createElement('div');
    panel.className = 'rm-ai-panel';
    panel.id = 'rmAiPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', B.assistantName + ' chat');
    panel.innerHTML =
      '<div class="rm-ai-head">' +
        '<span class="rm-ai-head__av">M</span>' +
        '<span><span class="rm-ai-head__n">' + B.assistantName + '</span>' +
        '<span class="rm-ai-head__s">' + B.agentName + ' ka assistant</span></span>' +
        '<button class="rm-ai-x" id="rmAiX" aria-label="Band karein"><i class="fa-solid fa-xmark"></i></button>' +
      '</div>' +
      '<div class="rm-ai-log" id="rmAiLog"></div>' +
      '<div class="rm-ai-sug" id="rmAiSug"></div>' +
      '<form class="rm-ai-in" id="rmAiForm">' +
        '<input id="rmAiInput" type="text" placeholder="Apni dikkat likhiye..." autocomplete="off" aria-label="Message">' +
        '<button type="submit" id="rmAiSend" aria-label="Bhejein"><i class="fa-solid fa-paper-plane"></i></button>' +
      '</form>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    fab.addEventListener('click', open);
    document.getElementById('rmAiX').addEventListener('click', close);
    document.getElementById('rmAiForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = document.getElementById('rmAiInput');
      var v = inp.value.trim();
      if (!v || busy) return;
      inp.value = '';
      send(v);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) close();
    });
  }

  function open() {
    var p = document.getElementById('rmAiPanel');
    p.classList.add('is-open');
    document.getElementById('rmAiFab').style.display = 'none';
    if (!history.length) {
      bot(greeting());
      chips();
    }
    setTimeout(function () { document.getElementById('rmAiInput').focus(); }, 60);
  }

  function close() {
    document.getElementById('rmAiPanel').classList.remove('is-open');
    document.getElementById('rmAiFab').style.display = '';
  }

  function greeting() {
    return 'Namaste! Main ' + B.assistantName + ' hoon, ' + B.agentName + ' ka assistant.\n\n' +
      'Ghar dhoondhna hai, ya apni property manage karni hai? Bataiye.';
  }

  /* ---------------- rendering ---------------- */
  function logEl() { return document.getElementById('rmAiLog'); }

  function scroll() { var l = logEl(); l.scrollTop = l.scrollHeight; }

  function bubble(cls, text) {
    var d = document.createElement('div');
    d.className = 'rm-msg rm-msg--' + cls;
    d.textContent = text;
    logEl().appendChild(d);
    scroll();
    return d;
  }

  function bot(t) { history.push(['bot', t]); return bubble('bot', t); }
  function me(t) { history.push(['me', t]); return bubble('me', t); }

  function sys(html) {
    var d = document.createElement('div');
    d.className = 'rm-msg rm-msg--sys';
    d.innerHTML = html;
    logEl().appendChild(d);
    scroll();
  }

  function typing() {
    var d = document.createElement('div');
    d.className = 'rm-typing';
    d.innerHTML = '<span></span><span></span><span></span>';
    logEl().appendChild(d);
    scroll();
    return d;
  }

  function chips(list) {
    var box = document.getElementById('rmAiSug');
    var items = list || (window.RMEngine ? RMEngine.suggestions() : [
      'Shift karne me total kitna lagega?', 'Token refund hota hai?', 'Plan kitne ka hai?'
    ]);
    box.innerHTML = '';
    items.slice(0, 4).forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = q;
      b.addEventListener('click', function () { if (!busy) send(q); });
      box.appendChild(b);
    });
  }

  function actionRow(actions) {
    if (!actions || !actions.length) return;
    var html = actions.map(function (a) {
      if (a.type === 'wa') {
        return '<a href="' + RM.waLink('Namaste ' + B.agentName + '! ' +
          (history.length ? history[history.length - 2] && history[history.length - 2][1] : '')) +
          '" target="_blank" rel="noopener">' + RM.esc(a.label) + '</a>';
      }
      if (a.type === 'call') return '<a href="tel:' + B.phone + '">' + RM.esc(a.label) + '</a>';
      if (a.type === 'link') return '<a href="' + RM.url(a.href.replace(/^\//, '')) + '">' + RM.esc(a.label) + '</a>';
      return '';
    }).filter(Boolean).join(' &middot; ');
    if (html) sys(html);
  }

  /* ---------------- sending ---------------- */
  function send(text) {
    busy = true;
    document.getElementById('rmAiSend').disabled = true;
    me(text);
    var t = typing();

    answer(text).then(function (r) {
      t.remove();
      bot(r.reply);
      actionRow(r.actions);
      if (r.handover) {
        sys('<i class="fa-solid fa-user-tie"></i> ' + B.agentName + ' ko aapka message bhej diya gaya hai.');
      }
      chips();
    }).catch(function (e) {
      t.remove();
      bot('Abhi thodi dikkat aa rahi hai. Seedha ' + B.agentName + ' se baat kar lijiye — ' + B.phoneDisplay + '.');
      console.error('[rm-assistant]', e);
    }).then(function () {
      busy = false;
      document.getElementById('rmAiSend').disabled = false;
      document.getElementById('rmAiInput').focus();
    });
  }

  /** Try the server first; fall back to the identical local engine. */
  function answer(text) {
    if (apiOk === false) return Promise.resolve(local(text));

    var isHttp = location.protocol === 'http:' || location.protocol === 'https:';
    if (!isHttp) { apiOk = false; return Promise.resolve(local(text)); }

    return fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, sessionId: SESSION, channel: 'web' })
    }).then(function (res) {
      if (!res.ok) throw new Error('http ' + res.status);
      return res.json();
    }).then(function (d) {
      apiOk = true;
      return d;
    }).catch(function () {
      apiOk = false;
      return local(text);
    });
  }

  /** Local run of the same engine against the generated knowledge base. */
  function local(text) {
    if (!window.RMEngine || !window.RM_KB) {
      return {
        reply: 'Mere paas abhi poora data load nahi hua. Seedha ' + B.agentName +
          ' se baat kar lijiye — ' + B.phoneDisplay + '.',
        handover: true, confidence: 0, actions: [{ label: 'WhatsApp karein', type: 'wa' }]
      };
    }
    var r = RMEngine.ask(text, window.RM_KB, window.RM_PERSONA);
    return {
      reply: r.answer, confidence: r.confidence, handover: r.handover,
      intent: r.intent, actions: r.actions
    };
  }

  /* ---------------- public ---------------- */
  window.RMAssistant = { open: open, close: close, send: send };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
