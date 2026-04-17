import type { GameState, IlmBranch, Question } from '../types';
import questionsData from '../data/questions.json';

const ALL_QUESTIONS: Question[] = questionsData as Question[];

export function pickQuestion(state: GameState, branch: IlmBranch): Question {
  const recent = new Set(state.answeredQuestionIds.slice(-5));
  const inBranch = ALL_QUESTIONS.filter((q) => q.branch === branch && !recent.has(q.id));
  if (inBranch.length > 0) return pickRandom(inBranch);

  const anyBranchNotRecent = ALL_QUESTIONS.filter((q) => !recent.has(q.id));
  if (anyBranchNotRecent.length > 0) return pickRandom(anyBranchNotRecent);

  return pickRandom(ALL_QUESTIONS);
}

export interface GradeResult {
  correct: boolean;
  explanation: string;
}

export function gradeAnswer(q: Question, choiceIndex: number): GradeResult {
  return {
    correct: choiceIndex === q.answerIndex,
    explanation: q.explanation,
  };
}

export function recordAnswered(state: GameState, question: Question): void {
  state.answeredQuestionIds.push(question.id);
  if (state.answeredQuestionIds.length > 50) {
    state.answeredQuestionIds.splice(0, state.answeredQuestionIds.length - 50);
  }
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
