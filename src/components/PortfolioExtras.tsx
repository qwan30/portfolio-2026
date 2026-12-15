import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { papers, resumes } from '../data/additions';
import { DIALOG_LIGHT_DISMISS, useNativeModal } from '../hooks/useNativeModal';
import type { LightboxData } from './ImageLightbox';

const films = [
  { id: 'hospital-management-system', name: 'Hospital Management System', slug: 'hms', times: ['1:04', '3:54'] },
  { id: 'flash-sale-concurrency-engine', name: 'Flash Sale Concurrency Engine', slug: 'flash-sale', times: ['1:08', '4:48'] },
  { id: 'pharmamatch', name: 'PharmaMatch AI', slug: 'pharmamatch', times: ['1:12', '5:03'] },
  { id: 'ai-hospital-knowledge-assistant', name: 'Hospital Knowledge Assistant', slug: 'hospital', times: ['1:08', '4:13'] },
];
const wrap = 'max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-16 scroll-mt-16';
const heading = 'font-display font-bold uppercase text-4xl md:text-6xl tracking-tight mb-8';
const label = 'font-mono text-xs uppercase tracking-widest';
const button = 'inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold cursor-pointer hover:underline';

export function FilmGroup({ id }: { id: string }) {
  const [index, select] = useState<number | null>(null);
  const ref = useNativeModal({ open: index !== null, onClose: () => select(null) });
  const film = films.find(item => item.id === id);
  if (!film) return null;
  const clips = ['Showcase', 'Walkthrough'].map((kind, i) => ({
    title: film.name + ' · ' + kind,
    path: '/demos/' + film.slug + '-' + kind.toLowerCase(),
    kind, duration: film.times[i],
  }));
  const active = index === null ? null : clips[index];
  return <div>
    <div className="grid grid-cols-2 gap-3">
      {clips.map((clip, i) => (
        <button key={clip.path} onClick={() => select(i)} aria-label={'Preview ' + clip.title}
          className="group cursor-pointer text-left">
          <span className="relative block rounded-xl overflow-hidden bg-black">
            <img src={clip.path + '.webp'} alt="" loading="lazy" className="aspect-video object-cover w-full opacity-85 group-hover:opacity-100" />
            <span className="absolute inset-0 grid place-items-center">
              <Play aria-hidden className="w-11 h-11 p-3 rounded-full bg-sand-gold text-obsidian fill-current shadow-lg transition-transform motion-safe:group-hover:scale-110" />
            </span>
          </span>
          <span className="flex flex-wrap justify-between items-center gap-1 mt-2 text-sm font-semibold">{clip.kind}
            <span className="font-mono text-xs">{clip.duration}</span>
          </span>
        </button>
      ))}
    </div>
    <dialog ref={ref} {...DIALOG_LIGHT_DISMISS} aria-label={active?.title} className="native-modal w-5xl">
      {active && <div className="rounded-xl overflow-hidden bg-obsidian text-light-ink">
        <div className="flex items-center justify-between px-4 text-sm">
          {active.title}
          <button aria-label="Close video" className="p-3 cursor-pointer" onClick={() => select(null)}><X /></button>
        </div>
        <video key={active.path} controls playsInline autoPlay poster={active.path + '.webp'}
          className="w-full max-h-[78dvh] aspect-video bg-black" src={active.path + '.mp4'}>
          {index === 1 && <track kind="captions" label="English" srcLang="en" src={'/demos/' + film.slug + '.vtt'} />}
        </video>
      </div>}
    </dialog>
  </div>;
}

export function Demos() {
  return <section id="demos" data-theme-band="dark" className="bg-obsidian text-light-ink scroll-mt-16">
    <div className={wrap}>
      <div className="flex items-center gap-4 mb-5">
        <span className={label + ' text-sand-gold'}>08 videos · Synthetic data</span>
        <span className="flex-1 h-px bg-obsidian-hairline-strong" />
        <a href="#projects" className="text-sm underline underline-offset-4">All projects ↓</a>
      </div>
      <h2 className={heading}>Watch the <span className="text-sand-gold">demos</span></h2>
      <div className="grid lg:grid-cols-2 gap-9">
        {films.map(film => <article key={film.id}>
          <h3 className="font-display text-xl font-semibold mb-4">{film.name}</h3>
          <FilmGroup id={film.id} />
        </article>)}
      </div>
    </div>
  </section>;
}

