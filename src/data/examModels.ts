import type { EssayQuestion, MCQQuestion, TrueFalseQuestion } from '../types';
import { chapters } from './chapters';
import { essayQuestions } from './essays';

export interface ExamPaperModel {
  id: string;
  title: string;
  subtitle: string;
  termLabel: string;
  s1BranchA: EssayQuestion;
  s1BranchB: EssayQuestion;
  s2Items: EssayQuestion[]; // 5 items (أ - هـ), answer 3
  s3Mcqs: MCQQuestion[]; // 10 items
  s4TrueFalse: TrueFalseQuestion[]; // 10 items
}

const scenarios = essayQuestions.filter((e) => e.formatType === 'scenario');
const discussions = essayQuestions.filter((e) => e.formatType === 'discuss');

export const presetExamModels: ExamPaperModel[] = [
  {
    id: 'model-1',
    title: 'النموذج الامتحاني الشامل (أ)',
    subtitle: 'يغطي الفصول الثمانية كافة — مطابق لصيغة الامتحان الرسمي في المعهد العالي لإعداد وتأهيل القادة',
    termLabel: 'الدبلوم العالي المهني في القيادة الرقمية / الدورة الأولى',
    s1BranchA: scenarios[0], // عقد المليار دينار
    s1BranchB: scenarios[1], // حذف معاملة مواطن بسبب خلل قاعدة البيانات
    s2Items: [
      discussions[0], // الحكومة مقابل الحوكمة
      discussions[2], // أبعاد المشروعية
      discussions[5], // التوقيع الإلكتروني مقابل الرقمي
      discussions[9], // الأمن السيبراني مقابل حماية البيانات
      discussions[10], // المدنية مقابل التأديبية
    ],
    s3Mcqs: [
      chapters[0].mcqs[3],
      chapters[1].mcqs[0],
      chapters[1].mcqs[10],
      chapters[2].mcqs[11],
      chapters[2].mcqs[15],
      chapters[3].mcqs[9],
      chapters[4].mcqs[5],
      chapters[5].mcqs[1],
      chapters[6].mcqs[7],
      chapters[7].mcqs[21],
    ],
    s4TrueFalse: [
      chapters[0].trueFalse[0],
      chapters[1].trueFalse[1],
      chapters[1].trueFalse[10],
      chapters[2].trueFalse[6],
      chapters[2].trueFalse[14],
      chapters[3].trueFalse[7],
      chapters[4].trueFalse[9],
      chapters[5].trueFalse[12],
      chapters[6].trueFalse[4],
      chapters[7].trueFalse[19],
    ],
  },
  {
    id: 'model-2',
    title: 'النموذج الامتحاني الشامل (ب)',
    subtitle: 'تركيز عميق على المشروعية، حماية البيانات، الذكاء الاصطناعي، والقواعد التشريعية العراقية',
    termLabel: 'الدبلوم العالي المهني في القيادة الرقمية / نموذج تدريبي (ب)',
    s1BranchA: scenarios[3], // اختراق منصة وإصدار قرار مزيف
    s1BranchB: scenarios[4], // حادث الإشارات المرورية بالذكاء الاصطناعي
    s2Items: [
      discussions[3], // الخطأ الخوارزمي وقابلية التفسير
      discussions[4], // مبادئ الأونسيترال واستثناءات 78/2012
      discussions[8], // البيانات الشخصية والحساسة والمجهلة
      discussions[13], // المسؤولية عن الذكاء الاصطناعي والضمانات الـ 6
      discussions[16], // واجبات الموظف والمخالفة التأديبية الإلكترونية
    ],
    s3Mcqs: [
      chapters[0].mcqs[14],
      chapters[1].mcqs[6],
      chapters[2].mcqs[2],
      chapters[2].mcqs[10],
      chapters[3].mcqs[1],
      chapters[3].mcqs[14],
      chapters[4].mcqs[11],
      chapters[5].mcqs[13],
      chapters[6].mcqs[2],
      chapters[7].mcqs[8],
    ],
    s4TrueFalse: [
      chapters[0].trueFalse[12],
      chapters[1].trueFalse[4],
      chapters[2].trueFalse[11],
      chapters[3].trueFalse[2],
      chapters[3].trueFalse[16],
      chapters[4].trueFalse[13],
      chapters[5].trueFalse[1],
      chapters[5].trueFalse[17],
      chapters[6].trueFalse[8],
      chapters[7].trueFalse[12],
    ],
  },
  {
    id: 'model-3',
    title: 'النموذج الامتحاني الشامل (ج)',
    subtitle: 'تركيز على الأرشفة، الإثبات الرقمي، تبادل البيانات، المسؤولية عن الأخطاء التقنية، والوظيفة العامة',
    termLabel: 'الدبلوم العالي المهني في القيادة الرقمية / نموذج تدريبي (ج)',
    s1BranchA: scenarios[5], // تسريب بيانات حساسة والمساءلة عن نظام الحماية
    s1BranchB: scenarios[7], // تجاوز موظف لصلاحياته ونسخ ملفات سرية
    s2Items: [
      discussions[1], // المعوقات الأربعة والامتثال القانوني
      discussions[6], // الأرشفة الإلكترونية ودورة حياة الوثيقة
      discussions[7], // المعايير القضائية الخمسة وسلسلة الحيازة
      discussions[11], // طبقات المسؤولية الأربع والخطأ التقني
      discussions[15], // الخصائص القانونية للمعلومات ومواد 61 و65 وعناصر الإدارة الإلكترونية
    ],
    s3Mcqs: [
      chapters[0].mcqs[18],
      chapters[1].mcqs[18],
      chapters[2].mcqs[13],
      chapters[2].mcqs[19],
      chapters[3].mcqs[12],
      chapters[4].mcqs[16],
      chapters[4].mcqs[23],
      chapters[5].mcqs[18],
      chapters[6].mcqs[13],
      chapters[7].mcqs[19],
    ],
    s4TrueFalse: [
      chapters[0].trueFalse[15],
      chapters[1].trueFalse[18],
      chapters[2].trueFalse[23],
      chapters[3].trueFalse[13],
      chapters[4].trueFalse[14],
      chapters[4].trueFalse[24],
      chapters[5].trueFalse[21],
      chapters[6].trueFalse[14],
      chapters[7].trueFalse[20],
      chapters[7].trueFalse[24],
    ],
  },
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateRandomExamModel(): ExamPaperModel {
  const pickedScenarios = shuffle(scenarios).slice(0, 2);
  const pickedDiscussions = shuffle(discussions).slice(0, 5);
  const allMcqs = chapters.flatMap((c) => c.mcqs);
  const allTf = chapters.flatMap((c) => c.trueFalse);

  return {
    id: `custom-${Date.now()}`,
    title: 'نموذج امتحاني مولّد عشوائياً',
    subtitle: 'ورقة امتحانية متجددة منتقاة من بنك الفصول الثمانية بنفس صيغة الامتحان الرسمي',
    termLabel: 'الدبلوم العالي المهني في القيادة الرقمية / نموذج اختبار عشوائي',
    s1BranchA: pickedScenarios[0],
    s1BranchB: pickedScenarios[1],
    s2Items: pickedDiscussions,
    s3Mcqs: shuffle(allMcqs).slice(0, 10),
    s4TrueFalse: shuffle(allTf).slice(0, 10),
  };
}
