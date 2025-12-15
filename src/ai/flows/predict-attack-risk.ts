'use server';

/**
 * @fileOverview Predicts potential shark attack risk levels for different coastal areas.
 *
 * - predictAttackRisk - A function that predicts shark attack risk.
 * - PredictAttackRiskInput - The input type for the predictAttackRisk function.
 * - PredictAttackRiskOutput - The return type for the predictAttackRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictAttackRiskInputSchema = z.object({
  location: z.string().describe('The coastal location to assess risk for, including city and state.'),
  timeOfYear: z.string().describe('The time of year for the risk assessment (e.g., June, Summer).'),
  waterTemperature: z.string().describe('The water temperature in Fahrenheit.'),
  recentAttacks: z
    .string()
    .describe(
      'The number of attacks reported recently. Use `none` if no attacks have occurred recently, otherwise use a number such as `1`, `2`, etc.'
    ),
  clarifyingInformation: z
    .string()
    .optional()
    .describe('Any clarifying information to pass to the model.'),
});
export type PredictAttackRiskInput = z.infer<typeof PredictAttackRiskInputSchema>;

const PredictAttackRiskOutputSchema = z.object({
  riskLevel: z
    .string()
    .describe(
      'The predicted risk level of shark attacks (Low, Medium, High, Very High).  Explain your determination based on the input data.'
    ),
});
export type PredictAttackRiskOutput = z.infer<typeof PredictAttackRiskOutputSchema>;

export async function predictAttackRisk(input: PredictAttackRiskInput): Promise<PredictAttackRiskOutput> {
  return predictAttackRiskFlow(input);
}

const predictAttackRiskPrompt = ai.definePrompt({
  name: 'predictAttackRiskPrompt',
  input: {schema: PredictAttackRiskInputSchema},
  output: {schema: PredictAttackRiskOutputSchema},
  prompt: `You are an expert in predicting shark attack risk levels for coastal areas.

  Given the following information, assess the shark attack risk level (Low, Medium, High, Very High) for the specified location and time of year.

  Location: {{location}}
  Time of Year: {{timeOfYear}}
  Water Temperature: {{waterTemperature}}
  Recent Attacks: {{recentAttacks}}
  Clarifying Information: {{clarifyingInformation}}

  Explain your determination based on the input data.  Acknowledge the factors that increase the risk, and factors that decrease the risk.
  Be concise.  Always respond with a single paragraph.`,
});

const predictAttackRiskFlow = ai.defineFlow(
  {
    name: 'predictAttackRiskFlow',
    inputSchema: PredictAttackRiskInputSchema,
    outputSchema: PredictAttackRiskOutputSchema,
  },
  async input => {
    const {output} = await predictAttackRiskPrompt(input);
    return output!;
  }
);
