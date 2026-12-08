import React from 'react';
import { Info } from 'lucide-react';
import { SUCCESS_STORIES } from '../data/globalSellingData';
import { SafeImage } from './SafeImage';

export const StoriesSection: React.FC = () => {
  return (
    <section
      id="stories"
      className="py-16 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-orange-600 tracking-wide">
              Seller Success Stories
            </p>
            <h2
              className="mt-2 font-display font-bold text-navy-900 tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              How Indian Export Brands Approach the US Market
            </h2>
          </div>

          <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 max-w-md">
            <Info className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-slate-600 leading-snug">
              <strong className="font-semibold text-navy-900">Demonstration Content:</strong>{' '}
              These sample profiles illustrate typical Indian-to-USA exporter journeys until verified customer testimonials are published.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SUCCESS_STORIES.map((story) => (
            <article
              key={story.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                    <SafeImage
                      src={story.portrait}
                      alt={`${story.name}, ${story.role} at ${story.company}`}
                      className="w-full h-full object-cover"
                      fallbackTitle={story.name}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-navy-900 truncate">
                      {story.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-600 truncate">
                      {story.role}, {story.company}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      <span>{story.city}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="text-orange-700 font-medium">{story.destination}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="text-xs font-medium text-slate-500 mb-2">
                    Category: {story.category}
                  </div>
                  <blockquote className="text-sm text-slate-700 leading-relaxed">
                    {story.quote}
                  </blockquote>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-navy-900">{story.outcomeMetric}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
