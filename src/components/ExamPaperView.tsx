import { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Printer,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  generateRandomExamModel,
  presetExamModels,
  type ExamPaperModel,
} from '../data/examModels';

const arabicLetters = ['أ', 'ب', 'ج', 'د', 'هـ'] as const;

export function ExamPaperView() {
  const [exam, setExam] = useState<ExamPaperModel>(presetExamModels[0]);
  const [showAnswers, setShowAnswers] = useState<boolean>(true);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Control Bar (Hidden on Print) */}
      <section className="no-print rounded-3xl border border-sky-200/90 bg-gradient-to-bl from-[#E0F2FE] via-[#F0F9FF] to-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
              <FileSpreadsheet className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              <span>مطابق تماماً لتخطيط وتوزيع درجات الصورتين المرفقتين (60 درجة)</span>
            </div>
            <h1 className="mt-2 text-xl sm:text-2xl font-black text-sky-950">
              نموذج الورقة الامتحانية الرسمية
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-sky-900/80">{exam.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAnswers((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                showAnswers
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : 'border-sky-300 bg-white text-sky-900'
              }`}
            >
              {showAnswers ? (
                <>
                  <Eye className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>إظهار الحلول بالأخضر</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <span>نسخة امتحان بدون حلول</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setExam(generateRandomExamModel())}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-white px-3.5 py-2 text-xs font-extrabold text-sky-900 hover:bg-sky-50"
            >
              <Shuffle className="h-4 w-4 text-sky-600" aria-hidden="true" />
              <span>توليد امتحان جديد</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-l from-sky-600 to-blue-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:from-sky-700 hover:to-blue-700"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>طباعة / حفظ PDF</span>
            </button>
          </div>
        </div>

        {/* Preset Model Switcher */}
        <div className="mt-4 flex flex-wrap gap-2">
          {presetExamModels.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setExam(m)}
              className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                exam.id === m.id
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'border border-sky-200 bg-white text-sky-900 hover:bg-sky-50'
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>
      </section>

      {/* OFFICIAL EXAM SHEET — Faithful Replica of Attached Images in Clean Light-Blue Academic Framing */}
      <article className="exam-sheet mx-auto max-w-4xl rounded-2xl border-2 border-sky-900/80 bg-white p-5 sm:p-10 shadow-[0_12px_40px_-10px_rgba(15,41,66,0.16)] text-slate-900">
        {/* Official Header Grid */}
        <header className="border-b-2 border-sky-900 pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-4 text-center sm:text-right">
            {/* Right column (in RTL: first) */}
            <div className="space-y-0.5 text-xs sm:text-[13px] font-bold leading-relaxed text-sky-950">
              <div>الأمانة العامة لمجلس الوزراء</div>
              <div>دائرة المعهد العالي لإعداد وتأهيل القادة</div>
              <div>{exam.termLabel}</div>
              <div>المادة: الثقافة القانونية والتنظيمية في عصر التحول الرقمي</div>
              <div>وقت الامتحان: ساعة واحدة</div>
            </div>

            {/* Center Emblem */}
            <div className="flex flex-col items-center justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-sky-800 bg-gradient-to-b from-sky-50 to-sky-100 p-2 shadow-inner">
                <svg
                  viewBox="0 0 80 80"
                  className="h-full w-full text-sky-900"
                  aria-label="شعار المعهد العالي لإعداد وتأهيل القادة"
                >
                  <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  <circle cx="40" cy="40" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
                  <path
                    d="M40 16 L46 28 L58 28 L49 36 L52 48 L40 41 L28 48 L31 36 L22 28 L34 28 Z"
                    fill="currentColor"
                    opacity="0.18"
                  />
                  <text
                    x="40"
                    y="38"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="800"
                    fill="currentColor"
                  >
                    المعهد العالي
                  </text>
                  <text
                    x="40"
                    y="50"
                    textAnchor="middle"
                    fontSize="7"
                    fontWeight="700"
                    fill="currentColor"
                  >
                    لإعداد القادة
                  </text>
                </svg>
              </div>
            </div>

            {/* Left column (Student Info) */}
            <div className="space-y-3 text-xs sm:text-[13px] font-bold text-sky-950 text-right">
              <div className="flex items-center gap-2">
                <span className="shrink-0">اسم الطالب الثلاثي:</span>
                <span className="flex-1 border-b border-dotted border-slate-500 h-4" />
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span>الشعبة:</span>
                  <span className="text-slate-500">(...........)</span>
                </div>
                <div className="flex flex-1 items-center gap-1.5">
                  <span>التوقيع:</span>
                  <span className="flex-1 border-b border-dotted border-slate-500 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Exam Note Strip */}
          <div className="mt-4 rounded-lg bg-sky-100/90 border border-sky-300 py-1.5 text-center text-xs sm:text-sm font-black text-sky-950">
            ملاحظة: الإجابة على جميع الأسئلة مع مراعاة الترك الضمني
          </div>
        </header>

        <div className="mt-6 space-y-7">
          {/* ======================= س1 (25 درجة) ======================= */}
          <section className="print-break-inside-avoid space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-sky-200/75 border border-sky-300 px-3.5 py-2 text-sm font-black text-sky-950">
              <span>س1 / أجب عن فرع واحد فقط؟</span>
              <span className="tabular-nums">(25 درجة)</span>
            </div>

            <div className="space-y-4 pr-2 text-xs sm:text-sm leading-relaxed">
              {/* فرع أ */}
              <div className="space-y-2">
                <p className="font-extrabold text-slate-900">
                  <span className="ml-1.5 text-sky-800">أ-</span>
                  {exam.s1BranchA.question}
                </p>
                {showAnswers && (
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950">
                    <div className="font-extrabold text-emerald-800 mb-1">
                      الإجابة النموذجية (فرع أ):
                    </div>
                    <ul className="space-y-1">
                      {exam.s1BranchA.modelAnswer.map((line, i) => (
                        <li key={i}>• {line}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* فرع ب */}
              <div className="space-y-2">
                <p className="font-extrabold text-slate-900">
                  <span className="ml-1.5 text-sky-800">ب-</span>
                  {exam.s1BranchB.question}
                </p>
                {showAnswers && (
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950">
                    <div className="font-extrabold text-emerald-800 mb-1">
                      الإجابة النموذجية (فرع ب):
                    </div>
                    <ul className="space-y-1">
                      {exam.s1BranchB.modelAnswer.map((line, i) => (
                        <li key={i}>• {line}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* ======================= س2 (15 درجة) ======================= */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-sky-200/75 border border-sky-300 px-3.5 py-2 text-sm font-black text-sky-950">
              <div>
                <div>س2 / ناقش العبارات الآتية على أن تكون الإجابة علمية ومركزة (إجابة قصيرة - خمسة أسطر)</div>
                <div className="text-xs font-extrabold text-sky-900 mt-0.5">
                  (ملاحظة: الإجابة عن 3 فروع فقط)
                </div>
              </div>
              <span className="tabular-nums">(15 درجة)</span>
            </div>

            <div className="space-y-3 pr-2 text-xs sm:text-sm leading-relaxed">
              {exam.s2Items.map((item, idx) => (
                <div key={item.id} className="print-break-inside-avoid space-y-1.5">
                  <p className="font-extrabold text-slate-900">
                    <span className="ml-1.5 text-sky-800">{arabicLetters[idx]}-</span>
                    {item.question}
                  </p>
                  {showAnswers && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-xs leading-relaxed text-emerald-950">
                      {item.modelAnswer.map((line, li) => (
                        <div key={li}>• {line}</div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* ======================= س3 (10 درجات) ======================= */}
          <section className="space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-sky-200/75 border border-sky-300 px-3.5 py-2 text-sm font-black text-sky-950">
              <span>س3 / اختر الإجابة الصحيحة؟</span>
              <span className="tabular-nums">(10 درجات)</span>
            </div>

            <div className="space-y-3.5 pr-1 text-xs sm:text-sm">
              {exam.s3Mcqs.map((q, idx) => (
                <div
                  key={q.id}
                  className="print-break-inside-avoid rounded-xl border border-sky-100 bg-sky-50/25 p-3"
                >
                  <p className="font-extrabold text-slate-900">
                    <span className="tabular-nums ml-1.5 text-sky-800">{idx + 1}.</span>
                    {q.question}
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      return (
                        <div
                          key={optIdx}
                          className={`flex items-start gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                            showAnswers && isCorrect
                              ? 'border border-emerald-500 bg-emerald-50 text-emerald-950 font-extrabold'
                              : 'text-slate-800'
                          }`}
                        >
                          <span className="font-black text-sky-900">
                            {arabicLetters[optIdx]})
                          </span>
                          <span className="flex-1">{opt}</span>
                          {showAnswers && isCorrect && (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-emerald-600"
                              aria-label="الإجابة الصحيحة"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ======================= س4 (10 درجات) ======================= */}
          <section className="space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-sky-200/75 border border-sky-300 px-3.5 py-2 text-sm font-black text-sky-950">
              <span>س4 / أجب بكلمة صح أو خطأ؟</span>
              <span className="tabular-nums">(10 درجات)</span>
            </div>

            <div className="space-y-2 pr-1 text-xs sm:text-sm">
              {exam.s4TrueFalse.map((q, idx) => (
                <div
                  key={q.id}
                  className="print-break-inside-avoid flex flex-wrap items-start justify-between gap-2 rounded-lg border border-sky-100/90 px-3 py-2"
                >
                  <p className="flex-1 font-bold text-slate-900 leading-relaxed">
                    <span className="tabular-nums ml-1.5 text-sky-800">{idx + 1}-</span>
                    {q.statement}
                  </p>
                  {showAnswers ? (
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-0.5 text-xs font-black ${
                        q.isTrue
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-rose-300 bg-rose-50 text-rose-800'
                      }`}
                    >
                      {q.isTrue ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          <span>صح</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                          <span>خطأ</span>
                        </>
                      )}
                    </span>
                  ) : (
                    <span className="shrink-0 text-xs font-bold text-slate-400">
                      ( ............. )
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Official Exam Footer matching attached photo */}
        <footer className="mt-10 pt-6 border-t border-sky-200 text-center">
          <p className="text-sm sm:text-base font-black text-sky-950">
            مع تمنياتي لكم بالنجاح والتوفيق
          </p>
          <div className="mt-4 flex justify-end">
            <div className="text-center text-xs sm:text-sm font-extrabold text-sky-950">
              <div>أستاذ المادة</div>
              <div className="mt-1">المستشار أ.د. عثمان سلمان العبودي</div>
            </div>
          </div>
        </footer>
      </article>
    </div>
  );
}
