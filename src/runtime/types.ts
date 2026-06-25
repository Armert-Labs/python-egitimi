export interface PyError {
  type: string;
  message: string;
  traceback: string;
  lineno: number | null;
}

export interface RunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  result: string | null;
  figures: string[];
  error: PyError | null;
  timedOut: boolean;
}

export interface HumanError {
  title: string;
  explanation: string;
  hint: string;
  lineno: number | null;
}

export interface GradeResult {
  passed: boolean;
  message: string;
  hint: string | null;
}

export interface ExerciseDef {
  id: string;
  starterCode: string;
  setup?: string;
  tests?: string;
  expectStdout?: string;
  hintOnFail?: string;
  solution: string;
  packages?: string[];
}

export interface RunOptions {
  timeoutMs?: number;
  freshNamespace?: boolean;
  packages?: string[];
}

export interface Progress {
  lessonId: string;
  completed: boolean;
  exercises: Record<string, boolean>;
  updatedAt: number;
}
