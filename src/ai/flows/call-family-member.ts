'use server';

/**
 * @fileOverview This file defines a Genkit flow for calling a family member. It allows the user to specify which family member to call, fetches the contact information, and initiates the call.
 *
 * - callFamilyMember - A function that handles the process of calling a family member.
 * - CallFamilyMemberInput - The input type for the callFamilyMember function.
 * - CallFamilyMemberOutput - The return type for the callFamilyMember function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CallFamilyMemberInputSchema = z.object({
  familyMember: z
    .string()
    .describe("The family member to call (e.g., 'Mother', 'Father', 'Guardian', 'Doctor')."),
});
export type CallFamilyMemberInput = z.infer<typeof CallFamilyMemberInputSchema>;

const CallFamilyMemberOutputSchema = z.object({
  confirmationMessage: z
    .string()
    .describe('A confirmation message indicating who is being called.'),
  phoneNumber: z
    .string()
    .describe('The phone number of the family member to be called.'),
});
export type CallFamilyMemberOutput = z.infer<typeof CallFamilyMemberOutputSchema>;

const getFamilyMemberContact = ai.defineTool({
  name: 'getFamilyMemberContact',
  description: 'Retrieves the contact information for a specified family member.',
  inputSchema: z.object({
    familyMember: z
      .string()
      .describe("The family member's name (e.g., Mother, Father, Guardian, or Doctor)."),
  }),
  outputSchema: z.object({
    name: z.string().describe('The name of the family member.'),
    phoneNumber: z.string().describe('The phone number of the family member.'),
  }),
}, async (input) => {
    // TODO: Replace with actual implementation to fetch contact info from database or config.
    // This is a placeholder implementation.
    const familyMember = input.familyMember.toLowerCase();
    switch (familyMember) {
      case 'mother':
        return {name: 'Mother', phoneNumber: '111-222-3333'};
      case 'father':
        return {name: 'Father', phoneNumber: '444-555-6666'};
      case 'guardian':
        return {name: 'Guardian', phoneNumber: '777-888-9999'};
      case 'doctor':
        return {name: 'Doctor', phoneNumber: '000-999-8888'};
      default:
        throw new Error(`Contact not found for ${input.familyMember}`);
    }
  }
);

const callFamilyMemberPrompt = ai.definePrompt({
  name: 'callFamilyMemberPrompt',
  input: {schema: CallFamilyMemberInputSchema},
  output: {schema: CallFamilyMemberOutputSchema},
  tools: [getFamilyMemberContact],
  prompt: `You are an assistant helping the user to call a family member.

The user has requested to call: {{{familyMember}}}.

Use the getFamilyMemberContact tool to get the contact information for {{familyMember}}.

Respond with a confirmation message and the phone number to call.
`,
});

export async function callFamilyMember(input: CallFamilyMemberInput): Promise<CallFamilyMemberOutput> {
  return callFamilyMemberFlow(input);
}

const callFamilyMemberFlow = ai.defineFlow(
  {
    name: 'callFamilyMemberFlow',
    inputSchema: CallFamilyMemberInputSchema,
    outputSchema: CallFamilyMemberOutputSchema,
  },
  async input => {
    const {output} = await callFamilyMemberPrompt(input);
    return output!;
  }
);
