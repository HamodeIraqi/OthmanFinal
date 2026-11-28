import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { chapters } from '../data/chapters';

// Curated top 25 high-impact True/False questions spanning all 8 chapters
const curatedTop25Ids = [
  'ch1-tf-1', 'ch1-tf-4', 'ch1-tf-13', 'ch1-tf-16',
  'ch2-tf-1', 'ch2-tf-2', 'ch2-tf-9', 'ch2-tf-11',
  'ch3-tf-3', 'ch3-tf-7', 'ch3-tf-15', 'ch3-tf-24',
  'ch4-tf-5', 'ch4-tf-8', 'ch4-tf-14', 'ch4-tf-17',
  'ch5-tf-3', 'ch5-tf-6', 'ch5-tf-10', 'ch5-tf-15',
  'ch6-tf-2', 'ch6-tf-13', 'ch6-tf-18',
  'ch7-tf-5',
  'ch8-tf-25',
];

export function TrueFalseView() {
  const [filterMode, setFilterMode] = useState<'top25' | number>('top25');
  const [studyMode, setStudyMode] = useState<boolean>(true);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const displayedQuestions = useMemo(() => {
    if (filterMode === 'top25') {
      const all = chapters.flatMap((c) => c.trueFalse);
      return curatedTop25Ids
        .map((id) => all.find((q) => q.id === id))
        .filter((q): q is NonNullable<typeof q> => Boolean(q));
    }
    const ch = chapters.find((c) => c.id === filterMode);
    return ch ? ch.trueFalse : [];
  }, [filterMode]);

  const answeredCount = displayedQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = displayedQuestions.filter((q) => answers[q.id] === q.isTrue).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-3xl border border-sky-200/90 bg-gradient-to-bl from-[#E0F2FE] via-[#F0F9FF] to-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
              <Sparkles className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              <span>صيغة س4 الامتحانية — أجب بكلمة صح أو خطأ مع التعليل</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-black text-sky-950">
              بنك أسئلة الصح والخطأ (25 سؤالاً مختاراً + 25 لكل فصل)
            </h1>
            <p className="mt-1 text-sm text-sky-900/80">
              تصفح أهم 25 سؤال صح وخطأ شاملة للامتحان، أو انتقل لأي فصل من الفصول الثمانية لاستعراض 25 سؤالاً مخصصاً له.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStudyMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition ${
                studyMode
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-sky-300 bg-white text-sky-900'
              }`}
            >
              {studyMode ? (
                <>
                  <Eye className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>وضع الدراسة (الحلول ظاهرة)</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <span>وضع الاختبار الذاتي</span>
                </>
              )}
            </button>
            {!studyMode && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-xs font-bold text-sky-800 hover:bg-sky-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>تصفير</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterMode('top25')}
            className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
              filterMode === 'top25'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'border border-sky-200 bg-white text-sky-900 hover:bg-sky-50'
            }`}
          >
            أهم 25 سؤالاً للامتحان (شامل)
          </button>

          {chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setFilterMode(ch.id)}
              className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                filterMode === ch.id
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'border border-sky-200 bg-white text-sky-900 hover:bg-sky-50'
              }`}
            >
              {ch.numberLabel} (25)
            </button>
          ))}
        </div>
      </section>

      {!studyMode && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sky-200 bg-white px-4 py-3 text-xs font-bold text-sky-900 shadow-xs">
          <span>اختر (صح) أو (خطأ) لكل عبارة لتقييم مستواك</span>
          <span className="tabular-nums rounded-lg bg-sky-50 border border-sky-200 px-3 py-1 text-sky-950">
            الإجابات الصحيحة: {correctCount} / {answeredCount} (من أصل {displayedQuestions.length})
          </span>
        </div>
      )}

      {/* List */}
      <div className="space-y-3">
        {displayedQuestions.map((q, idx) => {
          const userAnswer = answers[q.id];
          const revealed = studyMode || userAnswer !== undefined;
          const chapterObj = chapters.find((c) => c.id === q.chapterId);

          return (
            <article
              key={q.id}
              className="rounded-2xl border border-sky-200/90 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(2,132,199,0.08)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-xs font-black text-sky-800">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="mb-1 text-[11px] font-bold text-sky-600">
                      {chapterObj?.numberLabel}: {chapterObj?.title}
                    </div>
                    <p className="text-sm sm:text-base font-bold leading-relaxed text-sky-950">
                      {q.statement}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-end sm:self-start">
                  {studyMode ? (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-black ${
                        q.isTrue
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-rose-300 bg-rose-50 text-rose-800'
                      }`}
                    >
                      {q.isTrue ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                          <span>صح</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600" aria-hidden="true" />
                          <span>خطأ</span>
                        </>
                      )}
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: true }))}
                        className={`rounded-xl border px-4 py-1.5 text-xs font-extrabold transition ${
                          userAnswer === true
                            ? q.isTrue
                              ? 'border-emerald-500 bg-emerald-600 text-white'
                              : 'border-rose-500 bg-rose-600 text-white'
                            : revealed && q.isTrue
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                              : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'
                        }`}
                      >
                        صح
                      </button>
                      <button
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: false }))}
                        className={`rounded-xl border px-4 py-1.5 text-xs font-extrabold transition ${
                          userAnswer === false
                            ? !q.isTrue
                              ? 'border-emerald-500 bg-emerald-600 text-white'
                              : 'border-rose-500 bg-rose-600 text-white'
                            : revealed && !q.isTrue
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                              : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'
                        }`}
                      >
                        خطأ
                      </button>
                    </>
                  )}
                </div>
              </div>

              {revealed && (
                <div className="mt-3 rounded-xl border border-emerald-200/70 bg-emerald-50/45 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950">
                  <span className="font-extrabold text-emerald-800">
                    الإجابة الصحيحة ({q.isTrue ? 'صح' : 'خطأ'}):{' '}
                  </span>
                  <span>{q.explanation}</span>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
