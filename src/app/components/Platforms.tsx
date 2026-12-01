import { ArrowUpRight } from 'lucide-react';
import { useLang, i18n, tx } from './i18n';
import { PLATFORMS } from '../data/site';

/**
 * Registered freelance profiles. The URLs come from SITE data and are used
 * verbatim — no redirects, no tracking parameters added by this site.
 */
export function Platforms() {
  const { lang } = useLang();

  return (
    <section id="platforms" className="py-20 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 0%, rgba(6, 182, 212, 0.06) 0%, transparent 70%)' }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-9">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] mb-4"
            style={{
              background: 'rgba(6, 182, 212, 0.08)',
              border: '1px solid rgba(6, 182, 212, 0.26)',
              color: '#67e8f9',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            {tx(i18n.platforms.badge, lang)}
          </div>
          <h2
            className="text-2xl sm:text-[1.9rem] mb-3"
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontWeight: 700,
              color: '#f1f5f9',
              lineHeight: 1.25,
            }}
          >
            {tx(i18n.platforms.title, lang)}
          </h2>
          <p className="text-[13.5px] max-w-xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
            {tx(i18n.platforms.subtitle, lang)}
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 list-none p-0 m-0">
          {PLATFORMS.map(p => (
            <li key={p.key} className="h-full">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-2.5 rounded-xl px-4 py-4 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'rgba(12, 18, 40, 0.72)',
                  border: '1px solid rgba(148, 163, 184, 0.16)',
                  textDecoration: 'none',
                }}
                aria-label={`${p.name} — ${tx(i18n.platforms.view, lang)} (${tx(i18n.platforms.opensNewTab, lang)})`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[13px]"
                    style={{
                      background: `${p.accent}1f`,
                      border: `1px solid ${p.accent}55`,
                      color: p.accent,
                      fontFamily: 'JetBrains Mono, monospace',
                      fontWeight: 700,
                    }}
                  >
                    {p.name.slice(0, 1)}
                  </span>
                  <ArrowUpRight
                    size={14}
                    style={{ color: '#64748b' }}
                    className="transition-colors group-hover:text-cyan-300"
                  />
                </div>

                <div>
                  <div className="text-[13.5px] mb-0.5" style={{ color: '#f1f5f9', fontWeight: 600 }}>
                    {p.name}
                  </div>
                  <div
                    className="text-[10.5px] truncate"
                    style={{ color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}
                    title={p.handle}
                  >
                    {p.handle}
                  </div>
                </div>

                <p className="text-[11.5px] leading-snug mt-auto" style={{ color: '#8fa0b8' }}>
                  {tx(p.note, lang)}
                </p>
              </a>
            </li>
          ))}
        </ul>

        <p className="text-center text-[11px] mt-5" style={{ color: '#475569' }}>
          {tx(i18n.platforms.disclaimer, lang)}
        </p>
      </div>
    </section>
  );
}
