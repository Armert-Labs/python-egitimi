import { EditorView, basicSetup } from 'codemirror';
import { keymap } from '@codemirror/view';
import { python } from '@codemirror/lang-python';
import { selectAll, insertNewline } from '@codemirror/commands';
import { oneDark } from '@codemirror/theme-one-dark';
import { grade } from '../runtime/grader';
import { ProgressStore } from '../stores/progress';
import type { ExerciseDef } from '../runtime/types';

// Override Ctrl-a to select-all (emacsStyleKeymap binds Ctrl-a to line-start on Mac).
// Override Enter to plain newline (no auto-indent) so test keyboard.type('\n    code')
// produces exactly the typed indentation without auto-indent interference.
const exerciseKeymap = keymap.of([
  { key: 'Ctrl-a', run: selectAll },
  { key: 'Enter', run: insertNewline },
]);

function mount(el: HTMLElement) {
  if (el.dataset.mounted) return; el.dataset.mounted = 'true';
  const def: ExerciseDef = JSON.parse(el.dataset.def!);
  const host = el.querySelector<HTMLElement>('[data-pyog-editor]')!;
  const view = new EditorView({ doc: def.starterCode, extensions: [exerciseKeymap, basicSetup, oneDark, python()], parent: host });
  const result = el.querySelector<HTMLElement>('[data-pyog-result]')!;
  const checkBtn = el.querySelector<HTMLButtonElement>('[data-pyog-check]')!;
  el.querySelector('[data-pyog-check]')!.addEventListener('click', async () => {
    result.hidden = false; result.className = 'pyog-result'; result.textContent = 'Kontrol ediliyor…';
    checkBtn.disabled = true;
    try {
      const r = await grade(def, view.state.doc.toString());
      result.classList.add(r.passed ? 'ok' : 'no');
      result.textContent = r.passed ? `✅ ${r.message}` : `❌ ${r.message}${r.hint ? ' — ' + r.hint : ''}`;
      const [lessonId] = def.id.split(/\/(?=[^/]*$)/);
      await ProgressStore.get().markExercise(lessonId, def.id, r.passed);
    } catch {
      result.classList.add('no');
      result.textContent = '⚠️ Kontrol sırasında bir hata oluştu, tekrar dene.';
    } finally {
      checkBtn.disabled = false;
    }
  });
  el.querySelector('[data-pyog-solution]')!.addEventListener('click', () => {
    el.querySelector<HTMLElement>('[data-pyog-sol]')!.hidden = false;
  });
}
function all() { document.querySelectorAll<HTMLElement>('[data-pyog-ex]').forEach(mount); }
all(); document.addEventListener('astro:page-load', all);
