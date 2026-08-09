
import { createClient } from "@/lib/supabase/client";
import { SignInDto, SignUpDto } from './auth.types';


export const authApi = {
    signUp: async ({ fullName, email, password }: SignUpDto) => {

    const supabase = createClient();  
    const response = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name:fullName,
        }
      }
    });

    if (response.error) {
      throw response.error;
    }

    return response.data;
  },

    signIn: async (payload: SignInDto) => {

    const supabase = createClient();

    const response = await supabase.auth.signInWithPassword(payload);

    if (response.error) {
      throw response.error;
    }

    return response.data;
  },

  signOut: async () => {
    const supabase = createClient();

    return supabase.auth.signOut();
  },

  getUser: async() =>{

    const supabase = createClient();
    
    return supabase.auth.getUser()
  }
};