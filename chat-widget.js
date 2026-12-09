(() => {
  'use strict';

  if (document.getElementById('airtkt-chat-root')) return;

  const PHONE_DISPLAY = '1 (833) 484-1616';
  const PHONE_HREF = 'tel:+18334841616';
  const SUPPORT_EMAIL = 'support@airtktsupport.com';
  const AGENT_AVATAR = 'assets/images/support-agent.jpg';

  const pageName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isTrainPage = pageName.includes('train');
  const isFlightPage = pageName.includes('flight');

  const INITIAL_GREETING = isTrainPage
    ? "Hi! I'm the Airtkt Support virtual assistant. What do you need help with for your train trip today?"
    : isFlightPage
    ? "Hi! I'm the Airtkt Support virtual assistant. What do you need help with for your flight today?"
    : "Hi! I'm the Airtkt Support virtual assistant. What do you need help with today?";

  const PRIMARY_OPTIONS = [
    { id: 'new_booking', label: 'New booking' },
    { id: 'change_booking', label: 'Change a booking' },
    { id: 'cancellation', label: 'Cancellation' },
    { id: 'refunds', label: 'Refunds' },
    { id: 'something_else', label: 'Something else' }
  ];

  const BOOKING_SUB_OPTIONS = [
    { id: 'book_flight', label: 'Flight tickets' },
    { id: 'book_train', label: 'Train tickets' },
    { id: 'book_cruise', label: 'Cruise packages' }
  ];

  const RESPONSES = {
    new_booking: {
      text: 'I can help you get started! Which type of trip are you planning to book today?',
      subOptions: BOOKING_SUB_OPTIONS,
      showCta: false
    },
    book_flight: {
      text: 'Our flight specialists compare domestic and international fares with upfront taxes and seat options in minutes.',
      showCta: true
    },
    book_train: {
      text: 'Our train desk helps you book city-to-city, coastal, and overnight sleeper trips with clear fares and reserved seats.',
      showCta: true
    },
    book_cruise: {
      text: 'Our cruise team can help you compare ocean sailings, cabin tiers, and port transfer options with clear pricing.',
      showCta: true
    },
    change_booking: {
      text: 'Need to update your travel date, time, or passenger details? Call our 24/7 desk so an agent can check live seat space and ticket rules right away.',
      showCta: true
    },
    cancellation: {
      text: 'We can review your ticket rules, check free-cancellation or travel-credit eligibility, and walk you through your options clearly.',
      showCta: true
    },
    refunds: {
      text: 'Our support specialists can check refund eligibility, explain provider timelines, and help submit or track your request anytime.',
      showCta: true
    },
    something_else: {
      text: 'Our agents handle anything travel-related, from bookings and baggage to seats and special requests, around the clock.',
      showCta: true
    }
  };

  const style = document.createElement('style');
  style.textContent = `
    #airtkt-chat-root {
      position: fixed;
      right: 22px;
      bottom: 22px;
      z-index: 9950;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 14px;
      pointer-events: none;
    }
    #airtkt-chat-root * {
      box-sizing: border-box;
    }

    /* Proactive Subtle Pill Hint */
    .airtkt-nudge {
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 8px;
      background: #ffffff;
      color: #0F172A;
      border: 1px solid #E2E8F0;
      border-radius: 14px;
      padding: 9px 12px;
      font-size: 13px;
      font-weight: 600;
      box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.22);
      cursor: pointer;
      animation: airtktSlideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      max-width: 245px;
    }
    .airtkt-nudge-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: #22C55E;
      flex-shrink: 0;
      box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
    }
    .airtkt-nudge-close {
      background: transparent;
      border: none;
      color: #64748B;
      font-size: 15px;
      line-height: 1;
      padding: 2px 4px;
      cursor: pointer;
      margin-left: 2px;
    }
    .airtkt-nudge-close:hover {
      color: #0F172A;
    }

    /* Launcher Button */
    .airtkt-launcher {
      pointer-events: auto;
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      height: 56px;
      padding: 0 20px 0 8px;
      border-radius: 999px;
      background: linear-gradient(135deg, #003580 0%, #004BB5 100%);
      color: #ffffff;
      box-shadow: 0 14px 32px -6px rgba(0, 53, 128, 0.45), 0 0 0 2px rgba(255, 255, 255, 0.9);
      transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease, width 0.22s ease, padding 0.22s ease;
    }
    .airtkt-launcher:hover {
      transform: translateY(-2px);
      box-shadow: 0 18px 38px -6px rgba(0, 53, 128, 0.55), 0 0 0 2px rgba(255, 255, 255, 1);
    }
    .airtkt-launcher.is-open {
      width: 56px;
      padding: 0;
      background: linear-gradient(135deg, #DE3C20 0%, #C82E14 100%);
      box-shadow: 0 14px 30px -6px rgba(200, 46, 20, 0.48), 0 0 0 2px rgba(255, 255, 255, 0.95);
    }
    .airtkt-launcher-avatar-wrap {
      position: relative;
      width: 42px;
      height: 42px;
      border-radius: 999px;
      overflow: hidden;
      border: 2px solid rgba(255, 255, 255, 0.9);
      flex-shrink: 0;
      background: #0F172A;
    }
    .airtkt-launcher-avatar-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .airtkt-launcher-status {
      position: absolute;
      right: 1px;
      bottom: 1px;
      width: 11px;
      height: 11px;
      border-radius: 999px;
      background: #22C55E;
      border: 2px solid #003580;
    }
    .airtkt-launcher-label {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      line-height: 1.15;
    }
    .airtkt-launcher-title {
      font-size: 14px;
      font-weight: 800;
      letter-spacing: -0.01em;
    }
    .airtkt-launcher-sub {
      font-size: 11px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.85);
    }

    /* Chat Window */
    .airtkt-panel {
      pointer-events: auto;
      width: 372px;
      max-width: calc(100vw - 24px);
      background: #ffffff;
      border-radius: 22px;
      box-shadow: 0 24px 60px -12px rgba(15, 23, 42, 0.34), 0 0 0 1px rgba(15, 23, 42, 0.08);
      overflow: hidden;
      display: none;
      flex-direction: column;
      transform-origin: bottom right;
    }
    .airtkt-panel.is-open {
      display: flex;
      animation: airtktPopIn 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Header */
    .airtkt-header {
      background: linear-gradient(135deg, #003175 0%, #0047A8 100%);
      color: #ffffff;
      padding: 16px 16px 15px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .airtkt-header-avatar {
      position: relative;
      width: 46px;
      height: 46px;
      border-radius: 999px;
      flex-shrink: 0;
      border: 2px solid rgba(255, 255, 255, 0.92);
      overflow: hidden;
      background: #0F172A;
    }
    .airtkt-header-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .airtkt-header-info {
      flex: 1;
      min-width: 0;
    }
    .airtkt-header-title {
      margin: 0;
      font-size: 16px;
      font-weight: 800;
      letter-spacing: -0.015em;
      line-height: 1.25;
      color: #ffffff;
    }
    .airtkt-header-sub {
      margin: 3px 0 0;
      font-size: 12px;
      line-height: 1.35;
      color: rgba(255, 255, 255, 0.88);
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 500;
    }
    .airtkt-online-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: #4ADE80;
      flex-shrink: 0;
      box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.25);
    }
    .airtkt-header-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .airtkt-icon-btn {
      width: 30px;
      height: 30px;
      border-radius: 999px;
      border: none;
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.18s ease;
    }
    .airtkt-icon-btn:hover {
      background: rgba(255, 255, 255, 0.24);
    }

    /* Messages Area */
    .airtkt-messages {
      padding: 18px 16px 14px;
      max-height: 365px;
      min-height: 220px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: #ffffff;
      scroll-behavior: smooth;
    }
    .airtkt-messages::-webkit-scrollbar {
      width: 6px;
    }
    .airtkt-messages::-webkit-scrollbar-thumb {
      background: #CBD5E1;
      border-radius: 999px;
    }

    .airtkt-msg-row {
      display: flex;
      align-items: flex-end;
      gap: 8px;
      animation: airtktFadeIn 0.22s ease;
    }
    .airtkt-msg-row.is-user {
      justify-content: flex-end;
    }
    .airtkt-bot-mini-avatar {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      overflow: hidden;
      flex-shrink: 0;
      border: 1px solid #E2E8F0;
    }
    .airtkt-bot-mini-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .airtkt-bubble {
      max-width: 82%;
      padding: 11px 14px;
      font-size: 13.5px;
      line-height: 1.48;
      font-weight: 500;
      border-radius: 16px;
      word-wrap: break-word;
    }
    .airtkt-msg-row.is-bot .airtkt-bubble {
      background: #F1F5F9;
      color: #0F172A;
      border: 1px solid #E2E8F0;
      border-bottom-left-radius: 5px;
    }
    .airtkt-msg-row.is-user .airtkt-bubble {
      background: #003C91;
      color: #ffffff;
      border-bottom-right-radius: 5px;
      font-weight: 600;
    }

    /* Quick Reply Pills */
    .airtkt-chips {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 8px;
      padding-left: 34px;
      margin-top: 2px;
      animation: airtktFadeIn 0.25s ease;
    }
    .airtkt-chip {
      border: none;
      cursor: pointer;
      background: #003C91;
      color: #ffffff;
      font-size: 13px;
      font-weight: 700;
      padding: 9px 15px;
      border-radius: 999px;
      box-shadow: 0 4px 12px rgba(0, 60, 145, 0.22);
      transition: transform 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
    }
    .airtkt-chip:hover {
      background: #002B6B;
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(0, 60, 145, 0.30);
    }
    .airtkt-chip:active {
      transform: scale(0.97);
    }

    /* Typing Dots */
    .airtkt-typing {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 12px 15px;
    }
    .airtkt-typing span {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: #94A3B8;
      animation: airtktDotBounce 1.1s infinite ease-in-out;
    }
    .airtkt-typing span:nth-child(2) { animation-delay: 0.16s; }
    .airtkt-typing span:nth-child(3) { animation-delay: 0.32s; }

    /* Call CTA Block inside Chat */
    .airtkt-cta-card {
      margin-top: 4px;
      padding: 6px 2px 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      animation: airtktFadeIn 0.28s ease;
    }
    .airtkt-call-btn {
      width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 14px 18px;
      border-radius: 999px;
      background: linear-gradient(135deg, #E04422 0%, #CC3214 100%);
      color: #ffffff !important;
      text-decoration: none !important;
      font-size: 16px;
      font-weight: 800;
      letter-spacing: -0.01em;
      box-shadow: 0 12px 24px -8px rgba(204, 50, 20, 0.5);
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }
    .airtkt-call-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 16px 28px -8px rgba(204, 50, 20, 0.6);
    }
    .airtkt-cta-meta {
      font-size: 12px;
      color: #64748B;
      font-weight: 600;
      text-align: center;
    }
    .airtkt-cta-links {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .airtkt-reset-link {
      background: none;
      border: none;
      padding: 2px 4px;
      font-size: 13px;
      font-weight: 700;
      color: #003C91;
      text-decoration: underline;
      cursor: pointer;
    }
    .airtkt-reset-link:hover {
      color: #CC4E00;
    }

    /* Bottom Quick Question Composer */
    .airtkt-composer {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      border-top: 1px solid #E2E8F0;
      background: #F8FAFC;
    }
    .airtkt-input {
      flex: 1;
      min-width: 0;
      border: 1px solid #CBD5E1;
      background: #ffffff;
      border-radius: 999px;
      padding: 9px 14px;
      font-size: 13px;
      color: #0F172A;
      outline: none;
      transition: border-color 0.16s ease;
    }
    .airtkt-input:focus {
      border-color: #003C91;
    }
    .airtkt-send-btn {
      width: 36px;
      height: 36px;
      border-radius: 999px;
      border: none;
      background: #003C91;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 0.16s ease, transform 0.16s ease;
    }
    .airtkt-send-btn:hover {
      background: #002B6B;
    }

    @keyframes airtktPopIn {
      from { opacity: 0; transform: translateY(14px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes airtktSlideUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes airtktFadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes airtktDotBounce {
      0%, 80%, 100% { transform: scale(0.65); opacity: 0.45; }
      40% { transform: scale(1); opacity: 1; }
    }

    @media (max-width: 760px) {
      #airtkt-chat-root {
        right: 14px;
        bottom: 72px;
      }
      .airtkt-panel {
        width: calc(100vw - 28px);
        max-height: calc(100dvh - 154px);
      }
      .airtkt-messages {
        max-height: 46dvh;
      }
      .airtkt-launcher-label {
        display: none;
      }
      .airtkt-launcher {
        width: 56px;
        padding: 0;
      }
    }
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.id = 'airtkt-chat-root';
  root.setAttribute('aria-live', 'polite');

  root.innerHTML = `
    <div class="airtkt-panel" id="airtktChatPanel" role="dialog" aria-label="Airtkt Support Assistant">
      <div class="airtkt-header">
        <div class="airtkt-header-avatar">
          <img src="${AGENT_AVATAR}" alt="Airtkt Support Specialist" />
        </div>
        <div class="airtkt-header-info">
          <h2 class="airtkt-header-title">Airtkt Support Assistant</h2>
          <p class="airtkt-header-sub">
            <span class="airtkt-online-dot" aria-hidden="true"></span>
            <span>Automated assistant · Real agents 24/7</span>
          </p>
        </div>
        <div class="airtkt-header-actions">
          <button type="button" class="airtkt-icon-btn" id="airtktRestartBtn" aria-label="Restart conversation" title="Start over">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
          </button>
          <button type="button" class="airtkt-icon-btn" id="airtktHeaderCloseBtn" aria-label="Close chat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
      <div class="airtkt-messages" id="airtktMessages"></div>
      <form class="airtkt-composer" id="airtktComposer" autocomplete="off">
        <input type="text" class="airtkt-input" id="airtktInput" placeholder="Ask about tickets, changes, refunds..." aria-label="Type your travel question" />
        <button type="submit" class="airtkt-send-btn" aria-label="Send message">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </form>
    </div>

    <div class="airtkt-nudge" id="airtktNudge" role="button" tabindex="0" aria-label="Open Airtkt Support chat">
      <span class="airtkt-nudge-dot" aria-hidden="true"></span>
      <span>Need quick trip help?</span>
      <button type="button" class="airtkt-nudge-close" id="airtktNudgeClose" aria-label="Dismiss chat prompt">&times;</button>
    </div>

    <button type="button" class="airtkt-launcher" id="airtktLauncher" aria-label="Open Airtkt Support Assistant" aria-expanded="false">
      <span class="airtkt-launcher-avatar-wrap" id="airtktLauncherClosedContent">
        <img src="${AGENT_AVATAR}" alt="Chat Support" />
        <span class="airtkt-launcher-status" aria-hidden="true"></span>
      </span>
      <span class="airtkt-launcher-label" id="airtktLauncherLabel">
        <span class="airtkt-launcher-title">Chat Support</span>
        <span class="airtkt-launcher-sub">Online 24/7</span>
      </span>
      <span id="airtktLauncherOpenIcon" style="display:none;align-items:center;justify-content:center;">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </span>
    </button>
  `;

  document.body.appendChild(root);

  const panel = document.getElementById('airtktChatPanel');
  const messagesEl = document.getElementById('airtktMessages');
  const launcher = document.getElementById('airtktLauncher');
  const closedAvatar = document.getElementById('airtktLauncherClosedContent');
  const launcherLabel = document.getElementById('airtktLauncherLabel');
  const openIcon = document.getElementById('airtktLauncherOpenIcon');
  const nudge = document.getElementById('airtktNudge');
  const nudgeClose = document.getElementById('airtktNudgeClose');
  const headerCloseBtn = document.getElementById('airtktHeaderCloseBtn');
  const restartBtn = document.getElementById('airtktRestartBtn');
  const composer = document.getElementById('airtktComposer');
  const input = document.getElementById('airtktInput');

  let isOpen = false;
  let hasInitialized = false;
  let typingTimer = null;

  function scrollBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function appendBotMessage(text) {
    const row = document.createElement('div');
    row.className = 'airtkt-msg-row is-bot';
    row.innerHTML = `
      <div class="airtkt-bot-mini-avatar"><img src="${AGENT_AVATAR}" alt="" /></div>
      <div class="airtkt-bubble"></div>
    `;
    row.querySelector('.airtkt-bubble').textContent = text;
    messagesEl.appendChild(row);
    scrollBottom();
  }

  function appendUserMessage(text) {
    const row = document.createElement('div');
    row.className = 'airtkt-msg-row is-user';
    row.innerHTML = `<div class="airtkt-bubble"></div>`;
    row.querySelector('.airtkt-bubble').textContent = text;
    messagesEl.appendChild(row);
    scrollBottom();
  }

  function appendTyping() {
    const row = document.createElement('div');
    row.className = 'airtkt-msg-row is-bot';
    row.innerHTML = `
      <div class="airtkt-bot-mini-avatar"><img src="${AGENT_AVATAR}" alt="" /></div>
      <div class="airtkt-bubble airtkt-typing"><span></span><span></span><span></span></div>
    `;
    messagesEl.appendChild(row);
    scrollBottom();
    return row;
  }

  function appendChips(options) {
    const wrap = document.createElement('div');
    wrap.className = 'airtkt-chips';
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'airtkt-chip';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => handleOptionSelect(opt, wrap));
      wrap.appendChild(btn);
    });
    messagesEl.appendChild(wrap);
    scrollBottom();
  }

  function appendCallCta() {
    const card = document.createElement('div');
    card.className = 'airtkt-cta-card';
    card.innerHTML = `
      <a class="airtkt-call-btn" href="${PHONE_HREF}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>Call ${PHONE_DISPLAY}</span>
      </a>
      <span class="airtkt-cta-meta">Toll-free · Available 24/7</span>
      <div class="airtkt-cta-links">
        <button type="button" class="airtkt-reset-link">Ask about something else</button>
      </div>
    `;
    card.querySelector('.airtkt-reset-link').addEventListener('click', () => {
      card.remove();
      appendBotMessage('Sure! What else can I help you with today?');
      appendChips(PRIMARY_OPTIONS);
    });
    messagesEl.appendChild(card);
    scrollBottom();
  }

  function handleOptionSelect(opt, chipWrap) {
    if (chipWrap) chipWrap.remove();
    appendUserMessage(opt.label);

    const typingRow = appendTyping();
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
      typingRow.remove();
      const res = RESPONSES[opt.id] || RESPONSES.something_else;
      appendBotMessage(res.text);
      if (res.subOptions) {
        appendChips(res.subOptions);
      } else if (res.showCta) {
        appendCallCta();
      }
    }, 420);
  }

  function matchCustomReply(query) {
    const q = query.toLowerCase();
    if (/train|rail|sleeper|coach|station/.test(q)) return RESPONSES.book_train.text;
    if (/flight|fly|air|plane|airport|pnr/.test(q)) return RESPONSES.book_flight.text;
    if (/cruise|ship|ocean|sail|port/.test(q)) return RESPONSES.book_cruise.text;
    if (/refund|money|reimburse|credit/.test(q)) return RESPONSES.refunds.text;
    if (/cancel|void/.test(q)) return RESPONSES.cancellation.text;
    if (/change|date|time|reschedule|seat|bag|luggage|upgrade/.test(q)) return RESPONSES.change_booking.text;
    if (/email|mail|contact/.test(q)) {
      return `You can email our support team anytime at ${SUPPORT_EMAIL} or call our 24/7 phone desk below for instant help.`;
    }
    return RESPONSES.something_else.text;
  }

  function startConversation() {
    clearTimeout(typingTimer);
    messagesEl.innerHTML = '';
    appendBotMessage(INITIAL_GREETING);
    appendChips(PRIMARY_OPTIONS);
    hasInitialized = true;
  }

  function setChatOpen(nextOpen) {
    isOpen = nextOpen;
    panel.classList.toggle('is-open', isOpen);
    launcher.classList.toggle('is-open', isOpen);
    launcher.setAttribute('aria-expanded', String(isOpen));
    launcher.setAttribute('aria-label', isOpen ? 'Close chat support' : 'Open Airtkt Support Assistant');

    closedAvatar.style.display = isOpen ? 'none' : '';
    launcherLabel.style.display = isOpen ? 'none' : '';
    openIcon.style.display = isOpen ? 'inline-flex' : 'none';

    if (nudge) nudge.style.display = 'none';

    if (isOpen && !hasInitialized) {
      startConversation();
    }
  }

  launcher.addEventListener('click', () => setChatOpen(!isOpen));
  headerCloseBtn.addEventListener('click', () => setChatOpen(false));
  restartBtn.addEventListener('click', () => startConversation());

  if (nudge) {
    nudge.addEventListener('click', (e) => {
      if (e.target === nudgeClose) return;
      setChatOpen(true);
    });
    nudge.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setChatOpen(true);
      }
    });
  }
  if (nudgeClose) {
    nudgeClose.addEventListener('click', (e) => {
      e.stopPropagation();
      nudge.style.display = 'none';
    });
  }

  composer.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    input.value = '';
    messagesEl.querySelectorAll('.airtkt-chips, .airtkt-cta-card').forEach((el) => el.remove());
    appendUserMessage(val);

    const typingRow = appendTyping();
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
      typingRow.remove();
      appendBotMessage(matchCustomReply(val));
      appendCallCta();
    }, 450);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      setChatOpen(false);
    }
  });
})();
