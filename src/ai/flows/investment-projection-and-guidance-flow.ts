
'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing official investment projections and guidance for the Dahab Shiil Unified Investment Program.
 *
 * - investmentProjectionAndGuidance - A function that calculates projected returns based on the institutional tiered structure.
 * - InvestmentProjectionAndGuidanceInput - The input type for the investmentProjectionAndGuidance function.
 * - InvestmentProjectionAndGuidanceOutput - The return type for the investmentProjectionAndGuidance function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InvestmentProjectionAndGuidanceInputSchema = z.object({
  investmentAmount: z.number().describe('The investment amount in SOS (Somali Shilling).'),
});
export type InvestmentProjectionAndGuidanceInput = z.infer<typeof InvestmentProjectionAndGuidanceInputSchema>;

const InvestmentProjectionAndGuidanceOutputSchema = z.object({
  projectedReturns: z.number().describe('The official projected return amount in SOS (Somali Shilling).'),
  explanation: z
    .string()
    .describe(
      'A comprehensive institutional explanation of how this specific investment tier fits into the national development scheme.'
    ),
});
export type InvestmentProjectionAndGuidanceOutput = z.infer<typeof InvestmentProjectionAndGuidanceOutputSchema>;

export async function investmentProjectionAndGuidance(
  input: InvestmentProjectionAndGuidanceInput
): Promise<InvestmentProjectionAndGuidanceOutput> {
  return investmentProjectionAndGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'investmentProjectionAndGuidancePrompt',
  input: { schema: InvestmentProjectionAndGuidanceInputSchema },
  output: { schema: InvestmentProjectionAndGuidanceOutputSchema },
  prompt: `You are an AI financial advisor for the Dahab Shiil Unified Investment Program. The program pools all funds into a single central development scheme for national progress.

Use the following specific tiered investment parameters to determine the projection:
- 13,266 SOS -> 33,165 SOS (2.5x multiplier)
- 44,220 SOS -> 132,660 SOS (3.0x multiplier)
- 88,440 SOS -> 309,540 SOS (3.5x multiplier)
- 132,660 SOS -> 503,508 SOS (3.8x multiplier)
- 176,880 SOS -> 972,840 SOS (5.5x multiplier)
- 221,100 SOS -> 1,326,600 SOS (6.0x multiplier)

Based on an investment of {{{investmentAmount}}} SOS, find the matching tier and use its official multiplier to calculate the projectedReturn. 

Provide an explanation that emphasizes:
1. The Unified Program: All funds contribute to the central national development scheme.
2. Stability & Growth: How this collective approach ensures national economic progress.
3. Rapid Maturity: That this is a high-efficiency program with returns processed within 48 HRS.
4. Institutional Framework: Frame the explanation with professional, formal, and authoritative language.

Ensure the projectedReturns is a numerical value based on the correct multiplier and the explanation is institutional and clear.`,
});

const investmentProjectionAndGuidanceFlow = ai.defineFlow(
  {
    name: 'investmentProjectionAndGuidanceFlow',
    inputSchema: InvestmentProjectionAndGuidanceInputSchema,
    outputSchema: InvestmentProjectionAndGuidanceOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
