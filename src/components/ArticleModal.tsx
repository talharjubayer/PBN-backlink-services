import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BlogArticle } from '../data/content';

interface ArticleModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onGetStarted: () => void;
}

export function ArticleModal({
  article,
  onClose,
  onGetStarted,
}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs text-slate-500">
              <span>{article.category}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>{article.date}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>{article.readTime}</span>
            </p>
            <h2
              id="article-modal-title"
              className="mt-2 font-display text-xl font-bold text-slate-950 sm:text-2xl"
            >
              {article.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-950 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-6 text-base leading-relaxed text-slate-700 sm:px-8">
          <p className="font-medium text-slate-900">{article.excerpt}</p>
          {article.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-[#F8F9FA] px-6 py-4 sm:px-8">
          <p className="text-xs text-slate-600">
            Want our team to review your current backlink profile?
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onGetStarted();
            }}
            className="min-h-[40px] rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#1E40AF] cursor-pointer"
          >
            Configure a Placement
          </button>
        </div>
      </div>
    </div>
  );
}
