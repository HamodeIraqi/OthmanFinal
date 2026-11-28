import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import { chapters } from '../data/chapters';
import { essayQuestions } from '../data/essays';

interface ChaptersViewProps {
  selectedChapterId: number;
  onSelectChapter: (id: number) => void;
}

const arabicOptionLetters = ['أ', 'ب', 'ج', 'د'] as const;

export function ChaptersView({ selectedChapterId, onSelectChapter }: ChaptersViewProps) {
  const [subTab, setSubTab] = useState<'mcq' | 'tf' | 'essays'>('mcq');
  // Default: study mode shows the green correct answer immediately as requested!
  const [studyMode, setStudyMode] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [userMcqAnswers, setUserMcqAnswers] = useState<Record<string, number>>({});
  const [userTfAnswers, setUserTfAnswers] = useState<Record<string, boolean>>({});

  const chapter = chapters.find((c) => c.id === selectedChapterId) ?? chapters[0];
  const chapterEssays = essayQuestions.filter((e) => e.chapterId === chapter.id);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMcqs = chapter.mcqs.filter(
    (q) =>
      !normalizedQuery ||
      q.question.toLowerCase().includes(normalizedQuery) ||
      q.options.some((o) => o.toLowerCase().includes(normalizedQuery)) ||
      q.explanation.toLowerCase().includes(normalizedQuery)
  );

  const filteredTf = chapter.trueFalse.filter(
    (q) =>
      !normalizedQuery ||
      q.statement.toLowerCase().includes(normalizedQuery) ||
      q.explanation.toLowerCase().includes(normalizedQuery)
  );

  // Score calculation in interactive quiz mode
  const mcqAnsweredCount = chapter.mcqs.filter((q) => userMcqAnswers[q.id] !== undefined).length;
  const mcqCorrectCount = chapter.mcqs.filter(
    (q) => userMcqAnswers[q.id] === q.correctIndex
  ).length;

  const tfAnsweredCount = chapter.trueFalse.filter((q) => userTfAnswers[q.id] !== undefined).length;
  const tfCorrectCount = chapter.trueFalse.filter(
    (q) => userTfAnswers[q.id] === q.isTrue
  ).length;

  const resetChapterAnswers = () => {
    setUserMcqAnswers((prev) => {
      const next = { ...prev };
      chapter.mcqs.forEach((q) => delete next[q.id]);
      return next;
    });
    setUserTfAnswers((prev) => {
      const next = { ...prev };
      chapter.trueFalse.forEach((q) => delete next[q.id]);
      return next;
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-start">
      {/* Chapters Sidebar */}
      <aside className="lg:col-span-3 lg:sticky lg:top-24 rounded-2xl border border-sky-200/90 bg-white p-4 shadow-xs">
        <div className="mb-3 flex items-center justify-between border-b border-sky-100 pb-2.5">
          <h2 className="text-sm font-black text-sky-950">الفصول الثمانية</h2>
          <span className="tabular-nums rounded-lg bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-800">
            8 فصول
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
          {chapters.map((item) => {
            const active = item.id === chapter.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectChapter(item.id);
                  setSearchQuery('');
                }}
                className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-right transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  active
                    ? 'border-sky-500 bg-gradient-to-l from-sky-600 to-blue-600 text-white shadow-sm'
                    : 'border-transparent bg-sky-50/60 text-sky-950 hover:border-sky-200 hover:bg-sky-100/70'
                }`}
              >
                <span
                  className={`text-[10px] font-bold ${
                    active ? 'text-sky-100' : 'text-sky-600'
                  }`}
                >
                  {item.numberLabel}
                </span>
                <span className="mt-0.5 text-xs font-extrabold leading-snug line-clamp-2">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Active Chapter Content */}
      <div className="lg:col-span-9 space-y-5">
        {/* Chapter Header Card */}
        <section className="rounded-3xl border border-sky-200/90 bg-gradient-to-bl from-[#E0F2FE]/80 via-white to-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-3 py-1 text-xs font-extrabold text-white">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{chapter.numberLabel}</span>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStudyMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  studyMode
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    : 'border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100'
                }`}
              >
                {studyMode ? (
                  <>
                    <Eye className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>وضع الدراسة (الإجابة الصحيحة بالأخضر)</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="h-4 w-4 text-sky-600" aria-hidden="true" />
                    <span>وضع الاختبار الذاتي (إخفاء الحلول)</span>
                  </>
                )}
              </button>

              {!studyMode && (
                <button
                  type="button"
                  onClick={resetChapterAnswers}
                  className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-bold text-sky-800 hover:bg-sky-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>إعادة المحاولة</span>
                </button>
              )}
            </div>
          </div>

          <h1 className="mt-3 text-xl sm:text-2xl font-black text-sky-950">{chapter.title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{chapter.summary}</p>

          {/* Key topics chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {chapter.keyTopics.map((topic, idx) => (
              <span
                key={idx}
                className="rounded-lg border border-sky-200/80 bg-sky-50/80 px-2.5 py-1 text-[11px] font-bold text-sky-900"
              >
                • {topic}
              </span>
            ))}
          </div>
        </section>

        {/* Sub-tabs & Search Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200/90 bg-white p-3 shadow-xs">
          <div className="flex flex-wrap gap-1.5" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'mcq'}
              onClick={() => setSubTab('mcq')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold transition ${
                subTab === 'mcq'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-sky-50 text-sky-900 hover:bg-sky-100'
              }`}
            >
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
              <span>اختيار من متعدد</span>
              <span className="tabular-nums rounded-md bg-white/20 px-1.5 py-0.5 text-[11px]">
                {chapter.mcqs.length}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'tf'}
              onClick={() => setSubTab('tf')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold transition ${
                subTab === 'tf'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-sky-50 text-sky-900 hover:bg-sky-100'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>صح وخطأ</span>
              <span className="tabular-nums rounded-md bg-white/20 px-1.5 py-0.5 text-[11px]">
                {chapter.trueFalse.length}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'essays'}
              onClick={() => setSubTab('essays')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold transition ${
                subTab === 'essays'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-sky-50 text-sky-900 hover:bg-sky-100'
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>المقالي للفصل</span>
              <span className="tabular-nums rounded-md bg-white/20 px-1.5 py-0.5 text-[11px]">
                {chapterEssays.length}
              </span>
            </button>
          </div>

          {subTab !== 'essays' && (
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث داخل أسئلة الفصل..."
                className="w-full rounded-xl border border-sky-200 bg-sky-50/40 py-2 pr-9 pl-3 text-xs font-medium text-sky-950 placeholder:text-sky-600/60 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>
          )}
        </div>

        {/* Live Quiz Score Strip when in Quiz Mode */}
        {!studyMode && subTab === 'mcq' && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sky-200 bg-sky-50/90 px-4 py-3 text-xs font-bold text-sky-900">
            <span>اضغط على أحد الخيارات لاختبار نفسك — ستظهر النتيجة فوراً</span>
            <span className="tabular-nums rounded-lg bg-white border border-sky-200 px-3 py-1 text-sky-950">
              النتيجة: {mcqCorrectCount} / {mcqAnsweredCount} إجابة صحيحة (من أصل {chapter.mcqs.length})
            </span>
          </div>
        )}

        {!studyMode && subTab === 'tf' && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sky-200 bg-sky-50/90 px-4 py-3 text-xs font-bold text-sky-900">
            <span>اختر (صح) أو (خطأ) لكل عبارة لاختبار معلوماتك</span>
            <span className="tabular-nums rounded-lg bg-white border border-sky-200 px-3 py-1 text-sky-950">
              النتيجة: {tfCorrectCount} / {tfAnsweredCount} إجابة صحيحة (من أصل {chapter.trueFalse.length})
            </span>
          </div>
        )}

        {/* MCQ LIST (25 questions per chapter with GREEN highlight on correct answer) */}
        {subTab === 'mcq' && (
          <div className="space-y-4">
            {filteredMcqs.map((q, index) => {
              const userChoice = userMcqAnswers[q.id];
              const isRevealed = studyMode || userChoice !== undefined;

              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-sky-200/90 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(2,132,199,0.08)]"
                >
                  <div className="flex items-start gap-3">
                    <span className="tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-xs font-black text-sky-800">
                      {index + 1}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold leading-relaxed text-sky-950">
                      {q.question}
                    </h3>
                  </div>

                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      const isUserSelected = userChoice === optIdx;

                      let optionClasses =
                        'border-sky-100 bg-sky-50/40 text-slate-800 hover:border-sky-300 hover:bg-sky-50';
                      let badgeClasses = 'bg-white border-sky-200 text-sky-800';

                      if (isRevealed && isCorrect) {
                        optionClasses =
                          'border-emerald-500 bg-emerald-50/95 text-emerald-950 ring-1 ring-emerald-400/50 shadow-xs';
                        badgeClasses = 'bg-emerald-600 border-emerald-600 text-white';
                      } else if (isRevealed && isUserSelected && !isCorrect) {
                        optionClasses =
                          'border-rose-400 bg-rose-50/90 text-rose-950';
                        badgeClasses = 'bg-rose-500 border-rose-500 text-white';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            if (!studyMode) {
                              setUserMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            }
                          }}
                          className={`flex items-start gap-2.5 rounded-xl border p-3 text-right text-xs sm:text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${optionClasses} ${
                            studyMode ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-xs font-black ${badgeClasses}`}
                          >
                            {arabicOptionLetters[optIdx]}
                          </span>
                          <span className="flex-1 leading-relaxed">{opt}</span>
                          {isRevealed && isCorrect && (
                            <CheckCircle2
                              className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5"
                              aria-label="الإجابة الصحيحة"
                            />
                          )}
                          {isRevealed && isUserSelected && !isCorrect && (
                            <XCircle
                              className="h-5 w-5 shrink-0 text-rose-500 mt-0.5"
                              aria-label="إجابة خاطئة"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isRevealed && (
                    <div className="mt-3.5 flex items-start gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/50 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-extrabold text-emerald-800">
                          الإجابة الصحيحة ({arabicOptionLetters[q.correctIndex]}):{' '}
                        </span>
                        <span>{q.explanation}</span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* TRUE / FALSE LIST (25 questions per chapter) */}
        {subTab === 'tf' && (
          <div className="space-y-3.5">
            {filteredTf.map((q, index) => {
              const userChoice = userTfAnswers[q.id];
              const isRevealed = studyMode || userChoice !== undefined;

              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-sky-200/90 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(2,132,199,0.08)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-xs font-black text-sky-800">
                        {index + 1}
                      </span>
                      <p className="text-sm sm:text-base font-bold leading-relaxed text-sky-950">
                        {q.statement}
                      </p>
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
                            onClick={() =>
                              setUserTfAnswers((prev) => ({ ...prev, [q.id]: true }))
                            }
                            className={`rounded-xl border px-3.5 py-1.5 text-xs font-extrabold transition ${
                              userChoice === true
                                ? q.isTrue
                                  ? 'border-emerald-500 bg-emerald-600 text-white'
                                  : 'border-rose-500 bg-rose-600 text-white'
                                : isRevealed && q.isTrue
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                                  : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'
                            }`}
                          >
                            صح
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setUserTfAnswers((prev) => ({ ...prev, [q.id]: false }))
                            }
                            className={`rounded-xl border px-3.5 py-1.5 text-xs font-extrabold transition ${
                              userChoice === false
                                ? !q.isTrue
                                  ? 'border-emerald-500 bg-emerald-600 text-white'
                                  : 'border-rose-500 bg-rose-600 text-white'
                                : isRevealed && !q.isTrue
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

                  {isRevealed && (
                    <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-sky-950">
                      <span className="font-extrabold text-sky-800">التعليل القانوني: </span>
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* CHAPTER ESSAYS */}
        {subTab === 'essays' && (
          <div className="space-y-4">
            {chapterEssays.map((essay) => (
              <article
                key={essay.id}
                className="rounded-2xl border border-sky-200/90 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold ${
                      essay.formatType === 'scenario'
                        ? 'bg-blue-100 text-blue-900'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {essay.examLabel}
                  </span>
                  <span className="tabular-nums text-xs font-bold text-slate-500">
                    سؤال مقالي #{essay.number}
                  </span>
                </div>

                <h3 className="mt-3 text-sm sm:text-base font-extrabold leading-relaxed text-sky-950">
                  {essay.question}
                </h3>

                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
                  <div className="text-xs font-extrabold text-emerald-800">
                    الإجابة النموذجية العلمية والمركزة:
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm leading-relaxed text-emerald-950">
                    {essay.modelAnswer.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  {essay.legalBasis && (
                    <div className="pt-2 border-t border-emerald-200/80 text-[11px] font-bold text-sky-900">
                      السند القانوني والمرجع: {essay.legalBasis}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
