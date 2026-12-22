import { CARD_SIZES, photoSrcset } from '../lib/photo-sizes';
import { Fragment, useEffect, useMemo, useState } from 'react';
import type { CollectionEntry } from 'astro:content';
import { localePath, type Locale } from '../lib/locales';
import { COMPARE_QUICK, COMPARE_DESIGN, COMPARE_EXPERIENCE, DESIGN_EDITORIAL, type t } from '../lib/ui-strings';
import { buildCompareGroups } from '../lib/specs';
import { museumImageCredit } from '../lib/image-attribution';
import { matchesPhoneSearch, normalizePhoneSearch } from '../lib/phone-search-match';
import { readFavorites, toggleFavorite, FAVORITES_CHANGED_EVENT } from '../scripts/favorites';

type PhoneData = CollectionEntry<'phones'>['data'];
type Strings = ReturnType<typeof t>;

export interface ComparePhoneLite {
  slug: string;
  data: PhoneData;
}

interface Props {
  phones: ComparePhoneLite[];
  locale: Locale;
  strings: Strings;
}

type Slot = 'a' | 'b';

function PlaceholderIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <g transform="translate(58 30.75) scale(1.3125 1.5)">
        <path fill="currentColor" fillRule="evenodd" d="M41 3a2 2 0 0 1 2 2v3h-4V5a2 2 0 0 1 2-2ZM24 8h16a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V16a8 8 0 0 1 8-8ZM22 16v20h20V16ZM24 38v4h4v-4ZM30 38v4h4v-4ZM36 38v4h4v-4ZM24 43v4h4v-4ZM30 43v4h4v-4ZM36 43v4h4v-4ZM24 48v4h4v-4ZM30 48v4h4v-4ZM36 48v4h4v-4Z" />
        <rect x="22" y="16" width="20" height="20" fill="currentColor" opacity=".4" />
      </g>
    </svg>
  );
}

function matches(phone: ComparePhoneLite, terms: string[]): boolean {
  return matchesPhoneSearch(terms, normalizePhoneSearch(`${phone.data.brand} ${phone.data.model} ${phone.data.year}`));
}

