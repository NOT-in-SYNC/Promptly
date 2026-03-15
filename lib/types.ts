export type PromptMetric = {
  clarity: number;
  specificity: number;
  context: number;
  constraints: number;
  output_definition: number;
};

export type ChangeMade = {
  type: string;
  description: string;
  impact: "high" | "medium" | "low";
};

export type PromptResult = {
  score: number;
  category: string;
  metrics: PromptMetric;
  enhanced_prompt: string;
  changes_made: ChangeMade[];
  one_line_verdict: string;
};
