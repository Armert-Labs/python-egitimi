import { describe, it, expect } from 'vitest';
import { humanizeError } from '../../src/runtime/errors-tr';

describe('humanizeError', () => {
  it('NameError → tanımsız değişken ipucu (TR)', () => {
    const h = humanizeError({ type: 'NameError', message: "name 'x' is not defined", traceback: '', lineno: 3 });
    expect(h.title).toContain('Tanımsız');
    expect(h.explanation).toContain("'x'");
    expect(h.hint.length).toBeGreaterThan(0);
    expect(h.lineno).toBe(3);
  });
  it('SyntaxError → sözdizimi ipucu', () => {
    const h = humanizeError({ type: 'SyntaxError', message: 'invalid syntax', traceback: '', lineno: 1 });
    expect(h.title).toContain('Sözdizimi');
  });
  it('bilinmeyen tür → genel ama Türkçe mesaj', () => {
    const h = humanizeError({ type: 'ZeroDivisionError', message: 'division by zero', traceback: '', lineno: 2 });
    expect(h.title.length).toBeGreaterThan(0);
    expect(h.explanation).not.toBe('');
  });
});