export function ExperienceResearch({ onExpandImage }: { onExpandImage: (data: LightboxData) => void }) {
  const images = [
    { url: '/colink-knowledge-graph.webp', title: 'CoLink knowledge graph', description: 'Explore connections between a business rule, related requirements and source evidence.' },
    { url: '/colink-change-impact.webp', title: 'CoLink change and impact', description: 'Compare a proposed revision and inspect its linked requirement and technical task.' },
  ];
  return <div className="bg-cream text-ink" data-theme-band="light">
    <article id="experience" className={wrap + ' grid md:grid-cols-2 gap-6'}>
      <div>
        <p className={label + ' text-cobalt mb-4'}>FPT Software · Jul – Nov 2026</p>
        <h2 className={heading}>CoLink</h2>
        <p className="font-semibold">Backend Developer Intern · Team of seven</p>
        <p className="mt-2 text-sm">Python · FastAPI · Qdrant · Neo4j</p>
      </div>
      <div className="space-y-4 text-ink-secondary leading-relaxed">
        <h3 className="text-xl font-semibold text-ink">When a specification changes, which requirements need another look?</h3>
        <p>I built background workers that tracked document revisions, split specifications into passages and updated the search index in batches. I also helped connect requirements to their sources in Neo4j so reviewers could trace a change back to the original paragraph.</p>
        <p>For the AI pipeline, I compared extraction models and ways to split documents for retrieval. I prototyped a check that used model token scores to flag citations for human review.</p>
      </div>
      <figure>
        <button type="button" className="w-full min-h-40 cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4" aria-label="Enlarge CoLink knowledge graph" onClick={() => onExpandImage({ ...images[0], images, initialIndex: 0 })}>
          <img className="w-full rounded-xl" loading="lazy" src={images[0].url} alt="CoLink knowledge graph showing a business rule, related nodes and its source evidence" />
        </button>
        <figcaption className="mt-3 text-sm text-ink-secondary">Knowledge graph · Explore connections between a business rule, related requirements and source evidence.</figcaption>
      </figure>
      <figure>
        <button type="button" className="w-full min-h-40 cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4" aria-label="Enlarge CoLink change and impact" onClick={() => onExpandImage({ ...images[1], images, initialIndex: 1 })}>
          <img className="w-full rounded-xl" loading="lazy" src={images[1].url} alt="CoLink governance hub showing a change, linked requirement and affected technical task" />
        </button>
        <figcaption className="mt-3 text-sm text-ink-secondary">Change and impact · Compare a proposed revision and inspect its linked requirement and technical task.</figcaption>
      </figure>
    </article>
    <section id="research" className={wrap + ' border-t border-cream-hairline'}>
      <h2 className={heading}>Research papers</h2>
      <div className="grid md:grid-cols-2 gap-10">
        {papers.map(paper => <article key={paper.id} className="space-y-4">
          <p className={label + ' text-cobalt'}>Preprint · {paper.version} · {paper.date}</p>
          <h3 className="font-display text-2xl font-semibold leading-tight">{paper.title}</h3>
          <p>{paper.question}</p>
          <p className="text-ink-secondary">{paper.result}</p>
          <details><summary className="cursor-pointer font-semibold">Study limitations</summary><p className="mt-2">{paper.limit}</p></details>
          <a className={button} href={'https://zenodo.org/records/' + paper.id} target="_blank" rel="noopener noreferrer">Read on Zenodo ↗</a>
        </article>)}
      </div>
    </section>
    <Resumes />
  </div>;
}

function Resumes() {
  const [cv, setCV] = useState<string[] | null>(null);
  const [zoom, setZoom] = useState(false);
  const ref = useNativeModal({ open: !!cv, onClose: () => setCV(null) });
  return <section id="resumes" className={wrap + ' border-t border-cream-hairline'}>
    <h2 className={heading}>Resumes</h2>
    <div className="grid md:grid-cols-2 gap-6">
      {resumes.map(item => <article key={item[0]} className="bg-cream-card p-6 rounded-xl border border-cream-hairline">
        <h3 className="font-display text-2xl font-semibold">{item[0]}</h3>
        <p className="my-4 text-ink-secondary">{item[1]}</p>
        <div className="flex flex-wrap gap-3">
          <button className={button + ' bg-ink text-cream'} onClick={() => { setZoom(false); setCV(item); }}>Preview CV</button>
          <a className={button} href={item[2]} download>Download PDF</a>
        </div>
      </article>)}
    </div>
    <dialog ref={ref} {...DIALOG_LIGHT_DISMISS} aria-label={cv?.[0] + ' CV'} className="native-modal w-4xl">
      {cv && <div className="flex flex-col max-h-[94dvh] bg-cream rounded-xl overflow-hidden">
        <div className="flex justify-end items-center gap-3 p-2 text-sm font-semibold">
          <button className="cursor-pointer" onClick={() => setZoom(!zoom)}>{zoom ? 'Fit width' : 'Zoom in'}</button>
          <a className={button} href={cv[2]} download>Download PDF</a>
          <button aria-label="Close CV" className="cursor-pointer p-2" onClick={() => setCV(null)}><X /></button>
        </div>
        <div className="overflow-auto">
          <img className={zoom ? 'max-w-none w-[160%] min-w-[950px]' : 'w-full'} src={cv[2].replace('.pdf', '.png')} alt={cv[0] + ' resume'} />
        </div>
      </div>}
    </dialog>
  </section>;
}
