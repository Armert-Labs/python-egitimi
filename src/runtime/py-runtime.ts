// src/runtime/py-runtime.ts — Worker'ı saran tekil istemci. İki katmanlı timeout.
import PyWorker from './py-worker?worker';
import type { RunResult, RunOptions } from './types';

export class PyRuntime {
  private static _i: PyRuntime | null = null;
  private worker: Worker;
  private interruptBuf: Int32Array | null = null;
  private readyPromise: Promise<void>;
  private pending: Map<number, (r: RunResult) => void> = new Map();
  private nextId = 1;

  static get(): PyRuntime { return (this._i ??= new PyRuntime()); }

  private constructor() { this.worker = this.spawn(); this.readyPromise = this.init(); }

  private spawn(): Worker {
    const w = new PyWorker();
    w.onmessage = (e: MessageEvent) => {
      const m = e.data;
      if (m.type === 'result') this.pending.get(m.id)?.(m.result), this.pending.delete(m.id);
    };
    return w;
  }

  private init(): Promise<void> {
    return new Promise((resolve) => {
      const onReady = (e: MessageEvent) => {
        if (e.data?.type === 'ready') { this.worker.removeEventListener('message', onReady); resolve(); }
      };
      this.worker.addEventListener('message', onReady);
      // crossOriginIsolated yoksa interrupt buffer kurulamaz → sadece terminate fallback
      if (self.crossOriginIsolated) {
        this.interruptBuf = new Int32Array(new SharedArrayBuffer(4));
        this.worker.postMessage({ cmd: 'init', interruptBuffer: this.interruptBuf.buffer });
      } else {
        this.worker.postMessage({ cmd: 'init', interruptBuffer: new ArrayBuffer(4) });
      }
    });
  }

  ready(): Promise<void> { return this.readyPromise; }

  async loadPackages(names: string[]): Promise<void> {
    await this.ready();
    await this.run('', { packages: names });
  }

  async run(code: string, opts: RunOptions = {}): Promise<RunResult> {
    await this.ready();
    const timeoutMs = opts.timeoutMs ?? 10000;
    const id = this.nextId++;
    const resultP = new Promise<RunResult>((resolve) => this.pending.set(id, resolve));
    this.worker.postMessage({ cmd: 'run', id, code, fresh: !!opts.freshNamespace, packages: opts.packages });

    const timeout = new Promise<RunResult>((resolve) => {
      setTimeout(async () => {
        if (!this.pending.has(id)) return;          // zaten bitti
        this.interrupt();                            // 1. katman: SIGINT
        await new Promise((r) => setTimeout(r, 1500)); // worker kendi kesebilir mi?
        if (this.pending.has(id)) {                  // 2. katman: terminate + re-init
          this.pending.delete(id);
          this.worker.terminate();
          this.worker = this.spawn();
          this.readyPromise = this.init();
          resolve({ ok: false, stdout: '', stderr: '', result: null, figures: [],
            error: { type: 'Timeout', message: 'Kodun çok uzun sürdü, durdurdum.', traceback: '', lineno: null },
            timedOut: true });
        }
      }, timeoutMs);
    });
    return Promise.race([resultP, timeout]);
  }

  interrupt(): void { if (this.interruptBuf) this.interruptBuf[0] = 2; } // 2 = SIGINT
}
