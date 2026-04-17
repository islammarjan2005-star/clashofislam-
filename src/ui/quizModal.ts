import type { GameState, IlmBranch, Question } from '../types';
import { ILM_BRANCH_LABELS } from '../types';
import { gradeAnswer, pickQuestion, recordAnswered } from '../game/quiz';

let container: HTMLElement | null = null;
let currentResolve: ((correct: boolean) => void) | null = null;

export function mountQuizModal(el: HTMLElement): void {
  container = el;
}

export function askQuestion(state: GameState, branch: IlmBranch): Promise<boolean> {
  return new Promise((resolve) => {
    currentResolve = resolve;
    showQuestion(state, branch);
  });
}

function showQuestion(state: GameState, branch: IlmBranch): void {
  if (!container) return;
  const q = pickQuestion(state, branch);
  renderPrompt(state, q, branch);
  container.hidden = false;
}

function renderPrompt(state: GameState, q: Question, branch: IlmBranch): void {
  if (!container) return;
  container.innerHTML = '';

  const card = document.createElement('div');
  card.className = 'quiz-card';

  const header = document.createElement('div');
  header.className = 'quiz-header';

  const chip = document.createElement('span');
  chip.className = 'branch-chip';
  chip.textContent = ILM_BRANCH_LABELS[q.branch];
  header.appendChild(chip);

  const tier = document.createElement('span');
  tier.className = 'tier-chip';
  tier.textContent = `Tier ${q.difficulty}`;
  header.appendChild(tier);

  card.appendChild(header);

  const prompt = document.createElement('p');
  prompt.className = 'quiz-prompt';
  prompt.textContent = q.prompt;
  card.appendChild(prompt);

  const choices = document.createElement('div');
  choices.className = 'quiz-choices';
  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-choice';
    btn.textContent = choice;
    btn.addEventListener('click', () => onAnswer(state, q, i, branch));
    choices.appendChild(btn);
  });
  card.appendChild(choices);

  const foot = document.createElement('p');
  foot.className = 'quiz-foot';
  foot.textContent = 'Wrong answers are explained, not punished. There is no skip.';
  card.appendChild(foot);

  container.appendChild(card);
}

function onAnswer(state: GameState, q: Question, choiceIndex: number, branch: IlmBranch): void {
  const result = gradeAnswer(q, choiceIndex);
  recordAnswered(state, q);
  renderFeedback(state, q, choiceIndex, result.correct, branch);
}

function renderFeedback(
  state: GameState,
  q: Question,
  choiceIndex: number,
  correct: boolean,
  branch: IlmBranch,
): void {
  if (!container) return;
  container.innerHTML = '';

  const card = document.createElement('div');
  card.className = `quiz-card feedback ${correct ? 'correct' : 'wrong'}`;

  const verdict = document.createElement('h3');
  verdict.textContent = correct ? 'Correct. Your city grows.' : 'Not quite. Here is what to know.';
  card.appendChild(verdict);

  const promptRecap = document.createElement('p');
  promptRecap.className = 'quiz-recap';
  promptRecap.textContent = q.prompt;
  card.appendChild(promptRecap);

  const yourChoice = document.createElement('p');
  yourChoice.className = 'quiz-yours';
  yourChoice.innerHTML = `Your answer: <strong>${escapeHtml(q.choices[choiceIndex])}</strong>`;
  card.appendChild(yourChoice);

  if (!correct) {
    const right = document.createElement('p');
    right.className = 'quiz-right';
    right.innerHTML = `Correct answer: <strong>${escapeHtml(q.choices[q.answerIndex])}</strong>`;
    card.appendChild(right);
  }

  const explanation = document.createElement('p');
  explanation.className = 'quiz-explanation';
  explanation.textContent = q.explanation;
  card.appendChild(explanation);

  if (q.sources && q.sources.length > 0) {
    const sources = document.createElement('p');
    sources.className = 'quiz-sources';
    sources.textContent = `Sources: ${q.sources.join('; ')}`;
    card.appendChild(sources);
  }

  const actions = document.createElement('div');
  actions.className = 'quiz-actions';

  if (correct) {
    const go = document.createElement('button');
    go.type = 'button';
    go.className = 'quiz-action primary';
    go.textContent = 'Continue';
    go.addEventListener('click', () => resolveAndClose(true));
    actions.appendChild(go);
  } else {
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'quiz-action primary';
    again.textContent = 'Try another question';
    again.addEventListener('click', () => showQuestion(state, branch));
    actions.appendChild(again);

    const abandon = document.createElement('button');
    abandon.type = 'button';
    abandon.className = 'quiz-action secondary';
    abandon.textContent = 'Step away for now';
    abandon.addEventListener('click', () => resolveAndClose(false));
    actions.appendChild(abandon);
  }

  card.appendChild(actions);
  container.appendChild(card);
}

function resolveAndClose(correct: boolean): void {
  if (container) container.hidden = true;
  const resolve = currentResolve;
  currentResolve = null;
  if (resolve) resolve(correct);
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
