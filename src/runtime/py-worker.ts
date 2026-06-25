// src/runtime/py-worker.ts — module-type Web Worker. Pyodide yaşam döngüsü + izole çalıştırma.
// NOT: loadPyodide DİNAMİK import edilir (@vite-ignore) — Vite public asset'i build'de çözmeye
// çalışmasın diye. Statik import build'i kırar.
import type { RunResult } from './types';

let pyodide: any = null;
let interruptBuffer: Int32Array | null = null;
let sharedNs: any = null;           // hücreler arası paylaşımlı namespace
let outBuf: string[] = [];
let errBuf: string[] = [];

// Python yardımcısı: izole exec + son-ifade repr + exception yakalama + figür yakalama
const PY_HELPER = `
import ast, io, base64, traceback as _tb
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as _plt

def _pyog_figs():
    out=[]
    for n in _plt.get_fignums():
        f=_plt.figure(n); b=io.BytesIO()
        f.savefig(b, format='png', dpi=110, bbox_inches='tight'); b.seek(0)
        out.append(base64.b64encode(b.read()).decode('ascii'))
    _plt.close('all'); return out

def _pyog_run(code, ns):
    result=None; err=None
    try:
        tree=ast.parse(code, '<ogrenci>', 'exec'); last=None
        if tree.body and isinstance(tree.body[-1], ast.Expr):
            last=tree.body.pop()
        exec(compile(tree, '<ogrenci>', 'exec'), ns)
        if last is not None:
            v=eval(compile(ast.Expression(last.value), '<ogrenci>', 'eval'), ns)
            if v is not None: result=repr(v)
    except BaseException as e:
        tbe=_tb.TracebackException.from_exception(e); line=None
        for fr in tbe.stack:
            if fr.filename=='<ogrenci>': line=fr.lineno
        err={'type': type(e).__name__, 'message': str(e), 'traceback': ''.join(tbe.format()), 'lineno': line}
    return {'result': result, 'error': err, 'figures': _pyog_figs()}
`;

const ready = (async () => {
  const { loadPyodide } = await import(/* @vite-ignore */ '/assets/pyodide/pyodide.mjs');
  pyodide = await loadPyodide({ indexURL: '/assets/pyodide/' });
  // batched callback satır içeriğini newline OLMADAN verir (newline'da tetiklenir);
  // print'in gerçek davranışını korumak için her satıra '\n' ekle.
  pyodide.setStdout({ batched: (s: string) => outBuf.push(s + '\n') });
  pyodide.setStderr({ batched: (s: string) => errBuf.push(s + '\n') });
  await pyodide.loadPackage(['numpy', 'matplotlib']);
  await pyodide.runPythonAsync(PY_HELPER);
  sharedNs = pyodide.globals.get('dict')();
})();

self.onmessage = async (e: MessageEvent) => {
  const m = e.data;
  if (m.cmd === 'init') {
    await ready;
    interruptBuffer = new Int32Array(m.interruptBuffer);
    pyodide.setInterruptBuffer(interruptBuffer);
    (self as any).postMessage({ type: 'ready' });
    return;
  }
  if (m.cmd === 'run') {
    await ready;
    if (interruptBuffer) interruptBuffer[0] = 0;
    if (m.packages?.length) await pyodide.loadPackage(m.packages);
    outBuf = []; errBuf = [];
    // izolasyon: fresh ise yeni dict, değilse paylaşımlı namespace
    const ns = m.fresh ? pyodide.globals.get('dict')() : sharedNs;
    const runFn = pyodide.globals.get('_pyog_run');
    let result: RunResult;
    try {
      const proxy = runFn(m.code, ns);
      const r = proxy.toJs({ dict_converter: Object.fromEntries });
      proxy.destroy();
      result = {
        ok: !r.error, stdout: outBuf.join(''), stderr: errBuf.join(''),
        result: r.result ?? null, figures: r.figures ?? [], error: r.error ?? null, timedOut: false,
      };
    } catch (err: any) {
      // KeyboardInterrupt (timeout interrupt) dahil
      const msg = String(err?.message ?? err);
      result = { ok: false, stdout: outBuf.join(''), stderr: errBuf.join(''), result: null, figures: [],
        error: { type: 'KeyboardInterrupt', message: msg, traceback: msg, lineno: null },
        timedOut: /KeyboardInterrupt/.test(msg) };
    } finally {
      runFn.destroy();
      if (m.fresh) ns.destroy();
    }
    (self as any).postMessage({ type: 'result', id: m.id, result });
  }
};
