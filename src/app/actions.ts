'use server';

import { callFamilyMember as callFamilyMemberFlow } from '@/ai/flows/call-family-member';
import { genericChat as genericChatFlow, type GenericChatInput } from '@/ai/flows/generic-chat';

export async function getFamilyMemberCallDetails(familyMember: string) {
  try {
    const result = await callFamilyMemberFlow({ familyMember });
    return result;
  } catch (error) {
    console.error('Error in callFamilyMember flow:', error);
    // Check if error is an object and has a message property
    const errorMessage = error instanceof Error ? error.message : String(error);

    // Provide a more user-friendly error message
    if (errorMessage.includes('Contact not found')) {
       return {
        confirmationMessage: `Sorry, I couldn't find a contact for "${familyMember}". Please try 'Mother', 'Father', 'Guardian', or 'Doctor'.`,
        phoneNumber: null,
      };
    }
    
    return {
      confirmationMessage: `An unexpected error occurred. I could not process the request to call ${familyMember}.`,
      phoneNumber: null,
    };
  }
}

export async function getChatResponse(input: GenericChatInput) {
  try {
    const result = await genericChatFlow(input);
    return result;
  } catch (error) {
    console.error('Error in genericChat flow:', error);
    return {
      response: "Sorry, I'm having trouble connecting to my brain right now. Please try again in a moment.",
    };
  }
}
