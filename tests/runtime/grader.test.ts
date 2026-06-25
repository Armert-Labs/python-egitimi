import { describe, it, expect } from 'vitest';
import { grade } from '../../src/runtime/grader';
import type { RunResult, RunOptions } from '../../src/runtime/types';

// Sahte runtime: verilen koda göre önceden belirlenmiş sonuç döndürür
function fakeRuntime(map: (code: string) => Partial<RunResult>) {
  return { run: async (code: string, _o?: RunOptions): Promise<RunResult> => ({
    ok: true, stdout: '', stderr: '', result: null, figures: [], error: null, timedOut: false, ...map(code),
  }) } as any;
}

const ex = { id: 'x', starterCode: '', tests: 'assert topla(2,3) == 5', solution: 'def topla(a,b): return a+b' };

describe('grade', () => {
  it('testler geçince passed=true', async () => {
    const rt = fakeRuntime(() => ({ ok: true }));
    const r = await grade(ex, 'def topla(a,b): return a+b', rt);
    expect(r.passed).toBe(true);
  });
  it('testler patlayınca passed=false + Türkçe ipucu', async () => {
    const rt = fakeRuntime((code) => code.includes('assert')
      ? { ok: false, error: { type: 'AssertionError', message: '', traceback: '', lineno: 1 } } : { ok: true });
    const r = await grade({ ...ex, hintOnFail: 'topla fonksiyonu a+b döndürmeli' }, 'def topla(a,b): return a*b', rt);
    expect(r.passed).toBe(false);
    expect(r.hint).toContain('topla');
  });
  it('öğrenci kodu çalışmazsa (syntax) testlere geçmeden başarısız', async () => {
    const rt = fakeRuntime((code) => !code.includes('assert')
      ? { ok: false, error: { type: 'SyntaxError', message: 'invalid syntax', traceback: '', lineno: 1 } } : { ok: true });
    const r = await grade(ex, 'def topla(', rt);
    expect(r.passed).toBe(false);
    expect(r.message).toContain('Sözdizimi');
  });
  it('expectStdout: doğru çıktı ✅, yanlış ❌', async () => {
    const rt = fakeRuntime((code) => ({ ok: true, stdout: code.includes('Merhaba') ? 'Merhaba\n' : 'Başka\n' }));
    const def = { id: 's', starterCode: '', expectStdout: 'Merhaba', solution: '' };
    expect((await grade(def, 'print("Merhaba")', rt)).passed).toBe(true);
    expect((await grade(def, 'print("X")', rt)).passed).toBe(false);
  });
});
