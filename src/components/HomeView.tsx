import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Cpu,
  FileSignature,
  FileSpreadsheet,
  FileText,
  Gavel,
  Landmark,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { chapters } from '../data/chapters';
import { definitionsBank, lawsBank } from '../data/definitionsAndLaws';
import { essayQuestions } from '../data/essays';
import type { ActiveTab } from './Navbar';

interface HomeViewProps {
  onOpenChapter: (chapterId: number) => void;
  onSelectTab: (tab: ActiveTab) => void;
}

const iconMap: Record<string, typeof Scale> = {
  Scale,
  Landmark,
  FileSignature,
  ShieldCheck,
  Gavel,
  Cpu,
  Building2,
  Briefcase,
};

export function HomeView({ onOpenChapter, onSelectTab }: HomeViewProps) {
  const totalMcqs = chapters.reduce((acc, c) => acc + c.mcqs.length, 0);
  const totalTf = chapters.reduce((acc, c) => acc + c.trueFalse.length, 0);

  return (
    <div className="space-y-8">
      {/* Hero Banner — Airy Light Sky-Blue Academic Aesthetic */}
      <section className="relative overflow-hidden rounded-3xl border border-sky-200/90 bg-gradient-to-bl from-[#E0F2FE] via-[#F0F9FF] to-white p-6 sm:p-10 shadow-[0_12px_40px_-12px_rgba(2,132,199,0.16)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-sky-300/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-10 h-56 w-56 rounded-full bg-blue-300/20 blur-3xl"
        />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sky-300/80 bg-white/85 px-3.5 py-1.5 text-xs font-bold text-sky-800 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              <span>جمهورية العراق • الأمانة العامة لمجلس الوزراء • المعهد العالي لإعداد وتأهيل القادة</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black leading-tight text-sky-950">
              الثقافة القانونية والتنظيمية في عصر التحول الرقمي
            </h1>

            <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-sky-900/85">
              منصة مراجعة واختبارات تفاعلية متكاملة لمحاضرات{' '}
              <strong className="font-extrabold text-sky-950">
                المستشار الأستاذ الدكتور عثمان سلمان العبودي
              </strong>{' '}
              والمستشار أ.د. مازن راضي ليلو ضمن برنامج الدبلوم العالي المهني في القيادة الرقمية —
              مقسمة إلى 8 فصول مع بنوك أسئلة اختيار من متعدد (بالإشارة الخضراء للإجابة الصحيحة)،
              وصح وخطأ، و25 سؤالاً مقالياً وتطبيقياً، وسجل التعاريف والقوانين، ونموذج الورقة الامتحانية الرسمية.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenChapter(1)}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-sky-600 to-blue-600 px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-sky-300/60 transition hover:from-sky-700 hover:to-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>ابدأ مراجعة الفصول الثمانية</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectTab('exam')}
                className="inline-flex items-center gap-2 rounded-2xl border border-sky-300 bg-white px-5 py-3 text-sm font-extrabold text-sky-900 shadow-xs transition hover:border-sky-400 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                <FileSpreadsheet className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>معاينة وطباعة نموذج الامتحان الرسمي</span>
              </button>
            </div>
          </div>

          {/* Summary KPI Grid */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onSelectTab('chapters')}
              className="rounded-2xl border border-sky-200 bg-white/95 p-4 text-right shadow-xs transition hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md"
            >
              <div className="text-xs font-bold text-sky-600">اختيار من متعدد MCQ</div>
              <div className="tabular-nums mt-1 text-2xl sm:text-3xl font-black text-sky-950">
                {totalMcqs}
              </div>
              <div className="mt-1 text-[11px] font-semibold text-emerald-700">
                25 سؤالاً × 8 فصول (بالأخضر)
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('truefalse')}
              className="rounded-2xl border border-sky-200 bg-white/95 p-4 text-right shadow-xs transition hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md"
            >
              <div className="text-xs font-bold text-sky-600">أسئلة صح وخطأ</div>
              <div className="tabular-nums mt-1 text-2xl sm:text-3xl font-black text-sky-950">
                {totalTf}
              </div>
              <div className="mt-1 text-[11px] font-semibold text-sky-700">
                25 سؤالاً لكل فصل + مختارات 25
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('essays')}
              className="rounded-2xl border border-sky-200 bg-white/95 p-4 text-right shadow-xs transition hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md"
            >
              <div className="text-xs font-bold text-sky-600">أسئلة مقالية وتطبيقية</div>
              <div className="tabular-nums mt-1 text-2xl sm:text-3xl font-black text-sky-950">
                {essayQuestions.length}
              </div>
              <div className="mt-1 text-[11px] font-semibold text-sky-700">
                بنفس صيغة س1 و س2 بالصور
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('laws')}
              className="rounded-2xl border border-sky-200 bg-white/95 p-4 text-right shadow-xs transition hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md"
            >
              <div className="text-xs font-bold text-sky-600">التعاريف والقوانين</div>
              <div className="tabular-nums mt-1 text-2xl sm:text-3xl font-black text-sky-950">
                {definitionsBank.length + lawsBank.length}
              </div>
              <div className="mt-1 text-[11px] font-semibold text-sky-700">
                {definitionsBank.length} تعريفاً + {lawsBank.length} منظومات قانونية
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 8 Chapters Grid */}
      <section aria-labelledby="chapters-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="chapters-heading" className="text-xl sm:text-2xl font-black text-sky-950">
              الفصول الدراسية الثمانية (بنك الأسئلة المنظّم)
            </h2>
            <p className="text-sm text-sky-800/80">
              اختر أي فصل لعرض 25 سؤال اختيار من متعدد (مع الإجابة الصحيحة باللون الأخضر) و25 سؤال صح وخطأ
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span>الإجابات الصحيحة مظللة باللون الأخضر مع التعليل</span>
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {chapters.map((chapter) => {
            const Icon = iconMap[chapter.iconName] ?? BookOpen;
            return (
              <article
                key={chapter.id}
                className="group flex flex-col justify-between rounded-2xl border border-sky-200/90 bg-white p-5 shadow-[0_4px_20px_-6px_rgba(2,132,199,0.1)] transition-all hover:-translate-y-1 hover:border-sky-400 hover:shadow-[0_12px_28px_-8px_rgba(2,132,199,0.2)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-lg bg-sky-100 px-2.5 py-1 text-xs font-extrabold text-sky-800">
                      {chapter.numberLabel}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600 transition-colors group-hover:bg-sky-600 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-3 text-base font-extrabold leading-snug text-sky-950 group-hover:text-sky-700 transition-colors">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {chapter.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-sky-100 space-y-3">
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                    <span className="tabular-nums rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-emerald-800">
                      {chapter.mcqs.length} MCQ
                    </span>
                    <span className="tabular-nums rounded-md bg-sky-50 border border-sky-200 px-2 py-0.5 text-sky-800">
                      {chapter.trueFalse.length} صح/خطأ
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-sky-50 py-2 text-xs font-extrabold text-sky-800 transition hover:bg-sky-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    <span>دخول إلى أسئلة الفصل</span>
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Access Feature Cards */}
      <section aria-label="أقسام الامتحان والمراجعة السريعة" className="grid gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() => onSelectTab('essays')}
          className="group rounded-2xl border border-sky-200 bg-gradient-to-br from-white to-sky-50/70 p-6 text-right shadow-xs transition hover:border-sky-400 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white transition-colors">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-extrabold text-sky-950">25 سؤالاً مقالياً وتطبيقياً</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            مصاغة تماماً بصيغة الصورتين المرفقتين: حالات عملية تطبيقية (س1 — 25 درجة) وأسئلة
            &laquo;ناقش بإجابة علمية ومركزة — خمسة أسطر&raquo; (س2 — 15 درجة) مع الإجابة النموذجية.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('laws')}
          className="group rounded-2xl border border-sky-200 bg-gradient-to-br from-white to-sky-50/70 p-6 text-right shadow-xs transition hover:border-sky-400 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white transition-colors">
            <Scale className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-extrabold text-sky-950">الأسئلة التعريفية والقوانين</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            مرجع منظم لكل التعاريف القانونية والفنية والقوانين العراقية والمقارنة (قانون 78/2012،
            المدني 40/1951، الانضباط 14/1991، الإثبات 107/1979، والأونسيترال) بصيغة الامتحان.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('exam')}
          className="group rounded-2xl border border-sky-200 bg-gradient-to-br from-white to-sky-50/70 p-6 text-right shadow-xs transition hover:border-sky-400 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white transition-colors">
            <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-extrabold text-sky-950">ورقة الامتحان الرسمي</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            محاكاة دقيقة لهيكل ورقة الامتحان في الصورتين (ترويسة المعهد العالي، س1، س2، س3، س4،
            توزيع الدرجات 60 درجة) مع نماذج متعددة وتوليد عشوائي وخيار الطباعة المباشرة.
          </p>
        </button>
      </section>
    </div>
  );
}
