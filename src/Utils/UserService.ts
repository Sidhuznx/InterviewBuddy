import { supabase, UserProfile } from '../lib/supabase';

export const userService = {
  async getAllUsers(): Promise<UserProfile[]> {
    const { data, error } = await supabase
      .from('users_profile')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getUserById(id: string): Promise<UserProfile | null> {
    const { data, error } = await supabase
      .from('users_profile')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async createUser(userData: Partial<UserProfile>): Promise<UserProfile> {
    const { data, error } = await supabase
      .from('users_profile')
      .insert([userData])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateUser(id: string, userData: Partial<UserProfile>): Promise<UserProfile> {
    const { data, error } = await supabase
      .from('users_profile')
      .update(userData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteUser(id: string): Promise<void> {
    const { error } = await supabase
      .from('users_profile')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};
