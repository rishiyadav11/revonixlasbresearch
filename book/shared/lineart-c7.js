/* Hardware drawings for the Class 7+ workbooks (Arduino, servo, sensors). */
Object.assign(LA, {
  arduino: `<rect x="8" y="20" width="84" height="60" rx="4"/><rect x="8" y="34" width="14" height="16"/><rect x="8" y="58" width="12" height="12"/><rect x="44" y="40" width="30" height="12"/>${Array.from({ length: 10 }, (_, k) => `<rect x="${30 + k * 6}" y="24" width="3" height="5" fill="#111"/>`).join("")}${Array.from({ length: 6 }, (_, k) => `<rect x="${50 + k * 6}" y="70" width="3" height="5" fill="#111"/>`).join("")}`,
  servo: `<rect x="14" y="36" width="56" height="34" rx="3"/><circle cx="56" cy="36" r="8"/><path d="M56 36 L92 22" stroke-width="5"/><path d="M14 52 H6 M14 60 H6"/>`,
  ultrasonic: `<rect x="8" y="30" width="84" height="40" rx="3"/><circle cx="30" cy="50" r="13"/><circle cx="70" cy="50" r="13"/><circle cx="30" cy="50" r="6"/><circle cx="70" cy="50" r="6"/><path d="M36 76 V88 M46 76 V88 M54 76 V88 M64 76 V88"/>`,
  lcd: `<rect x="6" y="24" width="88" height="50" rx="3"/><rect x="14" y="32" width="72" height="30"/><path d="M20 42 H58 M20 52 H44"/>`,
  dustbin: `<path d="M24 34 H76 L70 90 H30 Z"/><path d="M20 34 L48 14 Q52 12 56 14 L82 26"/><path d="M40 46 V80 M50 46 V80 M60 46 V80"/>`,
  car: `<path d="M10 64 V52 Q12 44 22 44 L32 30 H66 L78 44 Q90 44 90 54 V64 Z"/><circle cx="28" cy="66" r="8"/><circle cx="72" cy="66" r="8"/><path d="M36 34 H50 V44 H30 Z M56 34 H64 L72 44 H56 Z"/>`,
});