export default function CompareIsland({ phones, locale, strings }: Props) {
  const [selected, setSelected] = useState<Record<Slot, string | null>>({ a: null, b: null });
  const [query, setQuery] = useState<Record<Slot, string>>({ a: '', b: '' });
  const [ready, setReady] = useState(false);
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [shareUrl, setShareUrl] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const editorial = DESIGN_EDITORIAL[locale];
  const design = COMPARE_DESIGN[locale];
  const experience = COMPARE_EXPERIENCE[locale];
  const bySlug = useMemo(() => new Map(phones.map((p) => [p.slug, p])), [phones]);
  const featuredPairs = [
    { a:'siemens-a65', b:'siemens-sxg75', uk:'На A65 головними були дзвінки й SMS. SXG75 додав відеодзвінки через UMTS і навігацію з GPS.', ru:'У A65 в центре были звонки и SMS. SXG75 добавил видеозвонки через UMTS и навигацию с GPS.', en:'The A65 focused on calls and texts. The SXG75 added video calls over UMTS and GPS navigation.' },
    { a:'nokia-6800', b:'siemens-sk65', uk:'Nokia 6800 розкладала клавіатуру навколо екрана, а SK65 відкривав QWERTY поворотом корпусу.', ru:'Nokia 6800 раскладывала клавиатуру вокруг экрана, а SK65 открывал QWERTY поворотом корпуса.', en:'The Nokia 6800 unfolded its keyboard around the screen. The SK65 exposed its QWERTY keys with a twist.' },
    { a:'nokia-n70', b:'sony-ericsson-k750i', uk:'В обох зйомка починалася зі зсуву шторки. У N70 була також фронтальна камера для відеодзвінків, а K750i мав автофокус для знімків зблизька.', ru:'В обоих съёмка начиналась со сдвига шторки. У N70 была и фронтальная камера для видеозвонков, а K750i получил автофокус для близких планов.', en:'Sliding open the lens cover started the camera on both. The N70 also offered a front camera for video calls, while the K750i offered autofocus for close-ups.' },
  ];
  const suggestedMatchups = featuredPairs.flatMap(pair => {
    const first = bySlug.get(pair.a);
    const second = bySlug.get(pair.b);
    return first && second ? [{ first, second, story: pair[locale] }] : [];
  });
  const pairNotes = [
    ...featuredPairs,
    { a:'nokia-3250', b:'sony-ericsson-k750i', uk:'У Nokia 3250 поворот блока відкриває музичні клавіші, а в K750i зсув шторки об’єктива запускає камеру.', ru:'У Nokia 3250 поворот блока открывает музыкальные клавиши, а у K750i сдвиг шторки объектива запускает камеру.', en:'Twist the Nokia 3250 to uncover its music keys, or slide open the K750i lens cover to launch its camera.' },
    { a:'nokia-3210', b:'nokia-3310', uk:'Nokia 3210 зробила SMS зручнішими завдяки T9, а 3310 дозволяла писати довші повідомлення.', ru:'Nokia 3210 упростила набор SMS с помощью T9, а 3310 позволяла писать более длинные сообщения.', en:'The Nokia 3210 made texting easier with T9, while the 3310 let you compose longer messages.' },
    { a:'sony-ericsson-w800i', b:'motorola-rokr-e1', uk:'W800i давав швидкий доступ до Walkman окремою клавішею, а ROKR E1 переносив музику з настільного iTunes.', ru:'W800i открывал Walkman отдельной клавишей, а ROKR E1 переносил музыку из настольного iTunes.', en:'The W800i opened Walkman with a dedicated key, while the ROKR E1 brought over music from desktop iTunes.' },
    { a:'motorola-razr-v3', b:'nokia-n95', uk:'RAZR V3 відкривався як розкладачка, а двобічний слайдер N95 відкривав цифрові або музичні клавіші.', ru:'RAZR V3 раскрывался как раскладушка, а двусторонний слайдер N95 открывал цифровые или музыкальные клавиши.', en:'The RAZR V3 flipped open, while sliding the N95 in either direction revealed number keys or media controls.' },
  ];

  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>('.site-header');
    if (!header) return;
    const measure = () => {
      const height = header.offsetHeight + (parseFloat(getComputedStyle(header).top) || 0);
      root.style.setProperty('--compare-header-offset', `${height + 4}px`);
    };
    const resize = new ResizeObserver(measure);
    resize.observe(header);
    const edition = new MutationObserver(measure);
    edition.observe(root, { attributes: true, attributeFilter: ['data-design'] });
    window.addEventListener('resize', measure);
    measure();
    return () => { resize.disconnect(); edition.disconnect(); window.removeEventListener('resize', measure); root.style.removeProperty('--compare-header-offset'); };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const a = params.get('a');
    const b = params.get('b');
    setSelected({
      a: a && bySlug.has(a) ? a : null,
      b: b && b !== a && bySlug.has(b) ? b : null,
    });
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setFavorites(readFavorites());
    const onFavoritesChanged = () => setFavorites(readFavorites());
    document.addEventListener(FAVORITES_CHANGED_EVENT, onFavoritesChanged);
    return () => document.removeEventListener(FAVORITES_CHANGED_EVENT, onFavoritesChanged);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams();
    if (selected.a) params.set('a', selected.a);
    if (selected.b) params.set('b', selected.b);
    const qs = params.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ''}`;
    window.history.replaceState(null, '', url);
    setCopyState('idle');
  }, [selected.a, selected.b, ready]);

  const select = (slot: Slot, slug: string) => {
    setSelected((prev) => ({ ...prev, [slot]: slug }));
    setQuery((prev) => ({ ...prev, [slot]: '' }));
    requestAnimationFrame(() => document.getElementById(`phone-selected-${slot}`)?.focus());
  };
  const clear = (slot: Slot) => setSelected((prev) => ({ ...prev, [slot]: null }));
  const swap = () => setSelected((prev) => ({ a: prev.b, b: prev.a }));
  const resetComparison = () => {
    setSelected({ a: null, b: null });
    setQuery({ a: '', b: '' });
    setDifferencesOnly(false);
    requestAnimationFrame(() => document.getElementById('phone-search-a')?.focus());
  };
  const copyLink = async () => {
    const url = window.location.href;
    setShareUrl(url);
    try {
      await navigator.clipboard.writeText(url);
      setCopyState('copied');
    } catch {
      setCopyState('manual');
    }
  };
  const quickPhones = (other: string | null) => {
    const curated = ['siemens-sk65', 'nokia-6800', 'sony-ericsson-k750i', 'nokia-n70', 'siemens-a65', 'siemens-sxg75'];
    const opposite = other ? bySlug.get(other) : undefined;
    const sameBrand = opposite ? phones.filter((p) => p.data.year <= 2007 && p.data.brand === opposite.data.brand && p.slug !== other)
      .sort((a, b) => Math.abs(a.data.year - opposite.data.year) - Math.abs(b.data.year - opposite.data.year))
      .slice(0, 2).map((p) => p.slug) : [];
    return [...new Set([...sameBrand, ...curated])].filter((slug) => slug !== other && bySlug.has(slug))
      .slice(0, 4).map((slug) => bySlug.get(slug)!);
  };

  const phoneA = selected.a ? bySlug.get(selected.a) : undefined;
  const phoneB = selected.b ? bySlug.get(selected.b) : undefined;
  const pairNote = pairNotes.find(({ a, b }) => (selected.a === a && selected.b === b) || (selected.a === b && selected.b === a))?.[locale];

  const groups = useMemo(() => {
    if (!phoneA || !phoneB) return [];
    return buildCompareGroups(phoneA.data, phoneB.data, strings);
  }, [phoneA, phoneB, strings]);

  const highlights = groups.flatMap((group) => group.rows).filter((row) =>
    [strings.specs.display, strings.specs.camera, strings.specs.weight].some((label) => label === row.label) && row.a && row.b);
  const visibleGroups = groups.map((group) => ({ ...group, rows: group.rows.filter((row) => !differencesOnly || row.a !== row.b) })).filter((group) => group.rows.length);
  const rowCount = visibleGroups.reduce((count, group) => count + group.rows.length, 0);
  const termsA = normalizePhoneSearch(query.a).split(' ').filter(Boolean);
  const termsB = normalizePhoneSearch(query.b).split(' ').filter(Boolean);

  return (
    <div>
      <div className={`compare-slots grid items-stretch gap-3 sm:grid-cols-2 sm:gap-4 ${phoneA && phoneB ? 'grid-cols-2' : 'grid-cols-1'}`}>
        <PhoneSlot
          slot="a"
          phone={phoneA}
          query={query.a}
          onQueryChange={(v) => setQuery((prev) => ({ ...prev, a: v }))}
          onSelect={(slug) => select('a', slug)}
          onClear={() => clear('a')}
          candidates={phones.filter((p) => p.slug !== selected.b && matches(p, termsA)).slice(0, 8)}
          quickPhones={quickPhones(selected.b)}
          placeholder={strings.compare.pickA}
          locale={locale}
          strings={strings}
          isFavorite={phoneA ? favorites.has(phoneA.slug) : false}
          onToggleFavorite={() => phoneA && setFavorites(toggleFavorite(phoneA.slug))}
        />
        <PhoneSlot
          slot="b"
          phone={phoneB}
          query={query.b}
          onQueryChange={(v) => setQuery((prev) => ({ ...prev, b: v }))}
          onSelect={(slug) => select('b', slug)}
          onClear={() => clear('b')}
          candidates={phones.filter((p) => p.slug !== selected.a && matches(p, termsB)).slice(0, 8)}
          quickPhones={quickPhones(selected.a)}
          placeholder={strings.compare.pickB}
          locale={locale}
          isFavorite={phoneB ? favorites.has(phoneB.slug) : false}
          onToggleFavorite={() => phoneB && setFavorites(toggleFavorite(phoneB.slug))}
          strings={strings}
        />
      </div>

      {phoneA && phoneB ? (
        <div className="mt-6">
          {pairNote && (
            <p className="mb-5 border-s-2 border-orange-500 bg-neutral-900 px-4 py-3 text-sm leading-relaxed text-neutral-200">
              {pairNote}
            </p>
          )}
          {highlights.length > 0 && <details className="compare-summary mb-5 border-y border-neutral-800">
            <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-neutral-300">{editorial.overview}</summary>
            <div className="compare-overview">
              <div className="compare-overview-row text-xs font-semibold text-neutral-500"><span aria-hidden="true"></span><span>{phoneA.data.model}</span><span>{phoneB.data.model}</span></div>
              {highlights.map((row) => <div key={row.label} className="compare-overview-row">
                <p className="text-xs font-semibold text-neutral-500">{row.label}</p>
                <p className="min-w-0 text-sm text-neutral-200">{row.a}</p>
                <p className="min-w-0 text-sm text-neutral-200">{row.b}</p>
              </div>)}
            </div>
          </details>}
          <div className="compare-actions mb-4 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={swap}
            className="control-button compare-action-icon"
            title={strings.compare.swap}
            aria-label={strings.compare.swap}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
              <g className="icon-edition-magazine"><path d="M4 7h15l-3-3M20 17H5l3 3" /></g><g className="icon-edition-modern"><path d="M3 8h13M16 4.5 21.5 8 16 11.5zM21 16H8M8 12.5 2.5 16 8 19.5z" /></g>
            </svg>
            <span>{strings.compare.swap}</span>
          </button>
          <button type="button" className="control-button compare-action-icon" title={editorial.differences} aria-label={editorial.differences} aria-pressed={differencesOnly} onClick={() => setDifferencesOnly(!differencesOnly)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
              <g className="icon-edition-magazine"><path d="M4 5h16l-6.5 7.2V19l-3 1v-7.8L4 5Z" /></g><g className="icon-edition-modern"><path d="M5 9h14M5 15h14M16 4 8 20" /></g>
            </svg>
            <span>{editorial.differences}</span>
          </button>
          <button type="button" className="control-button compare-action-icon" title={editorial.copyLink} aria-label={editorial.copyLink} onClick={copyLink}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
              <g className="icon-edition-magazine"><rect x="8" y="8" width="12" height="12" rx="1.5" />
              <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" /></g><g className="icon-edition-modern"><path d="M10 5H3v14h7M14 5h7v14h-7M8 12h8" /></g>
            </svg>
            <span>{editorial.copyLink}</span>
          </button>
          <button type="button" className="control-button compare-action-icon" title={strings.compare.reset} aria-label={strings.compare.reset} onClick={resetComparison}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
              <g className="icon-edition-magazine"><path d="M4 7v5h5M5.2 12a7 7 0 1 0 2-5" /></g><g className="icon-edition-modern"><path d="M13 6H4v14h16V6M13 2.5v7L18 6z" /></g>
            </svg>
            <span>{strings.compare.reset}</span>
          </button>
          </div>
          <p role="status" className="text-sm text-orange-500">{copyState === 'copied' ? editorial.copied : copyState === 'manual' ? editorial.manualCopy : ''}</p>
          {copyState === 'manual' && <input readOnly aria-label={editorial.copyLink} value={shareUrl} onFocus={(event) => event.target.select()} className="mb-4 w-full rounded-sm border border-neutral-700 bg-neutral-900 p-3 text-base" />}
          <h2 className="section-label mb-3 mt-6">{experience.specs}</h2>
          <p className="mb-4 max-w-3xl text-xs leading-relaxed text-neutral-400">{experience.note}</p>
          <p className="mb-3 text-xs tabular-nums text-neutral-500" role="status">{design.rows.replace('{count}', String(rowCount))}</p>
          {rowCount === 0 && <p className="mb-4 border border-neutral-700 p-4 text-sm text-neutral-300">{design.identical}</p>}
          <div className="compare-table rounded-sm border border-neutral-700 bg-neutral-950/20 text-sm lg:text-base" role="table" aria-label={`${phoneA.data.brand} ${phoneA.data.model} / ${phoneB.data.brand} ${phoneB.data.model}`}>
            <div role="row" className="compare-table-head grid grid-cols-[6.5rem_minmax(0,1fr)_minmax(0,1fr)] border-b-2 border-orange-500 bg-neutral-900 sm:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)]">
              <div role="columnheader" className="flex items-end px-2 py-3 text-[0.6rem] leading-snug font-bold tracking-wide text-neutral-400 uppercase sm:px-3 lg:text-xs">
                {strings.compare.tableHead.characteristic}
              </div>
              <div role="columnheader" className="min-w-0 border-l border-neutral-700 px-2 py-3 sm:px-3">
                <span className="block text-[0.6rem] font-semibold tracking-wide text-neutral-400 uppercase lg:text-xs">A · {phoneA.data.brand} · {phoneA.data.year}</span>
                <span className="mt-1 block leading-tight font-bold text-neutral-100 lg:text-lg">{phoneA.data.model}</span>
              </div>
              <div role="columnheader" className="min-w-0 border-l border-neutral-700 px-2 py-3 sm:px-3">
                <span className="block text-[0.6rem] font-semibold tracking-wide text-neutral-400 uppercase lg:text-xs">B · {phoneB.data.brand} · {phoneB.data.year}</span>
                <span className="mt-1 block leading-tight font-bold text-neutral-100 lg:text-lg">{phoneB.data.model}</span>
              </div>
            </div>
            {visibleGroups.map((group, gi) => (
              <div key={gi} role="rowgroup" className={gi > 0 ? 'border-t-2 border-neutral-700' : ''}>
                {group.rows.map((row, i) => (
                  <div
                    key={row.label}
                    role="row"
                    className={`compare-spec-row grid grid-cols-[6.5rem_minmax(0,1fr)_minmax(0,1fr)] border-b border-neutral-700 last:border-b-0 sm:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)] ${i % 2 === 1 ? 'bg-neutral-900/50' : ''} ${row.a != null && row.b != null && row.a !== row.b ? 'compare-different' : ''}`}
                  >
                    <div role="rowheader" className="border-r border-neutral-700 bg-neutral-900/70 px-2 py-3 text-left align-top text-[0.65rem] leading-snug font-bold tracking-wide text-neutral-400 uppercase sm:px-3 lg:text-xs">
                      {row.label}
                    </div>
                    <div role="cell" className="min-w-0 border-r border-neutral-700 px-2 py-3 leading-relaxed text-neutral-100 sm:px-3">
                      {row.a ?? <span className="text-xs text-neutral-500">{editorial.unknown}</span>}
                    </div>
                    <div role="cell" className="min-w-0 px-2 py-3 leading-relaxed text-neutral-100 sm:px-3">
                      {row.b ?? <span className="text-xs text-neutral-500">{editorial.unknown}</span>}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <p className={`text-center text-neutral-500 ${!phoneA && !phoneB && suggestedMatchups.length > 0 ? 'compare-pairs-hint' : ''}`}>{phoneA || phoneB ? experience.missing : strings.compare.empty}</p>
          {!phoneA && !phoneB && suggestedMatchups.length > 0 && (
            <section className="compare-pairs mx-auto mt-8 max-w-3xl">
              <h2 className="mb-3 text-sm font-semibold tracking-wide text-neutral-400">{strings.compare.suggestedTitle}</h2>
              <ul className="grid gap-3 sm:grid-cols-3">
                {suggestedMatchups.map(({ first, second, story }) => (
                  <li key={`${first.slug}-${second.slug}`}>
                    <a
                      href={`?a=${encodeURIComponent(first.slug)}&b=${encodeURIComponent(second.slug)}`}
                      onClick={(event) => {
                        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                        event.preventDefault();
                        setSelected({ a: first.slug, b: second.slug });
                        setQuery({ a: '', b: '' });
                      }}
                      className="compare-pair block h-full rounded-sm border border-neutral-800 bg-neutral-900/40 p-4 transition-colors motion-ui hover-desktop:border-orange-500"
                    >
                      <span className="compare-pair-phones contents">
                        {[first, second].map(({ slug, data }, index) => (
                          <Fragment key={slug}>
                            {index === 1 && <span className="compare-pair-versus my-1 block text-xs font-semibold tracking-wider text-orange-500">VS</span>}
                            <span className="compare-pair-phone contents">
                              <span className="compare-pair-image hidden">
                                {data.image ? (
                                  <>
                                    <img data-image-fallback src={data.image} srcSet={photoSrcset(data.image)} sizes={CARD_SIZES} alt="" loading="lazy" className="h-full w-full object-contain" />
                                    <span data-image-fallback-placeholder className="absolute inset-0 hidden items-center justify-center">
                                      <PlaceholderIcon className="h-full w-full text-neutral-500" />
                                    </span>
                                  </>
                                ) : <PlaceholderIcon className="h-full w-full text-neutral-500" />}
                              </span>
                              <span className="block text-xs text-neutral-500">{data.brand} · {data.year}</span>
                              <span className="compare-pair-model block font-semibold text-neutral-200">{data.model}</span>
                            </span>
                          </Fragment>
                        ))}
                      </span>
                      <span className="compare-pair-story mt-3 block border-l-2 border-orange-500/60 pl-2 text-sm text-neutral-400">{story}</span>
                      <span className="compare-pair-action hidden">
                        {strings.nav.compare}
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-5-5 5 5-5 5" /></svg>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

interface PhoneSlotProps {
  slot: Slot;
  phone?: ComparePhoneLite;
  query: string;
  onQueryChange: (v: string) => void;
  onSelect: (slug: string) => void;
  onClear: () => void;
  candidates: ComparePhoneLite[];
  quickPhones: ComparePhoneLite[];
  placeholder: string;
  locale: Locale;
  strings: Strings;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

function PhoneSlot({ slot, phone, query, onQueryChange, onSelect, onClear, candidates, quickPhones, placeholder, locale, strings, isFavorite, onToggleFavorite }: PhoneSlotProps) {
  if (phone) {
    const { data, slug } = phone;
    const sourceCredit = museumImageCredit(data, locale);
    return (
      <div className="compare-selected relative rounded-sm border border-neutral-700 border-t-2 border-t-orange-500 bg-neutral-900 p-3 sm:p-5">
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? strings.favorites.remove : strings.favorites.add}
          className="favorite-toggle favorite-toggle-icon absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 bg-neutral-950/80 text-neutral-300 backdrop-blur-sm motion-ui hover-desktop:border-orange-500 hover-desktop:text-orange-500 sm:right-3 sm:top-3"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path className="icon-edition-magazine" d="M5 4h14v16l-7-4-7 4z" />
            <path className="icon-edition-modern" d="M5 3.5h14v17H5zM8 17h8" />
            <path className="collection-icon-add" d="M9 10h6m-3-3v6" />
            <path className="collection-icon-check" d="m9 10 2 2 4-4" />
          </svg>
        </button>
        <p className="editorial-kicker mb-3 text-orange-500">{slot === 'a' ? COMPARE_DESIGN[locale].first : COMPARE_DESIGN[locale].second}</p>
        <div className="flex items-start justify-between gap-2">
          <a id={`phone-selected-${slot}`} href={localePath(locale, `/phones/${slug}/`)} className="flex min-w-0 gap-2 sm:gap-3">
            <div className="compare-slot-image relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-neutral-800 bg-neutral-950 p-1.5">
              {data.image ? (
                <>
                  <img data-image-fallback src={data.image} srcSet={photoSrcset(data.image)} sizes={CARD_SIZES} alt={`${data.brand} ${data.model}`} className="h-full w-full object-contain" />
                  <div data-image-fallback-placeholder className="absolute inset-0 hidden flex items-center justify-center bg-neutral-950 p-1.5">
                    <PlaceholderIcon className="h-full w-full text-neutral-700" />
                  </div>
                </>
              ) : (
                <PlaceholderIcon className="h-full w-full text-neutral-700" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-neutral-500">
                {data.brand} · {data.year}
              </p>
              <p className="mt-1 break-words text-lg font-extrabold leading-tight sm:text-2xl">{data.model}</p>
              {data.formFactor && <p className="mt-2 text-xs text-neutral-400">{strings.formFactors[data.formFactor]}</p>}
            </div>
          </a>
        </div>
        {data.milestone && <p className="compare-character"><span>{COMPARE_EXPERIENCE[locale].character}</span>{data.milestone}</p>}
        <div className="compare-slot-footer mt-3">
          <button
            type="button"
            onClick={() => { onClear(); requestAnimationFrame(() => document.getElementById(`phone-search-${slot}`)?.focus()); }}
            className="compare-change shrink-0 text-xs text-orange-500 underline underline-offset-4 transition-colors motion-ui hover-desktop:text-orange-400"
          >
            {strings.compare.change}
          </button>
          {sourceCredit && <div className="compare-slot-credit">
            <a href={sourceCredit.href} target="_blank" rel="noopener noreferrer" className="inline-block text-[0.65rem] leading-4 text-orange-500 underline underline-offset-2 hover-desktop:text-orange-400">{sourceCredit.label}</a>
          </div>}
        </div>
      </div>
    );
  }

  return (
    <div className="compare-picker relative min-w-0 rounded-sm border border-neutral-800 bg-neutral-900 p-3 sm:p-4" data-compare-slot={slot}>
      <label htmlFor={`phone-search-${slot}`} className="filter-label compare-picker-label">
        <span className="compare-picker-original-label">{placeholder}</span>
        <span className="compare-picker-slot-label hidden">{slot === 'a' ? COMPARE_DESIGN[locale].first : COMPARE_DESIGN[locale].second}</span>
      </label>
      <div className="catalog-search-field">
      <svg strokeLinejoin="round" strokeLinecap="round" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><g className="icon-edition-magazine"><circle cx="10.75" cy="10.75" r="6.75" /><path d="m16 16 4.5 4.5" /></g><g className="icon-edition-modern"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5M10.5 8v5M8 10.5h5" /></g></svg>
      <input
        id={`phone-search-${slot}`}
        type="search"
        aria-label={placeholder}
        aria-controls={query.trim() ? `phone-results-${slot}` : undefined}
        autoComplete="off"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onQueryChange('');
          if (event.key === 'Enter' && query.trim() && candidates[0]) {
            event.preventDefault();
            onSelect(candidates[0].slug);
          }
          if (event.key === 'ArrowDown' && query.trim() && candidates.length > 0) {
            event.preventDefault();
            document.querySelector<HTMLButtonElement>(`#phone-results-${slot} button`)?.focus();
          }
        }}
        placeholder={placeholder}
        className="w-full text-base text-neutral-100 placeholder:text-neutral-500"
      />
      </div>
      {!query.trim() && quickPhones.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold tracking-wide text-neutral-400">{COMPARE_QUICK[locale].phones}</p>
          <div className="compare-quick flex flex-wrap gap-2">
            {quickPhones.map((candidate) => (
              <button key={candidate.slug} type="button" onClick={() => onSelect(candidate.slug)}
                className="min-h-10 rounded-sm border border-neutral-700 px-3 py-2 text-left text-xs text-neutral-200 transition-colors motion-ui hover-desktop:border-orange-500 hover-desktop:text-orange-500">
                {candidate.data.brand} {candidate.data.model}
              </button>
            ))}
          </div>
          <details className="compare-picker-brands mt-3">
            <summary className="min-h-11 cursor-pointer text-xs leading-11 text-neutral-500">{COMPARE_QUICK[locale].brands}</summary>
            <div className="flex flex-wrap gap-x-3 gap-y-2">
            {['Nokia', 'Siemens', 'Motorola', 'Sony Ericsson', 'Samsung'].map((brand) => (
              <button key={brand} type="button" onClick={() => {
                onQueryChange(brand);
                document.getElementById(`phone-search-${slot}`)?.focus();
              }} className="min-h-9 text-xs text-orange-500 underline underline-offset-4 hover-desktop:text-orange-400">{brand}</button>
            ))}
            </div>
          </details>
        </div>
      )}
      {query.trim() && (
        <ul id={`phone-results-${slot}`} className="mt-3 max-h-72 overflow-y-auto rounded-sm border border-neutral-800 bg-neutral-900" onKeyDown={(event) => {
          const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button'));
          const index = items.indexOf(document.activeElement as HTMLButtonElement);
          if (event.key === 'Escape') { event.preventDefault(); onQueryChange(''); document.getElementById(`phone-search-${slot}`)?.focus(); }
          if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
            event.preventDefault();
            const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
            items[next]?.focus();
          }
        }}>
          {candidates.length === 0 ? (
            <li className="px-3 py-2 text-sm text-neutral-500">{strings.compare.noResults}</li>
          ) : (
            candidates.map((p) => (
              <li key={p.slug}>
                <button
                  type="button"
                  onClick={() => onSelect(p.slug)}
                  className="flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm transition-colors motion-ui hover-desktop:bg-neutral-800"
                >
                  <span className="min-w-0 break-words">
                    {p.data.brand} {p.data.model}
                  </span>
                  <span className="shrink-0 text-xs text-neutral-500">{p.data.year}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
