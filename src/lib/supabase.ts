import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

// Null when the environment variables are missing. Forms then fall back to
// WhatsApp and email, so the website keeps working without a database.
export const supabase = url && publishableKey ? createClient(url, publishableKey) : null;

export interface ContactMessageInput {
  branchId: 'pasig' | 'taguig';
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

/** Returns true when the message was stored in the database. */
export async function saveContactMessage(input: ContactMessageInput): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('contact_messages').insert({
    branch_id: input.branchId,
    full_name: input.fullName,
    email: input.email,
    phone: input.phone,
    topic: input.topic,
    message: input.message,
  });
  if (error) console.error('Could not save the contact message:', error.message);
  return !error;
}
