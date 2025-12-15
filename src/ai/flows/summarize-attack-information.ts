'use server';
/**
 * @fileOverview Summarizes key information about a specific shark attack.
 *
 * - summarizeAttackInformation - A function that summarizes attack details.
 * - SummarizeAttackInformationInput - The input type for the summarizeAttackInformation function.
 * - SummarizeAttackInformationOutput - The return type for the summarizeAttackInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAttackInformationInputSchema = z.object({
  attackDetails: z
    .string()
    .describe('Detailed information about the shark attack incident.'),
});
export type SummarizeAttackInformationInput = z.infer<
  typeof SummarizeAttackInformationInputSchema
>;

const SummarizeAttackInformationOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the shark attack incident.'),
});
export type SummarizeAttackInformationOutput = z.infer<
  typeof SummarizeAttackInformationOutputSchema
>;

export async function summarizeAttackInformation(
  input: SummarizeAttackInformationInput
): Promise<SummarizeAttackInformationOutput> {
  return summarizeAttackInformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAttackInformationPrompt',
  input: {schema: SummarizeAttackInformationInputSchema},
  output: {schema: SummarizeAttackInformationOutputSchema},
  prompt: `Summarize the following shark attack information in a concise and informative way:

{{{attackDetails}}}`,
});

const summarizeAttackInformationFlow = ai.defineFlow(
  {
    name: 'summarizeAttackInformationFlow',
    inputSchema: SummarizeAttackInformationInputSchema,
    outputSchema: SummarizeAttackInformationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
