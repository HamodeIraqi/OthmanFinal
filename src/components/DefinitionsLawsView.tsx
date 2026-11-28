import { useState } from 'react';
import { BookOpen, CheckCircle2, Gavel, Landmark, Scale, Search } from 'lucide-react';
import { chapters } from '../data/chapters';
import { definitionsBank, lawsBank } from '../data/definitionsAndLaws';

export function DefinitionsLawsView() {
  const [section, setSection] = useState<'definitions' | 'laws'>('definitions');
  const [search, setSearch] = useState<string>('');
  const [jurisdiction, setJurisdiction] = useState<'الكل' | 'عراقي' | 'دولي / مقارن'>('الكل');

  const q = search.trim().toLowerCase();

  const filteredDefs = definitionsBank.filter(
    (d) =>
      !q ||
      d.term.toLowerCase().includes(q) ||
      (d.englishTerm && d.englishTerm.toLowerCase().includes(q)) ||
      d.definition.toLowerCase().includes(q) ||
      d.examQuestion.toLowerCase().includes(q)
  );

  const filteredLaws = lawsBank.filter((l) => {
    const matchJur = jurisdiction === 'الكل' || l.jurisdiction === jurisdiction;
    const matchQ =
      !q ||
      l.lawName.toLowerCase().includes(q) ||
      l.lawNumber.toLowerCase().includes(q) ||
      l.article.toLowerCase().includes(q) ||
      l.keyProvision.toLowerCase().includes(q) ||
      l.examQuestion.toLowerCase().includes(q);
    return matchJur && matchQ;
  });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="rounded-3xl border border-sky-200/90 bg-gradient-to-bl from-[#E0F2FE] via-[#F0F9FF] to-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
              <Scale className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              <span>مرجع الأسئلة التعريفية والنصوص القانونية بصيغة الامتحان المرتب</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-black text-sky-950">
              الأسئلة التعريفية وسجل القوانين والمواد التشريعية
            </h1>
            <p className="mt-1 text-sm text-sky-900/80">
              جميع التعاريف القانونية والفنية والمقارنات الأساسية، مع فهرس شامل للقوانين العراقية
              والمقارنة وأرقام المواد المذكورة في محاضرات الدكتور عثمان.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن مصطلح أو رقم قانون أو مادة..."
              className="w-full rounded-xl border border-sky-200 bg-white py-2.5 pr-9 pl-3 text-xs font-medium text-sky-950 placeholder:text-sky-600/60 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
          </div>
        </div>

        {/* Toggle Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSection('definitions')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition ${
              section === 'definitions'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'border border-sky-200 bg-white text-sky-900 hover:bg-sky-50'
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>الأسئلة التعريفية والمفاهيم ({definitionsBank.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSection('laws')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition ${
              section === 'laws'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'border border-sky-200 bg-white text-sky-900 hover:bg-sky-50'
            }`}
          >
            <Gavel className="h-4 w-4" aria-hidden="true" />
            <span>القوانين والمواد التشريعية ({lawsBank.length})</span>
          </button>

          {section === 'laws' && (
            <div className="mr-auto flex items-center gap-1.5">
              {(['الكل', 'عراقي', 'دولي / مقارن'] as const).map((j) => (
                <button
                  key={j}
                  type="button"
                  onClick={() => setJurisdiction(j)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    jurisdiction === j
                      ? 'bg-blue-700 text-white'
                      : 'border border-sky-200 bg-white text-sky-900 hover:bg-sky-50'
                  }`}
                >
                  {j}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Definitions Grid */}
      {section === 'definitions' && (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredDefs.map((item, idx) => {
            const ch = chapters.find((c) => c.id === item.chapterId);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-sky-200/90 bg-white p-5 shadow-[0_3px_14px_-5px_rgba(2,132,199,0.1)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="tabular-nums flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-xs font-black text-sky-800">
                        {idx + 1}
                      </span>
                      <span className="rounded-md bg-sky-50 border border-sky-200 px-2 py-0.5 text-[11px] font-bold text-sky-800">
                        {item.category}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500">
                      {ch?.numberLabel} • {item.sourceRef}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-base font-black text-sky-950">{item.term}</h2>
                    {item.englishTerm && (
                      <span
                        dir="ltr"
                        className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700"
                      >
                        {item.englishTerm}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/70 px-3.5 py-2.5 text-xs font-extrabold text-sky-900">
                    صيغة السؤال الامتحاني: {item.examQuestion}
                  </div>

                  <div className="mt-3 rounded-xl border border-emerald-200/80 bg-emerald-50/45 p-3.5 text-xs sm:text-sm leading-relaxed text-emerald-950">
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>التعريف النموذجي المعتمد:</span>
                    </div>
                    <p>{item.definition}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Laws List */}
      {section === 'laws' && (
        <div className="space-y-4">
          {filteredLaws.map((law, idx) => {
            const ch = chapters.find((c) => c.id === law.chapterId);
            return (
              <article
                key={law.id}
                className="rounded-2xl border border-sky-200/90 bg-white p-5 sm:p-6 shadow-[0_3px_14px_-5px_rgba(2,132,199,0.1)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="tabular-nums flex h-8 w-8 items-center justify-center rounded-xl bg-sky-600 text-xs font-black text-white">
                      {idx + 1}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-extrabold ${
                        law.jurisdiction === 'عراقي'
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                          : 'bg-blue-100 text-blue-900 border border-blue-200'
                      }`}
                    >
                      <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>تشريع {law.jurisdiction}</span>
                    </span>
                    <span className="tabular-nums rounded-lg bg-sky-50 border border-sky-200 px-2.5 py-1 text-xs font-extrabold text-sky-900">
                      {law.lawNumber}
                    </span>
                  </div>
                  {ch && (
                    <span className="text-xs font-bold text-slate-500">
                      المرجع: {ch.numberLabel}
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-lg font-black text-sky-950">{law.lawName}</h2>
                <p className="mt-1 text-xs font-bold text-sky-700">المواد ذات الصلة: {law.article}</p>

                <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/50 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-800">
                  <span className="font-extrabold text-sky-900">مضمون النصوص والأحكام: </span>
                  {law.keyProvision}
                </div>

                <div className="mt-3.5 grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5">
                    <div className="text-[11px] font-extrabold text-sky-800">
                      سؤال قانوني بصيغة الامتحان:
                    </div>
                    <p className="mt-1 text-xs sm:text-sm font-bold leading-relaxed text-sky-950">
                      {law.examQuestion}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>الإجابة القانونية المركزة:</span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-emerald-950">
                      {law.examAnswer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
