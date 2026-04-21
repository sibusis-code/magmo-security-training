/* =====================================================
   MAGMO Security Training Academy – Chatbot
   ===================================================== */

(function () {
  'use strict';

  // ── Knowledge base ──────────────────────────────────
  var KB = [
    {
      patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'howzit', 'sawubona'],
      reply: "👋 Hello! Welcome to <strong>MAGMO Security Training Academy</strong>. How can I help you today?",
      quick: ['Courses & Grades', 'How to Enrol', 'Branch Locations', 'Contact Us']
    },
    {
      patterns: ['course', 'grade', 'train', 'program', 'programme', 'study', 'learn'],
      reply: "We offer all PSIRA-accredited security grades:<br><br>"
        + "🛡️ <strong>Grade E</strong> – Entry Level<br>"
        + "👮 <strong>Grade D</strong> – General Security Officer<br>"
        + "🔒 <strong>Grade C</strong> – Supervisor<br>"
        + "⭐ <strong>Grade B</strong> – Manager<br>"
        + "👑 <strong>Grade A</strong> – Senior Security Manager<br>"
        + "🔫 <strong>Firearm Training</strong> – Handgun, Rifle & Shotgun<br><br>"
        + "We also offer a <strong>Full Package (E.D.C)</strong> at a discounted price!",
      quick: ['Firearm Training', 'Full Package Pricing', 'How to Enrol', 'Branch Locations']
    },
    {
      patterns: ['firearm', 'gun', 'handgun', 'rifle', 'shotgun', 'shoot', 'weapon'],
      reply: "🔫 Our <strong>Firearm Competency Training</strong> covers:<br><br>"
        + "• <strong>Handgun</strong><br>"
        + "• <strong>Rifle</strong><br>"
        + "• <strong>Shotgun</strong><br><br>"
        + "All skill levels are welcome. Contact us to find out about the next available dates!",
      quick: ['Book Firearm Training', 'Contact Us', 'Branch Locations']
    },
    {
      patterns: ['package', 'edc', 'discount', 'bundle', 'price', 'cost', 'fee', 'how much', 'pricing'],
      reply: "💰 We offer a <strong>Full Package (E.D.C)</strong> at a special discounted price — covering multiple grades in one go.<br><br>"
        + "For exact pricing, please contact us directly as it may vary:<br>"
        + "📞 <a href='tel:+27739240910'>+27 73 924 0910</a><br>"
        + "💬 <a href='https://wa.me/27739240910' target='_blank'>WhatsApp Us</a>",
      quick: ['Enrol Now', 'Branch Locations', 'Other Courses']
    },
    {
      patterns: ['enrol', 'enroll', 'register', 'sign up', 'apply', 'join', 'start', 'book', 'appointment'],
      reply: "📝 To enrol or book an appointment:<br><br>"
        + "1️⃣ Visit our <a href='#contact'>Contact/Booking form</a> on this page<br>"
        + "2️⃣ Call us: <a href='tel:+27739240910'>+27 73 924 0910</a><br>"
        + "3️⃣ WhatsApp: <a href='https://wa.me/27739240910' target='_blank'>+27 73 924 0910</a><br>"
        + "4️⃣ Walk in at either of our branches<br><br>"
        + "We'll respond within <strong>24 hours</strong>!",
      quick: ['Branch Locations', 'Contact Details', 'Courses & Grades']
    },
    {
      patterns: ['branch', 'location', 'address', 'where', 'diepsloot', 'cosmo', 'johannesburg'],
      reply: "📍 We have <strong>2 active branches</strong> in Johannesburg:<br><br>"
        + "🏢 <strong>Branch 1 – Diepsloot</strong><br>"
        + "7251 Makhuduthamaga Street, Ext 10, Diepsloot, 2189<br>"
        + "📞 <a href='tel:+27676626547'>+27 67 662 6547</a><br><br>"
        + "🏢 <strong>Branch 2 – Cosmo City</strong><br>"
        + "Shop FF04, Cosmo Junction, Corner South Africa Drive & Tenessee Ave<br>"
        + "📞 <a href='tel:+27120650631'>+27 12 065 0631</a><br><br>"
        + "A <strong>3rd branch</strong> is coming soon! 🎉",
      quick: ['Get Directions', 'Contact Details', 'How to Enrol']
    },
    {
      patterns: ['phone', 'number', 'call', 'contact', 'reach', 'tel', 'telephone'],
      reply: "📞 You can reach us on:<br><br>"
        + "<strong>+27 (67) 662 6547</strong><br>"
        + "<strong>+27 (73) 924 0910</strong><br>"
        + "<strong>+27 (12) 065 0631</strong><br><br>"
        + "💬 WhatsApp: <a href='https://wa.me/27739240910' target='_blank'>+27 73 924 0910</a><br>"
        + "📧 <a href='mailto:info@magmosecurityacademy.co.za'>info@magmosecurityacademy.co.za</a>",
      quick: ['Branch Locations', 'Book Appointment', 'Courses & Grades']
    },
    {
      patterns: ['whatsapp', 'chat', 'message', 'msg', 'wa'],
      reply: "💬 You can WhatsApp us directly on <strong>+27 73 924 0910</strong>.<br><br>"
        + "<a href='https://wa.me/27739240910' target='_blank'>👉 Click here to open WhatsApp</a>",
      quick: ['Call Us', 'Branch Locations', 'Enrol Now']
    },
    {
      patterns: ['email', 'mail', 'e-mail'],
      reply: "📧 Email us at: <a href='mailto:info@magmosecurityacademy.co.za'>info@magmosecurityacademy.co.za</a><br><br>"
        + "We aim to respond within <strong>24 hours</strong>.",
      quick: ['Call Us', 'WhatsApp Us', 'Book Appointment']
    },
    {
      patterns: ['psira', 'accredited', 'accreditation', 'registered', 'certificate', 'certification', 'official'],
      reply: "✅ MAGMO Security Training Academy is <strong>fully PSIRA registered and accredited</strong>:<br><br>"
        + "🆔 <strong>PSIRA No:</strong> 2976709<br>"
        + "📋 <strong>T#NO:</strong> 4334124<br><br>"
        + "Your qualification will be <strong>nationally recognised</strong> across South Africa.",
      quick: ['Our Courses', 'How to Enrol', 'Contact Us']
    },
    {
      patterns: ['renewal', 'renew', 'expired', 'expire'],
      reply: "🔄 We offer <strong>PSIRA Renewal</strong> assistance!<br><br>"
        + "Our team handles the full renewal process for you. Contact us to get started:<br>"
        + "📞 <a href='tel:+27739240910'>+27 73 924 0910</a>",
      quick: ['PSIRA Registration', 'Contact Us', 'Branch Locations']
    },
    {
      patterns: ['armed response', 'armed', 'response', 'vehicle', 'patrol'],
      reply: "🚔 We offer <strong>Armed Response Training</strong> for security officers who work in vehicle patrol and armed response units.<br><br>"
        + "Contact us for the next intake dates!",
      quick: ['Enrol Now', 'Contact Us', 'All Courses']
    },
    {
      patterns: ['cctv', 'surveillance', 'camera', 'monitor', 'control room'],
      reply: "📹 We offer training in:<br><br>"
        + "• <strong>CCTV Surveillance & Operations</strong><br>"
        + "• <strong>Control Room Operations</strong><br><br>"
        + "These courses prepare you for high-demand roles in security monitoring.",
      quick: ['Enrol Now', 'All Courses', 'Contact Us']
    },
    {
      patterns: ['cit', 'cash in transit', 'cash-in-transit'],
      reply: "💰 Our <strong>CIT (Cash-In-Transit) Training</strong> covers procedures, risk management, and safety protocols for escorting cash and valuables.",
      quick: ['Enrol Now', 'Contact Us', 'All Courses']
    },
    {
      patterns: ['about', 'who are you', 'magmo', 'academy', 'history', 'established', '2019'],
      reply: "🏫 <strong>MAGMO Security Training Academy (MSTA)</strong> is a reputable, PSIRA-accredited institution <strong>established in 2019</strong> in Johannesburg, South Africa.<br><br>"
        + "We produce highly skilled, professional security officers through hands-on, quality training in modern facilities.",
      quick: ['Our Courses', 'Branch Locations', 'Contact Us']
    },
    {
      patterns: ['facebook', 'social media', 'social', 'follow', 'fb', 'page'],
      reply: "👍 Follow us on Facebook for updates, announcements and new course intakes:<br><br>"
        + "<a href='https://www.facebook.com/magmosecuritytrainingacademy' target='_blank'>MAGMO Security Training Academy</a>",
      quick: ['Contact Us', 'Our Courses']
    },
    {
      patterns: ['thank', 'thanks', 'dankie', 'cheers', 'appreciate'],
      reply: "😊 You're welcome! It's our pleasure to assist. Don't hesitate to ask if you have more questions.<br><br>"
        + "We look forward to welcoming you to the <strong>MAGMO family</strong>! 🛡️",
      quick: ['Book Appointment', 'Browse Courses', 'Contact Us']
    },
    {
      patterns: ['bye', 'goodbye', 'see you', 'later', 'done', 'exit'],
      reply: "👋 Goodbye! Thank you for visiting <strong>MAGMO Security Training Academy</strong>. We hope to see you enrol soon! 🛡️",
      quick: ['Start Over']
    }
  ];

  var DEFAULT_REPLY = "🤔 I'm not sure about that, but our team can definitely help!<br><br>"
    + "📞 Call us: <a href='tel:+27739240910'>+27 73 924 0910</a><br>"
    + "💬 <a href='https://wa.me/27739240910' target='_blank'>WhatsApp Us</a><br>"
    + "Or use the <a href='#contact'>Contact Form</a> on this page.";

  var DEFAULT_QUICK = ['Courses & Grades', 'Branch Locations', 'Contact Details', 'How to Enrol'];

  // Quick reply label → pattern map
  var QUICK_MAP = {
    'Courses & Grades': 'course',
    'Other Courses': 'course',
    'All Courses': 'course',
    'Browse Courses': 'course',
    'Our Courses': 'course',
    'How to Enrol': 'enrol',
    'Enrol Now': 'enrol',
    'Book Appointment': 'book',
    'Book Firearm Training': 'firearm',
    'Branch Locations': 'branch',
    'Get Directions': 'branch',
    'Contact Us': 'contact',
    'Contact Details': 'contact',
    'Call Us': 'call',
    'WhatsApp Us': 'whatsapp',
    'Firearm Training': 'firearm',
    'Full Package Pricing': 'package',
    'PSIRA Registration': 'psira',
    'Start Over': 'hello'
  };

  // ── DOM refs ─────────────────────────────────────────
  var launcher   = document.getElementById('chatbotLauncher');
  var window_    = document.getElementById('chatbotWindow');
  var closeBtn   = document.getElementById('chatbotClose');
  var messages   = document.getElementById('chatbotMessages');
  var quickArea  = document.getElementById('quickReplies');
  var input      = document.getElementById('chatbotInput');
  var sendBtn    = document.getElementById('chatbotSend');
  var badge      = document.getElementById('chatbotBadge');

  if (!launcher) return; // Guard if elements not found

  var isOpen = false;
  var hasOpened = false;

  // ── Toggle ───────────────────────────────────────────
  function openChat() {
    isOpen = true;
    launcher.classList.add('open');
    window_.classList.add('open');
    window_.setAttribute('aria-hidden', 'false');
    hideBadge();
    if (!hasOpened) {
      hasOpened = true;
      setTimeout(function () {
        botGreet();
      }, 300);
    }
    setTimeout(function () { input.focus(); }, 350);
  }

  function closeChat() {
    isOpen = false;
    launcher.classList.remove('open');
    window_.classList.remove('open');
    window_.setAttribute('aria-hidden', 'true');
  }

  function hideBadge() {
    if (badge) badge.classList.add('hidden');
  }

  launcher.addEventListener('click', function () {
    if (isOpen) { closeChat(); } else { openChat(); }
  });
  closeBtn.addEventListener('click', closeChat);

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen) closeChat();
  });

  // ── Messaging ────────────────────────────────────────
  function appendMsg(html, type) {
    var wrap = document.createElement('div');
    wrap.className = 'chat-msg ' + type;

    if (type === 'bot') {
      var avatar = document.createElement('div');
      avatar.className = 'chat-msg-avatar';
      avatar.innerHTML = '<i class="fas fa-shield-halved"></i>';
      wrap.appendChild(avatar);
    }

    var bubble = document.createElement('div');
    bubble.className = 'chat-msg-bubble';
    bubble.innerHTML = html;
    wrap.appendChild(bubble);
    messages.appendChild(wrap);
    scrollBottom();
    return wrap;
  }

  function scrollBottom() {
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping() {
    var wrap = document.createElement('div');
    wrap.className = 'chat-msg bot';
    wrap.id = 'typingIndicator';
    var avatar = document.createElement('div');
    avatar.className = 'chat-msg-avatar';
    avatar.innerHTML = '<i class="fas fa-shield-halved"></i>';
    wrap.appendChild(avatar);
    var typing = document.createElement('div');
    typing.className = 'chat-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    wrap.appendChild(typing);
    messages.appendChild(wrap);
    scrollBottom();
  }

  function removeTyping() {
    var el = document.getElementById('typingIndicator');
    if (el) el.remove();
  }

  function setQuickReplies(replies) {
    quickArea.innerHTML = '';
    if (!replies || !replies.length) return;
    replies.forEach(function (label) {
      var btn = document.createElement('button');
      btn.className = 'quick-reply-btn';
      btn.textContent = label;
      btn.addEventListener('click', function () {
        handleUserInput(label, true);
      });
      quickArea.appendChild(btn);
    });
  }

  // ── NLP match ────────────────────────────────────────
  function findMatch(text) {
    var lower = text.toLowerCase();
    for (var i = 0; i < KB.length; i++) {
      var entry = KB[i];
      for (var j = 0; j < entry.patterns.length; j++) {
        if (lower.indexOf(entry.patterns[j]) !== -1) {
          return entry;
        }
      }
    }
    return null;
  }

  // ── Handle user input ─────────────────────────────────
  function handleUserInput(text, isQuick) {
    var trimmed = (text || '').trim();
    if (!trimmed) return;

    // Map quick reply labels to searchable text
    var searchText = isQuick && QUICK_MAP[trimmed] ? QUICK_MAP[trimmed] : trimmed;

    appendMsg(trimmed, 'user');
    setQuickReplies([]);
    input.value = '';

    showTyping();
    setTimeout(function () {
      removeTyping();
      var match = findMatch(searchText);
      if (match) {
        appendMsg(match.reply, 'bot');
        setQuickReplies(match.quick || DEFAULT_QUICK);
      } else {
        appendMsg(DEFAULT_REPLY, 'bot');
        setQuickReplies(DEFAULT_QUICK);
      }
    }, 700 + Math.random() * 400);
  }

  // ── Events ───────────────────────────────────────────
  sendBtn.addEventListener('click', function () {
    handleUserInput(input.value, false);
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleUserInput(input.value, false);
    }
  });

  // ── Greeting ─────────────────────────────────────────
  function botGreet() {
    showTyping();
    setTimeout(function () {
      removeTyping();
      appendMsg(
        "👋 Hi there! I'm the <strong>MAGMO Assistant</strong>.<br><br>"
        + "I can help you with information about our courses, branches, registration and more. What would you like to know?",
        'bot'
      );
      setQuickReplies(['Courses & Grades', 'Branch Locations', 'How to Enrol', 'Contact Details']);
    }, 800);
  }

})();
