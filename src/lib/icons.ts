import * as simpleIcons from 'simple-icons';

interface BrandIcon {
  title: string;
  path: string;
}

const bySlug = new Map<string, BrandIcon>();
for (const icon of Object.values(simpleIcons)) {
  if (typeof icon === 'object' && 'slug' in icon) {
    bySlug.set(icon.slug, { title: icon.title, path: icon.path });
  }
}

/** Ícone de marca do Simple Icons (CC0) pelo slug. Roda só no build. */
export function getBrandIcon(slug: string | null): BrandIcon | null {
  if (!slug) return null;
  return bySlug.get(slug) ?? null;
}

/** Ícones de interface (traço 24x24, desenhados para este projeto). */
export const uiIcons = {
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  arrowDown: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  pulse: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  badge: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  // Serviços: arquitetura (nós ligados), FinOps (gráfico em queda), IaC (camadas), pipeline (etapas).
  architecture:
    '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
  finops: '<path d="M4 4v16h16"/><path d="m8 8 4 4 3-2 5 6M20 12v4h-4"/>',
  iac: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12.5 9 5 9-5M3 17l9 5 9-5"/>',
  pipeline:
    '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12H11c3 0 2.5-6 5.5-6M11 12c3 0 2.5 6 5.5 6"/>',
} as const;

export type UiIconName = keyof typeof uiIcons;
