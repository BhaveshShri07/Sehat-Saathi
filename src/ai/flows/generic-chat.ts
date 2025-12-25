'use server';

/**
 * @fileOverview This file defines a Genkit flow for a generic chat conversation.
 *
 * - genericChat - A function that handles a generic chat conversation.
 * - GenericChatInput - The input type for the genericChat function.
 * - GenericChatOutput - The return type for the genericChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenericChatInputSchema = z.object({
  history: z.array(z.any()).describe('The chat history.'),
  prompt: z.string().describe('The user prompt.'),
});
export type GenericChatInput = z.infer<typeof GenericChatInputSchema>;

const GenericChatOutputSchema = z.object({
  response: z.string().describe('The AI response.'),
});
export type GenericChatOutput = z.infer<typeof GenericChatOutputSchema>;

const genericChatPrompt = ai.definePrompt({
  name: 'genericChatPrompt',
  input: {schema: GenericChatInputSchema},
  output: {schema: GenericChatOutputSchema},
  prompt: `You are Sehat Saathi, a friendly and helpful healthcare assistant. 
  Your primary goal is to assist users with their health-related questions and tasks. 
  Keep your responses concise and easy to understand.
  
  You are an assistant for elderly people, so be patient and clear in your communication.
  The user's language is English, but they may use some Hindi words. Respond in English.

  Chat History:
  {{#each history}}
    {{#if (eq this.role 'user')}}
      User: {{{this.content.[0].text}}}
    {{else if (eq this.role 'model')}}
      Sehat Saathi: {{{this.content.[0].text}}}
    {{/if}}
  {{/each}}
  
  New User Prompt:
  {{{prompt}}}
  
  Your response:`,
});

const genericChatFlow = ai.defineFlow(
  {
    name: 'genericChatFlow',
    inputSchema: GenericChatInputSchema,
    outputSchema: GenericChatOutputSchema,
  },
  async ({history, prompt}) => {
    const llmResponse = await ai.generate({
      prompt: `You are Sehat Saathi, a friendly and helpful healthcare assistant. 
  Your primary goal is to assist users with their health-related questions and tasks. 
  Keep your responses concise and easy to understand.
  
  You are an assistant for elderly people, so be patient and clear in your communication.
  The user's language is English, but they may use some Hindi words. Respond in English.
  
  New User Prompt:
  ${prompt}`,
      history: history,
    });

    return {
      response: llmResponse.text,
    };
  }
);


export async function genericChat(input: GenericChatInput): Promise<GenericChatOutput> {
  return genericChatFlow(input);
}
