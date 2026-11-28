import {
  BookOpen,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Home,
  Scale,
  GraduationCap,
} from 'lucide-react';

export type ActiveTab =
  | 'home'
  | 'chapters'
  | 'truefalse'
  | 'essays'
  | 'laws'
  | 'exam';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const navItems: { id: ActiveTab; label: string; badge?: string; icon: typeof Home }[] = [
  { id: 'home', label: 'الرئيسية', icon: Home },
  { id: 'chapters', label: 'الفصول (8)', badge: '200 MCQ', icon: BookOpen },
  { id: 'truefalse', label: 'صح وخطأ', badge: '25×8', icon: CheckCircle2 },
  { id: 'essays', label: 'المقالي', badge: '25', icon: FileText },
  { id: 'laws', label: 'التعاريف والقوانين', icon: Scale },
  { id: 'exam', label: 'نموذج الامتحان', icon: FileSpreadsheet },
];

export function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-sky-200/90 bg-white/92 backdrop-blur-md shadow-[0_2px_16px_-4px_rgba(2,132,199,0.12)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="group flex items-center gap-3 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 rounded-xl p-1"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-200 transition-transform group-hover:scale-105">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-sky-950">
                  محاضرات أ.د. عثمان سلمان العبودي
                </span>
              </div>
              <p className="text-xs font-medium text-sky-700/90">
                الثقافة القانونية والتنظيمية في عصر التحول الرقمي
              </p>
            </div>
          </button>

          {/* Navigation */}
          <nav aria-label="التنقل الرئيسي" className="flex flex-wrap items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-1 ${
                    isActive
                      ? 'bg-gradient-to-l from-sky-600 to-blue-600 text-white shadow-sm shadow-sky-300/70'
                      : 'text-sky-900 hover:bg-sky-100/80 hover:text-sky-700'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`tabular-nums rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
