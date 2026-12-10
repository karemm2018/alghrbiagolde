import React from 'react';
import Image from 'next/image';
import { ExternalLink, Layers } from 'lucide-react';

interface Props {
  plans: string[];
  title: string;
  name: string;
}

export default function FloorPlansSection({ plans, title, name }: Props) {
  if (!plans.length) return null;

  return (
    <section data-pf-reveal="up" className="glass-card rounded-2xl p-4 sm:p-8">
      <h2 className="mb-6 flex items-center gap-2 font-el-messiri pf-type-h3 font-bold text-white">
        <Layers className="h-5 w-5 shrink-0 text-gold-primary" aria-hidden="true" />
        {title}
      </h2>
      <div data-pf-stagger className={`grid gap-6 ${plans.length > 1 ? 'sm:grid-cols-2 xl:grid-cols-3' : 'mx-auto max-w-3xl'}`}>
        {plans.map((url, index) => (
          <figure
            key={`${url}-${index}`}
            data-pf-item
            style={{ '--pf-i': index } as React.CSSProperties}
            className="overflow-hidden rounded-2xl border border-white/15 transition-all duration-300 hover:border-gold-primary/50"
          >
            <a href={url} target="_blank" rel="noopener noreferrer" className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-primary" aria-label={`عرض مخطط ${name} ${index + 1} بحجمه الكامل (يفتح في نافذة جديدة)`}>
              <div className="relative aspect-[3/4] bg-white">
                <Image src={url} alt={`مخطط ${name} ${index + 1}`} fill sizes={plans.length > 1 ? '(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 400px' : '(max-width: 768px) 100vw, 768px'} className="object-contain p-3" />
              </div>
              <figcaption className="flex min-h-12 items-center justify-between gap-3 bg-[#0B1A30] px-4 py-3 text-sm text-gold-light group-hover:text-white">
                <span>مخطط {index + 1}</span>
                <span className="flex items-center gap-2">عرض بالحجم الكامل <ExternalLink className="h-4 w-4" aria-hidden="true" /></span>
              </figcaption>
            </a>
          </figure>
        ))}
      </div>
    </section>
  );
}
