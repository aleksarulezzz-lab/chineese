/* ============================================================
   ОБЪЁМНЫЕ 3D-ПОРТРЕТЫ ГЕРОЕВ ДЛЯ «КИТАЙСКИЙ С ГЕРОЕМ»
   ------------------------------------------------------------
   Единый объёмный стиль с 3D-светотенью, контровым светом,
   бликами в глазах и стеклянным медальоном. Работает мгновенно
   и полностью офлайн на всех экранах (Retina / Safari / iOS).
   ============================================================ */
(function(global){
'use strict';

function wrap(id, bg1, bg2, rim, body){
  return `<svg class="hero-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${id}">
  <defs>
    <radialGradient id="bg_${id}" cx="35%" cy="25%" r="75%">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </radialGradient>
    <radialGradient id="sheen_${id}" cx="30%" cy="15%" r="60%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".42"/>
      <stop offset="55%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="rim_${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".95"/>
      <stop offset="50%" stop-color="${rim}" stop-opacity=".65"/>
      <stop offset="100%" stop-color="${rim}" stop-opacity=".95"/>
    </linearGradient>
    <filter id="sh_${id}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#0d0826" flood-opacity=".35"/>
    </filter>
    <clipPath id="cl_${id}"><circle cx="100" cy="100" r="92"/></clipPath>
  </defs>
  <circle cx="100" cy="100" r="95" fill="url(#bg_${id})"/>
  <g clip-path="url(#cl_${id})" filter="url(#sh_${id})">${body}</g>
  <circle cx="100" cy="100" r="92" fill="url(#sheen_${id})" pointer-events="none"/>
  <circle cx="100" cy="100" r="93.5" fill="none" stroke="url(#rim_${id})" stroke-width="4"/>
</svg>`;
}

function humanFace(id, skin1, skin2, skinSh, eyeC, smileY=118, beard=''){
  return `
  <defs>
    <radialGradient id="sk_${id}" cx="38%" cy="32%" r="65%">
      <stop offset="0%" stop-color="${skin1}"/>
      <stop offset="72%" stop-color="${skin2}"/>
      <stop offset="100%" stop-color="${skinSh}"/>
    </radialGradient>
  </defs>
  <!-- шея -->
  <path d="M84 132 L116 132 L118 158 Q100 166 82 158 Z" fill="${skinSh}"/>
  <path d="M86 132 L114 132 L114 152 Q100 158 86 152 Z" fill="url(#sk_${id})"/>
  <!-- уши -->
  <ellipse cx="56" cy="98" rx="9" ry="13" fill="${skinSh}"/>
  <ellipse cx="57" cy="97" rx="7" ry="10" fill="${skin2}"/>
  <ellipse cx="144" cy="98" rx="9" ry="13" fill="${skinSh}"/>
  <ellipse cx="143" cy="97" rx="7" ry="10" fill="${skin2}"/>
  <!-- голова -->
  <path d="M58 86 C58 50 142 50 142 86 C142 122 124 142 100 142 C76 142 58 122 58 86 Z" fill="url(#sk_${id})"/>
  <!-- румянец / объём щёк -->
  <ellipse cx="74" cy="109" rx="10" ry="6" fill="#ff7c6e" opacity=".18"/>
  <ellipse cx="126" cy="109" rx="10" ry="6" fill="#ff7c6e" opacity=".18"/>
  <!-- глаза с 3D-бликами -->
  <g>
    <ellipse cx="81" cy="95" rx="9.5" ry="10.5" fill="#fff"/>
    <circle cx="82" cy="96" r="6" fill="${eyeC}"/>
    <circle cx="82" cy="96" r="3.2" fill="#120e24"/>
    <circle cx="79.5" cy="93" r="2.2" fill="#fff"/>
    <circle cx="84.5" cy="98" r="1" fill="#fff" opacity=".8"/>
    <path d="M71 89 Q81 82 91 89" fill="none" stroke="#1b142d" stroke-width="2.4" stroke-linecap="round"/>

    <ellipse cx="119" cy="95" rx="9.5" ry="10.5" fill="#fff"/>
    <circle cx="118" cy="96" r="6" fill="${eyeC}"/>
    <circle cx="118" cy="96" r="3.2" fill="#120e24"/>
    <circle cx="115.5" cy="93" r="2.2" fill="#fff"/>
    <circle cx="120.5" cy="98" r="1" fill="#fff" opacity=".8"/>
    <path d="M109 89 Q119 82 129 89" fill="none" stroke="#1b142d" stroke-width="2.4" stroke-linecap="round"/>
  </g>
  <!-- нос с объёмной тенью -->
  <path d="M99 95 Q95 107 100 110 Q105 110 103 105" fill="none" stroke="${skinSh}" stroke-width="2.6" stroke-linecap="round"/>
  ${beard}
  <!-- уверенная улыбка -->
  <path d="M87 ${smileY} Q100 ${smileY+11} 113 ${smileY}" fill="#fff" stroke="#6c2d2c" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M88 ${smileY} Q100 ${smileY+3} 112 ${smileY}" fill="none" stroke="#6c2d2c" stroke-width="1.6"/>`;
}

const PORTRAITS = {
  /* 1. Майкл — харизматичный кинопродюсер в синем костюме */
  michael: wrap('michael','#3f8cff','#172566','#67b4ff',`
    <defs>
      <linearGradient id="suit_m" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2c63d6"/><stop offset="100%" stop-color="#132b6e"/></linearGradient>
      <linearGradient id="hair_m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3a334f"/><stop offset="100%" stop-color="#141122"/></linearGradient>
    </defs>
    <!-- пиджак и рубашка -->
    <path d="M26 200 C30 156 58 144 100 144 C142 144 170 156 174 200 Z" fill="url(#suit_m)"/>
    <path d="M82 146 L100 184 L118 146 Z" fill="#f5f8ff"/>
    <path d="M96 154 L104 154 L107 188 L100 196 L93 188 Z" fill="#ff5e5b"/>
    <path d="M74 146 L94 186 L82 188 L64 156 Z" fill="#3a78f2" opacity=".7"/>
    <path d="M126 146 L106 186 L118 188 L136 156 Z" fill="#1a3b8c" opacity=".8"/>
    ${humanFace('michael','#ffdfc4','#f2be98','#cf916c','#2c67c9',119,'<path d="M71 124 Q100 144 129 124 Q122 138 100 141 Q78 138 71 124 Z" fill="#2c243a" opacity=".16"/>')}
    <!-- брови -->
    <path d="M68 81 Q81 76 92 80" fill="none" stroke="#1e182e" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M108 80 Q119 76 132 81" fill="none" stroke="#1e182e" stroke-width="4.2" stroke-linecap="round"/>
    <!-- стильная укладка -->
    <path d="M55 88 C52 52 76 34 104 36 C134 38 148 54 145 88 C140 72 132 62 118 60 C96 58 76 62 64 76 Z" fill="url(#hair_m)"/>
    <path d="M72 44 Q102 36 126 48" fill="none" stroke="#6f6694" stroke-width="4" stroke-linecap="round" opacity=".55"/>
    <!-- стильные очки на лбу / акцент -->
    <rect x="65" y="54" width="30" height="14" rx="7" fill="#182246" stroke="#8fd3ff" stroke-width="2" opacity=".92"/>
    <rect x="105" y="54" width="30" height="14" rx="7" fill="#182246" stroke="#8fd3ff" stroke-width="2" opacity=".92"/>
    <line x1="95" y1="61" x2="105" y2="61" stroke="#8fd3ff" stroke-width="2.2"/>
  `),

  /* 2. Франклин — уличный гонщик в изумрудном бомбере */
  franklin: wrap('franklin','#2fd17c','#0f4232','#6ef7b2',`
    <defs>
      <linearGradient id="jac_f" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#29b86c"/><stop offset="100%" stop-color="#115c36"/></linearGradient>
    </defs>
    <path d="M26 200 C30 156 58 144 100 144 C142 144 170 156 174 200 Z" fill="url(#jac_f)"/>
    <path d="M84 146 L116 146 L114 200 L86 200 Z" fill="#f7fbff"/>
    <path d="M86 150 Q100 162 114 150" fill="none" stroke="#ffd166" stroke-width="3"/>
    ${humanFace('franklin','#b8784e','#955834','#6b3a1e','#422414',119)}
    <path d="M68 81 Q81 76 92 80" fill="none" stroke="#1b110c" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M108 80 Q119 76 132 81" fill="none" stroke="#1b110c" stroke-width="4.5" stroke-linecap="round"/>
    <!-- объёмная причёска -->
    <path d="M56 86 C52 50 74 34 100 34 C126 34 148 50 144 86 C138 68 124 58 100 58 C76 58 62 68 56 86 Z" fill="#1d130e"/>
    <circle cx="80" cy="44" r="9" fill="#2b1c15"/><circle cx="96" cy="39" r="10" fill="#2b1c15"/>
    <circle cx="114" cy="42" r="9" fill="#2b1c15"/><circle cx="126" cy="51" r="8" fill="#2b1c15"/>
  `),

  /* 3. Тревор — бесстрашный пилот-авиатор */
  trevor: wrap('trevor','#ff9f43','#7a2810','#ffd07b',`
    <defs>
      <linearGradient id="jac_t" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e07024"/><stop offset="100%" stop-color="#6e2e0c"/></linearGradient>
    </defs>
    <path d="M26 200 C30 156 58 144 100 144 C142 144 170 156 174 200 Z" fill="url(#jac_t)"/>
    <!-- меховой воротник авиатора -->
    <path d="M64 146 Q100 172 136 146 Q144 162 124 174 Q100 184 76 174 Q56 162 64 146 Z" fill="#f7e2c4"/>
    ${humanFace('trevor','#ffe0c2','#f0bc92','#c98c64','#357a5b',118,'<path d="M68 118 Q100 148 132 118 Q128 142 100 145 Q72 142 68 118 Z" fill="#7c4b27" opacity=".72"/>')}
    <path d="M68 80 Q81 74 92 81" fill="none" stroke="#5a3418" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M108 81 Q119 74 132 80" fill="none" stroke="#5a3418" stroke-width="4.2" stroke-linecap="round"/>
    <!-- взъерошенные волосы -->
    <path d="M55 86 C50 48 76 32 100 34 C128 32 150 50 145 86 L138 66 L124 58 L108 62 L92 56 L72 62 Z" fill="#6b3e1d"/>
    <!-- очки пилота на лбу -->
    <circle cx="82" cy="58" r="14" fill="#2c3e50" stroke="#ffd166" stroke-width="3.5"/>
    <circle cx="82" cy="58" r="9" fill="#56ccf2" opacity=".75"/>
    <circle cx="118" cy="58" r="14" fill="#2c3e50" stroke="#ffd166" stroke-width="3.5"/>
    <circle cx="118" cy="58" r="9" fill="#56ccf2" opacity=".75"/>
    <line x1="96" y1="58" x2="104" y2="58" stroke="#ffd166" stroke-width="4"/>
  `),

  /* 4. Кубо-строитель — 3D-герой с алмазным мечом и шлемом */
  builder: wrap('builder','#3dd67a','#124f40','#7affc2',`
    <rect x="44" y="142" width="112" height="62" rx="18" fill="#1e88e5"/>
    <rect x="64" y="148" width="72" height="52" rx="10" fill="#26c6da" opacity=".7"/>
    <!-- 3D-голова строителя -->
    <rect x="54" y="48" width="92" height="92" rx="22" fill="#f7c89e"/>
    <rect x="54" y="48" width="92" height="32" rx="16" fill="#5d3a1a"/>
    <rect x="54" y="66" width="14" height="24" rx="5" fill="#5d3a1a"/>
    <rect x="132" y="66" width="14" height="24" rx="5" fill="#5d3a1a"/>
    <!-- глаза -->
    <rect x="69" y="88" width="22" height="16" rx="5" fill="#fff"/>
    <rect x="78" y="90" width="11" height="12" rx="3" fill="#22a6b3"/>
    <circle cx="81" cy="93" r="2.5" fill="#fff"/>
    <rect x="109" y="88" width="22" height="16" rx="5" fill="#fff"/>
    <rect x="111" y="90" width="11" height="12" rx="3" fill="#22a6b3"/>
    <circle cx="114" cy="93" r="2.5" fill="#fff"/>
    <!-- улыбка -->
    <path d="M84 118 Q100 130 116 118" fill="#fff" stroke="#6c3a1f" stroke-width="3" stroke-linecap="round"/>
    <!-- светящийся алмазный кристалл на груди -->
    <polygon points="100,154 114,170 100,186 86,170" fill="#7df9ff" stroke="#fff" stroke-width="2.5"/>
  `),

  /* 5. Дракончик — объёмный огненно-золотой дракон */
  dragon: wrap('dragon','#ff6b4a','#6d1328','#ffb36b',`
    <defs>
      <radialGradient id="dr_b" cx="40%" cy="30%" r="65%"><stop offset="0%" stop-color="#ff6b4a"/><stop offset="65%" stop-color="#d62828"/><stop offset="100%" stop-color="#7a0e1b"/></radialGradient>
    </defs>
    <!-- золотые рога -->
    <path d="M68 62 Q52 28 74 30 Q78 46 84 56 Z" fill="#ffd166"/>
    <path d="M132 62 Q148 28 126 30 Q122 46 116 56 Z" fill="#ffd166"/>
    <!-- крылья за спиной -->
    <path d="M56 128 Q16 96 26 154 Q46 158 64 148 Z" fill="#ff9f1c"/>
    <path d="M144 128 Q184 96 174 154 Q154 158 136 148 Z" fill="#ff9f1c"/>
    <!-- тело и золотое пузико -->
    <ellipse cx="100" cy="166" rx="48" ry="42" fill="url(#dr_b)"/>
    <ellipse cx="100" cy="172" rx="28" ry="30" fill="#ffe082"/>
    <!-- голова -->
    <ellipse cx="100" cy="96" rx="48" ry="44" fill="url(#dr_b)"/>
    <!-- большие янтарные глаза -->
    <ellipse cx="80" cy="92" rx="12" ry="14" fill="#fff"/>
    <circle cx="82" cy="93" r="8" fill="#ff9f1c"/>
    <circle cx="82" cy="93" r="4.5" fill="#1a0b12"/>
    <circle cx="79" cy="89" r="3" fill="#fff"/>
    <ellipse cx="120" cy="92" rx="12" ry="14" fill="#fff"/>
    <circle cx="118" cy="93" r="8" fill="#ff9f1c"/>
    <circle cx="118" cy="93" r="4.5" fill="#1a0b12"/>
    <circle cx="115" cy="89" r="3" fill="#fff"/>
    <!-- мордочка и улыбка -->
    <circle cx="91" cy="110" r="2.8" fill="#590a14"/><circle cx="109" cy="110" r="2.8" fill="#590a14"/>
    <path d="M82 119 Q100 132 118 119" fill="none" stroke="#fff2cc" stroke-width="3.2" stroke-linecap="round"/>
  `),

  /* 6. Карманный монстрик — золотой огненный лисёнок */
  beast: wrap('beast','#ffd166','#994d00','#fff099',`
    <defs>
      <radialGradient id="bs_b" cx="38%" cy="30%" r="65%"><stop offset="0%" stop-color="#ffe169"/><stop offset="65%" stop-color="#f79d1e"/><stop offset="100%" stop-color="#b85300"/></radialGradient>
    </defs>
    <!-- большие пушистые уши -->
    <path d="M62 78 L42 26 L90 54 Z" fill="url(#bs_b)"/>
    <path d="M62 70 L50 38 L82 56 Z" fill="#fff3c4"/>
    <path d="M138 78 L158 26 L110 54 Z" fill="url(#bs_b)"/>
    <path d="M138 70 L150 38 L118 56 Z" fill="#fff3c4"/>
    <!-- тело и пушистая грива -->
    <ellipse cx="100" cy="168" rx="46" ry="40" fill="url(#bs_b)"/>
    <path d="M64 134 Q100 164 136 134 Q124 170 100 176 Q76 170 64 134 Z" fill="#fff6d6"/>
    <!-- голова -->
    <ellipse cx="100" cy="96" rx="46" ry="40" fill="url(#bs_b)"/>
    <ellipse cx="74" cy="108" rx="9" ry="7" fill="#ff595e" opacity=".75"/>
    <ellipse cx="126" cy="108" rx="9" ry="7" fill="#ff595e" opacity=".75"/>
    <!-- глаза -->
    <circle cx="81" cy="92" r="11" fill="#1d1429"/><circle cx="78" cy="88" r="3.8" fill="#fff"/><circle cx="84" cy="96" r="1.8" fill="#fff"/>
    <circle cx="119" cy="92" r="11" fill="#1d1429"/><circle cx="116" cy="88" r="3.8" fill="#fff"/><circle cx="122" cy="96" r="1.8" fill="#fff"/>
    <polygon points="96,104 104,104 100,109" fill="#3a1c00"/>
    <path d="M88 114 Q100 124 112 114" fill="none" stroke="#3a1c00" stroke-width="3" stroke-linecap="round"/>
  `),

  /* 7. Робо-боец — футуристичный кибер-герой */
  robot: wrap('robot','#38bdf8','#172a7a','#8ce8ff',`
    <defs>
      <linearGradient id="rb_m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0f7ff"/><stop offset="60%" stop-color="#93c5fd"/><stop offset="100%" stop-color="#2563eb"/></linearGradient>
    </defs>
    <!-- антенна -->
    <line x1="100" y1="26" x2="100" y2="50" stroke="#93c5fd" stroke-width="6" stroke-linecap="round"/>
    <circle cx="100" cy="24" r="9" fill="#38f9d7"/>
    <!-- корпус -->
    <rect x="44" y="142" width="112" height="62" rx="26" fill="url(#rb_m)"/>
    <circle cx="100" cy="172" r="16" fill="#0f172a" stroke="#38f9d7" stroke-width="4"/>
    <circle cx="100" cy="172" r="7" fill="#38f9d7"/>
    <!-- шлем / голова -->
    <rect x="46" y="48" width="108" height="88" rx="34" fill="url(#rb_m)"/>
    <rect x="60" y="68" width="80" height="48" rx="20" fill="#0f172a"/>
    <!-- светящиеся глаза-LED -->
    <ellipse cx="82" cy="92" rx="10" ry="12" fill="#38f9d7"/>
    <ellipse cx="118" cy="92" rx="10" ry="12" fill="#38f9d7"/>
    <circle cx="79" cy="87" r="3" fill="#fff"/><circle cx="115" cy="87" r="3" fill="#fff"/>
    <path d="M88 124 Q100 132 112 124" fill="none" stroke="#1e3a8a" stroke-width="3.5" stroke-linecap="round"/>
  `),

  /* 8. Ниндзя — мастер тени с золотой повязкой */
  ninja: wrap('ninja','#7c4dff','#1d104a','#c7a6ff',`
    <path d="M26 200 C30 154 58 142 100 142 C142 142 170 154 174 200 Z" fill="#1e1538"/>
    <path d="M74 146 L100 178 L126 146" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>
    <!-- капюшон ниндзя -->
    <ellipse cx="100" cy="94" rx="48" ry="48" fill="#231942"/>
    <path d="M62 84 Q100 76 138 84 L134 106 Q100 112 66 106 Z" fill="#fbd2ad"/>
    <!-- сияющие глаза -->
    <ellipse cx="83" cy="94" rx="9" ry="7" fill="#fff"/>
    <circle cx="84" cy="94" r="5" fill="#7c4dff"/><circle cx="82" cy="92" r="2" fill="#fff"/>
    <ellipse cx="117" cy="94" rx="9" ry="7" fill="#fff"/>
    <circle cx="116" cy="94" r="5" fill="#7c4dff"/><circle cx="114" cy="92" r="2" fill="#fff"/>
    <!-- золотая повязка и знак -->
    <rect x="52" y="64" width="96" height="14" rx="7" fill="#ffd166"/>
    <circle cx="100" cy="71" r="6" fill="#ef476f"/>
  `),

  /* 9. Волшебница — звёздная чародейка */
  fairy: wrap('fairy','#e879f9','#581c87','#f9a8d4',`
    <defs>
      <linearGradient id="dr_f" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c026d3"/><stop offset="100%" stop-color="#4c1d95"/></linearGradient>
    </defs>
    <!-- длинные сияющие волосы сзади -->
    <ellipse cx="100" cy="112" rx="58" ry="56" fill="#6b21a8"/>
    <path d="M28 200 C34 156 60 144 100 144 C140 144 166 156 172 200 Z" fill="url(#dr_f)"/>
    <polygon points="100,152 106,164 118,166 108,174 111,186 100,179 89,186 92,174 82,166 94,164" fill="#fde047"/>
    ${humanFace('fairy','#ffe4d6','#f7c6b0','#d99a82','#9333ea',119)}
    <!-- чёлка и корона -->
    <path d="M54 88 C56 48 144 48 146 88 C132 66 114 60 100 62 C86 60 68 66 54 88 Z" fill="#9333ea"/>
    <polygon points="74,56 84,34 100,48 116,34 126,56" fill="#fde047" stroke="#fff" stroke-width="2"/>
  `),

  /* 10. Панда-мастер — секретный герой кунг-фу */
  panda: wrap('panda','#34d399','#064e3b','#a7f3d0',`
    <circle cx="62" cy="54" r="20" fill="#18181b"/><circle cx="138" cy="54" r="20" fill="#18181b"/>
    <ellipse cx="100" cy="170" rx="52" ry="42" fill="#059669"/>
    <path d="M74 142 L100 182 L126 142" fill="none" stroke="#fde047" stroke-width="5"/>
    <ellipse cx="100" cy="96" rx="50" ry="44" fill="#fff"/>
    <ellipse cx="78" cy="94" rx="16" ry="18" transform="rotate(-14 78 94)" fill="#18181b"/>
    <ellipse cx="122" cy="94" rx="16" ry="18" transform="rotate(14 122 94)" fill="#18181b"/>
    <circle cx="80" cy="93" r="6" fill="#fff"/><circle cx="81" cy="93" r="3.2" fill="#10b981"/><circle cx="79" cy="91" r="1.5" fill="#fff"/>
    <circle cx="120" cy="93" r="6" fill="#fff"/><circle cx="119" cy="93" r="3.2" fill="#10b981"/><circle cx="117" cy="91" r="1.5" fill="#fff"/>
    <ellipse cx="100" cy="108" rx="7" ry="5" fill="#18181b"/>
    <path d="M88 118 Q100 128 112 118" fill="none" stroke="#18181b" stroke-width="3" stroke-linecap="round"/>
  `),

  /* 11. Царь обезьян — Сунь Укун в золотом обруче */
  monkey: wrap('monkey','#fbbf24','#78350f','#fde68a',`
    <circle cx="52" cy="94" r="16" fill="#b45309"/><circle cx="54" cy="94" r="10" fill="#fcd39d"/>
    <circle cx="148" cy="94" r="16" fill="#b45309"/><circle cx="146" cy="94" r="10" fill="#fcd39d"/>
    <path d="M28 200 C34 156 60 144 100 144 C140 144 166 156 172 200 Z" fill="#dc2626"/>
    <path d="M62 148 Q100 174 138 148" fill="none" stroke="#fbbf24" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="100" cy="96" rx="46" ry="44" fill="#92400e"/>
    <path d="M64 96 C64 72 86 68 100 80 C114 68 136 72 136 96 C136 124 120 138 100 138 C80 138 64 124 64 96 Z" fill="#fde0b6"/>
    <circle cx="82" cy="94" r="8" fill="#1c1917"/><circle cx="79" cy="91" r="2.8" fill="#fff"/>
    <circle cx="118" cy="94" r="8" fill="#1c1917"/><circle cx="115" cy="91" r="2.8" fill="#fff"/>
    <path d="M86 116 Q100 128 114 116" fill="none" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/>
    <!-- золотой обруч Сунь Укуна -->
    <path d="M58 64 Q100 50 142 64" fill="none" stroke="#fde047" stroke-width="7" stroke-linecap="round"/>
  `),

  /* 12. Тайконавт — космический герой */
  taiko: wrap('taiko','#38bdf8','#0c2461','#bae6fd',`
    <path d="M26 200 C30 156 58 142 100 142 C142 142 170 156 174 200 Z" fill="#f1f5f9"/>
    <rect x="76" y="156" width="48" height="28" rx="8" fill="#0284c7"/>
    <circle cx="88" cy="170" r="4" fill="#fde047"/><circle cx="100" cy="170" r="4" fill="#34d399"/><circle cx="112" cy="170" r="4" fill="#f43f5e"/>
    <!-- космический шлем -->
    <circle cx="100" cy="94" r="54" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
    <ellipse cx="100" cy="94" rx="40" ry="34" fill="#0f172a"/>
    <ellipse cx="100" cy="94" rx="36" ry="30" fill="#1e3a8a"/>
    <path d="M74 78 Q92 66 114 74" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <circle cx="86" cy="96" r="5.5" fill="#fde047"/><circle cx="114" cy="96" r="5.5" fill="#fde047"/>
    <path d="M90 110 Q100 117 110 110" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
  `),

  /* 13. Нефритовый дракон — легендарный небесный дракон */
  jade: wrap('jade','#22c55e','#064e3b','#86efac',`
    <path d="M66 60 Q50 26 74 30 Q78 46 84 56 Z" fill="#fde047"/>
    <path d="M134 60 Q150 26 126 30 Q122 46 116 56 Z" fill="#fde047"/>
    <ellipse cx="100" cy="168" rx="48" ry="42" fill="#16a34a"/>
    <ellipse cx="100" cy="174" rx="28" ry="30" fill="#bbf7d0"/>
    <ellipse cx="100" cy="96" rx="48" ry="44" fill="#15803d"/>
    <ellipse cx="80" cy="92" rx="12" ry="14" fill="#fff"/>
    <circle cx="82" cy="93" r="7.5" fill="#facc15"/><circle cx="82" cy="93" r="4" fill="#052e16"/><circle cx="79" cy="89" r="3" fill="#fff"/>
    <ellipse cx="120" cy="92" rx="12" ry="14" fill="#fff"/>
    <circle cx="118" cy="93" r="7.5" fill="#facc15"/><circle cx="118" cy="93" r="4" fill="#052e16"/><circle cx="115" cy="89" r="3" fill="#fff"/>
    <!-- золотые усы китайского дракона -->
    <path d="M74 114 Q48 118 40 134" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
    <path d="M126 114 Q152 118 160 134" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
    <path d="M84 120 Q100 130 116 120" fill="none" stroke="#dcfce7" stroke-width="3.2" stroke-linecap="round"/>
  `)
};

const REAL_3D = new Set(['franklin','michael','trevor','builder','dragon','beast','robot','ninja','fairy']);

global.HERO_PORTRAIT = function(id){
  if (REAL_3D.has(id)) {
    return `<img class="hero-img" src="heroes/${id}.webp" alt="${id}" loading="eager">`;
  }
  return PORTRAITS[id] || PORTRAITS.michael;
};
})(typeof window!=='undefined'?window:globalThis);
