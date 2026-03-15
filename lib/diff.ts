import { diffWordsWithSpace } from "diff";

export type DiffChange = {
  value: string;
  added?: boolean;
  removed?: boolean;
};

export function getWordDiff(original: string, enhanced: string): DiffChange[] {
  return diffWordsWithSpace(original, enhanced);
}
