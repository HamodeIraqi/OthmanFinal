import { useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  Scale,
} from 'lucide-react';
import { chapters } from '../data/chapters';
import { essayQuestions } from '../data/essays';

export function EssaysView() {
  const [formatFilter, setFormatFilter] = useState<'all' | 'scenario' | 'discuss'>('all');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(true);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const filtered = essayQuestions.filter((q) => {
    const matchFormat = formatFilter === 'all' || q.formatType === formatFilter;
    const matchChapter = chapterFilter === 'all' || q.chapterId === chapterFilter;
    return matchFormat && matchChapter;
  });

  const scenarioCount = essayQuestions.filter((e) => e.formatType === 'scenario').length;
  const discussCount = essayQuestions.filter((e) => e.formatType === 'discuss').length;

  const isAnswerOpen = (id: string) =>
    openIds[id] !== undefined ? openIds[id] : showAllAnswers;

  const toggleAnswer = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !isAnswerOpen(id),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-3xl border border-sky-200/90 bg-gradient-to-bl from-[#E0F2FE] via-[#F0F9FF] to-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
              <FileText className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              <span>مطابق لصيغة الصورتين المرفقتين: س1 (25 درجة) و س2 (15 درجة)</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-black text-sky-950">
              بنك الأسئلة المقالية المهمة (25 سؤالاً مقالياً وتطبيقياً)
            </h1>
            <p className="mt-1 text-sm text-sky-900/80">
              تضم {scenarioCount} حالات تطبيقية عملية بصيغة <strong>س1 (أجب عن فرع واحد فقط — 25 درجة)</strong>{' '}
              و{discussCount} سؤالاً مقالياً مركزاً بصيغة{' '}
              <strong>س2 (ناقش بإجابة علمية ومركزة — خمسة أسطر — 15 درجة)</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const next = !showAllAnswers;
              setShowAllAnswers(next);
              setOpenIds({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition ${
              showAllAnswers
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-sky-300 bg-white text-sky-900'
            }`}
          >
            {showAllAnswers ? (
              <>
                <Eye className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>إظهار جميع الإجابات النموذجية</span>
              </>
            ) : (
              <>
                <EyeOff className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>إخفاء الإجابات للتدريب الذاتي</span>
              </>
            )}
          </button>
        </div>

        {/* Filters */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFormatFilter('all')}
            className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
              formatFilter === 'all'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'border border-sky-200 bg-white text-sky-900 hover:bg-sky-50'
            }`}
          >
            الكل ({essayQuestions.length})
          </button>
          <button
            type="button"
            onClick={() => setFormatFilter('scenario')}
            className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
              formatFilter === 'scenario'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'border border-sky-200 bg-white text-sky-900 hover:bg-sky-50'
            }`}
          >
            نمط س1 — حالات تطبيقية ({scenarioCount})
          </button>
          <button
            type="button"
            onClick={() => setFormatFilter('discuss')}
            className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
              formatFilter === 'discuss'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'border border-sky-200 bg-white text-sky-900 hover:bg-sky-50'
            }`}
          >
            نمط س2 — ناقش بـ 5 أسطر ({discussCount})
          </button>

          <select
            aria-label="تصفية حسب الفصل"
            value={chapterFilter}
            onChange={(e) =>
              setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            className="mr-auto rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-bold text-sky-950 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          >
            <option value="all">جميع الفصول (1 - 8)</option>
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.numberLabel}: {ch.title}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Essay Cards */}
      <div className="space-y-4">
        {filtered.map((item) => {
          const ch = chapters.find((c) => c.id === item.chapterId);
          const open = isAnswerOpen(item.id);
          return (
            <article
              key={item.id}
              className="rounded-2xl border border-sky-200/90 bg-white p-5 sm:p-6 shadow-[0_3px_16px_-6px_rgba(2,132,199,0.1)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="tabular-nums flex h-8 w-8 items-center justify-center rounded-xl bg-sky-600 text-xs font-black text-white">
                    {item.number}
                  </span>
                  <span
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold ${
                      item.formatType === 'scenario'
                        ? 'bg-blue-100 text-blue-900 border border-blue-200'
                        : 'bg-sky-100 text-sky-900 border border-sky-200'
                    }`}
                  >
                    {item.examLabel}
                  </span>
                  {ch && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                      <BookMarked className="h-3 w-3 text-sky-600" aria-hidden="true" />
                      <span>{ch.numberLabel}</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleAnswer(item.id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50/80 px-3 py-1.5 text-xs font-bold text-sky-800 hover:bg-sky-100"
                >
                  <span>{open ? 'إخفاء الإجابة' : 'عرض الإجابة النموذجية'}</span>
                  {open ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <h2 className="mt-3.5 text-sm sm:text-base font-extrabold leading-relaxed text-sky-950">
                {item.question}
              </h2>

              {open && (
                <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>الإجابة النموذجية العلمية والمركزة (5 نقاط/أسطر):</span>
                  </div>

                  <ol className="space-y-2 text-xs sm:text-sm leading-relaxed text-emerald-950">
                    {item.modelAnswer.map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="tabular-nums mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-[10px] font-black text-white">
                          {i + 1}
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ol>

                  {item.legalBasis && (
                    <div className="flex items-center gap-2 pt-2.5 border-t border-emerald-200/80 text-xs font-bold text-sky-900">
                      <Scale className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                      <span>السند القانوني والمرجع: {item.legalBasis}</span>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
