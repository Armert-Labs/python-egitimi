import type { ExerciseDef, GradeResult } from './types';
import type { PyRuntime } from './py-runtime';
import { humanizeError } from './errors-tr';

export async function grade(ex: ExerciseDef, studentCode: string, runtime?: PyRuntime): Promise<GradeResult> {
  const rt = runtime ?? (await import('./py-runtime')).PyRuntime.get();
  const setup = ex.setup ? ex.setup + '\n' : '';
  // 1) Öğrenci kodunu (+ setup) izole namespace'te çalıştır
  const studentRun = await rt.run(setup + studentCode, { freshNamespace: true, packages: ex.packages });
  if (!studentRun.ok && studentRun.error) {
    const h = humanizeError(studentRun.error);
    return { passed: false, message: `${h.title}. ${h.explanation}`, hint: h.hint };
  }
  // 2) stdout beklentisi (print tabanlı alıştırmalar)
  if (ex.expectStdout && !studentRun.stdout.includes(ex.expectStdout)) {
    return { passed: false, message: 'Henüz tam değil.', hint: ex.hintOnFail ?? `Beklenen çıktı: "${ex.expectStdout}"` };
  }
  // 3) Gizli testler (varsa) — kod+test birlikte izole çalışır
  if (ex.tests) {
    const testRun = await rt.run(`${setup}${studentCode}\n${ex.tests}`, { freshNamespace: true, packages: ex.packages });
    if (!testRun.ok) {
      const base = ex.hintOnFail ?? 'Beklenen sonucu üretmedi.';
      const detail = testRun.error?.type === 'AssertionError'
        ? 'Bir test koşulu sağlanmadı.' : (testRun.error ? humanizeError(testRun.error).explanation : '');
      return { passed: false, message: 'Henüz tam değil.', hint: `${base} ${detail}`.trim() };
    }
  }
  return { passed: true, message: 'Doğru! Tebrikler 🎉', hint: null };
}
