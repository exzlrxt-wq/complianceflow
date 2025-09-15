import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const IS_DEMO = !supabaseUrl || !supabaseAnonKey;

let client: any;
if (IS_DEMO) {
  client = {
    auth: {
      async getSession() {
        return {
          data: { session: { user: { id: 'demo-user', email: 'demo@local' } } },
          error: null,
        } as any;
      },
      onAuthStateChange(callback: any) {
        callback('SIGNED_IN', { user: { id: 'demo-user' } });
        return { data: { subscription: { unsubscribe() {} } } } as any;
      },
    },
  } as any;
} else {
  client = createClient(supabaseUrl as string, supabaseAnonKey as string);
}

export const supabase = client;
