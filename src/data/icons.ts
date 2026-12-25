/** SVG bodies for the Icon component. `line` = stroke width for line icons; brand marks carry their own token colours. */
export const icons = {
  arrow: { vb: '0 0 16 16', line: 1.6, body: '<path d="M3 8h10M9 4l4 4-4 4"/>' },
  'check-circle': { vb: '0 0 20 20', line: 1.5, own: true, body: '<circle cx="10" cy="10" r="8.5"/><path d="M6.5 10.2l2.4 2.4 4.6-5"/>' },
  tick: { vb: '0 0 16 16', line: 1.4, body: '<circle cx="8" cy="8" r="6.6"/><path d="M5.2 8.2l1.9 1.9 3.8-4"/>' },
  cross: { vb: '0 0 16 16', line: 1.6, cap: true, body: '<path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/>' },
  flask: { vb: '0 0 18 18', line: 1.5, body: '<path d="M7 1.5h4M8 1.5v5L3.2 14.3A1.5 1.5 0 004.5 16.5h9a1.5 1.5 0 001.3-2.2L10 6.5v-5M5 11h8"/>' },
  'calendar-check': { vb: '0 0 20 20', line: 1.5, own: true, body: '<rect x="2.5" y="4" width="15" height="13.5" rx="2"/><path d="M2.5 8h15M6.5 2v4M13.5 2v4M7 12.5l2 2 4-4"/>' },
  person: { vb: '0 0 18 18', body: '<circle cx="9" cy="6" r="3.2"/><path d="M2.5 16c.6-3.4 3.3-5.3 6.5-5.3s5.9 1.9 6.5 5.3z"/>' },
  search: { vb: '0 0 16 16', line: 1.5, own: true, plain: true, body: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>' },
  'trend-up': { vb: '0 0 16 16', line: 1.5, own: true, plain: true, body: '<path d="M2 12l4-4 3 3 5-6"/>' },
  lines: { vb: '0 0 16 16', line: 1.5, own: true, plain: true, body: '<path d="M3 4h10M3 8h10M3 12h6"/>' },
  'trend-down': { vb: '0 0 18 12', line: 1.5, own: true, body: '<path d="M1 1l5.5 5.5 3.5-3.5L17 10M17 5v5h-5"/>' },
  chart: { vb: '0 0 24 24', line: 1.5, plain: true, body: '<path d="M3 21h18M3 21V3"/><path d="M6 16l4-5 3 3 6-7"/>' },
  filter: { vb: '0 0 24 24', line: 1.7, body: '<path d="M3 5h18l-7 8v5l-4 2v-7z"/>' },
  pulse: { vb: '0 0 24 24', line: 1.7, body: '<path d="M2 12h4l3-7 4 14 3-7h6"/>' },
  'person-check': { vb: '0 0 24 24', line: 1.7, body: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/><path d="M16.5 3.5l1.5 1.5 3-3"/>' },
  'mic-off': { vb: '0 0 24 24', line: 2, body: '<path d="M9 9v3a3 3 0 0 0 5.1 2.1M15 9.3V5a3 3 0 0 0-5.9-.8M19 11a7 7 0 0 1-1.1 3.8M5 11a7 7 0 0 0 11.5 5.4M12 18v3M3 3l18 18"/>' },
  quote: { vb: '0 0 24 20', line: 1.6, body: '<path d="M10 2H2v8h8zM10 10c0 4-2 6.5-5.5 8M22 2h-8v8h8zM22 10c0 4-2 6.5-5.5 8"/>' },
  'mail-solid': { vb: '0 0 32 32', solid: true, body: '<rect class="fill-indigo" x="4" y="7" width="24" height="18" rx="1.5"/><path class="fill-white" d="M4 8.5l12 9.5 12-9.5v2.6L16 20.6 4 11.1z"/>' },
  'linkedin-solid': { vb: '0 0 32 32', solid: true, body: '<rect class="fill-indigo" x="5" y="5" width="22" height="22" rx="2"/><path class="fill-white" d="M9 13.3h3V23H9zM10.5 8.5a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM14 13.3h2.9v1.3c.4-.8 1.5-1.6 3-1.6 3.1 0 3.6 2 3.6 4.7V23h-3v-4.7c0-1.1 0-2.5-1.5-2.5S17 17 17 18.2V23h-3z"/>' },
  'phone-solid': { vb: '0 0 24 24', solid: true, body: '<path class="fill-indigo" d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .7-.2 1z"/>' },
  menu: { vb: '0 0 20 14', line: 1.6, own: true, cap: true, body: '<path d="M1 1h18M1 7h18M1 13h18"/>' },
  mail: { vb: '0 0 26 20', brand: true, body: (w: number) => `<rect class="stroke-indigo" x="1" y="1" width="24" height="18" rx="3" stroke-width="${w}"/><path class="stroke-indigo" d="M2 3l11 8 11-8" stroke-width="${w}" stroke-linejoin="round"/>` },
  linkedin: { vb: '0 0 24 24', brand: true, solid: true, body: () => '<rect class="fill-linkedin" width="24" height="24" rx="4"/><path class="fill-white" d="M6.5 9.5h2.6V18H6.5zM7.8 5.3a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM10.8 9.5h2.5v1.2c.4-.7 1.3-1.4 2.6-1.4 2.7 0 3.2 1.8 3.2 4.1V18h-2.6v-4c0-1 0-2.2-1.3-2.2s-1.6 1-1.6 2.1V18h-2.6z"/>' },
  phone: { vb: '0 0 24 24', brand: true, body: (w: number) => `<path class="stroke-success" d="M5 3.5h3.2l1.6 4-2 1.3a10.5 10.5 0 005.4 5.4l1.3-2 4 1.6V17a2 2 0 01-2.2 2A15.5 15.5 0 013 5.7 2 2 0 015 3.5z" stroke-width="${w}" stroke-linejoin="round"/>` },
} as const;

export type IconName = keyof typeof icons;
