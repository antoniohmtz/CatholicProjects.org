import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function missingClient() {
  const error = { message: "Supabase is not configured." };
  const query = {
    select: async () => ({ data: [], error }),
    insert: async () => ({ data: null, error }),
    update() {
      return this;
    },
    eq() {
      return this;
    },
    is() {
      return this;
    },
    order: async () => ({ data: [], error }),
  };
  return {
    from() {
      return query;
    },
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      getUser: async () => ({ data: { user: null }, error: null }),
      signOut: async () => ({ error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
    },
  };
}

export const supabase =
  url && key
    ? createClient(url, key)
    : missingClient();
