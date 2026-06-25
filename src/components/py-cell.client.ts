import { EditorView, basicSetup } from 'codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { PyRuntime } from '../runtime/py-runtime';

function mountCell(cell: HTMLElement) {
  if (cell.dataset.mounted) return;
  cell.dataset.mounted = 'true';
  const host = cell.querySelector<HTMLElement>('[data-pyog-editor]')!;
  const view = new EditorView({ doc: host.dataset.initial ?? '', extensions: [basicSetup, oneDark, python()], parent: host });
  const out = cell.querySelector<HTMLElement>('[data-pyog-output]')!;
  const figs = cell.querySelector<HTMLElement>('[data-pyog-figures]')!;
  const runBtn = cell.querySelector<HTMLButtonElement>('[data-pyog-run]')!;
  const stopBtn = cell.querySelector<HTMLButtonElement>('[data-pyog-stop]')!;
  const packages: string[] = JSON.parse(cell.dataset.packages || '[]');

  stopBtn.addEventListener('click', () => PyRuntime.get().interrupt());
  runBtn.addEventListener('click', async () => {
    runBtn.disabled = true; stopBtn.hidden = false; figs.innerHTML = '';
    out.hidden = false; out.classList.remove('err'); out.textContent = 'Çalışıyor…';
    try {
      const r = await PyRuntime.get().run(view.state.doc.toString(), { packages });
      let text = r.stdout;
      if (r.result) text += (text ? '\n' : '') + r.result;
      if (r.error) { out.classList.add('err'); text += (text ? '\n' : '') + `${r.error.type}: ${r.error.message}`; }
      out.textContent = text || '(çıktı yok)';
      for (const b64 of r.figures) { const img = new Image(); img.src = 'data:image/png;base64,' + b64; figs.appendChild(img); }
    } finally {
      runBtn.disabled = false; stopBtn.hidden = true;
    }
  });
}

function mountAll() { document.querySelectorAll<HTMLElement>('[data-pyog-cell]').forEach(mountCell); }
mountAll();
document.addEventListener('astro:page-load', mountAll); // Starlight view transitions
