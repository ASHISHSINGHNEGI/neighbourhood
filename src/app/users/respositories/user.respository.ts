import { supabaseAdmin } from '../../../db/supabase';
import type { IUser } from '../../../common/models/users.model';

export class UserRepository {

  async getUser(id: string): Promise<IUser | null> {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 is no rows returned
      throw error;
    }

    return (data as IUser) || null;
  }

  async createUser(user: Omit<IUser, 'created_at' | 'updated_at'>): Promise<IUser> {
    const { data, error } = await this.client
      .from('users')
      .insert([user])
      .select()
      .single();

    if (error) throw error;
    return data as IUser;
  }

  async updateUser(id: string, updates: Partial<IUser>): Promise<IUser> {
    const { data, error } = await this.client
      .from('users')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as IUser;
  }

  async deleteUser(id: string): Promise<void> {
    const { error } = await this.client
      .from('users')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}

export const userRepository = new UserRepository();
