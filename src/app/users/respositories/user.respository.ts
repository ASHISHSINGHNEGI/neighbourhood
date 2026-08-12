import { prisma } from '../../../db/supabase';
import type { IUser } from '../../../common/models/users.model';

export class UserRepository {

  async getUser(id: string): Promise<IUser | null> {
    const user = await prisma.user.findUnique({
      where: { id }
    });
    return user as unknown as IUser | null;
  }

  async createUser(user: Omit<IUser, 'created_at' | 'updated_at'>): Promise<IUser> {
    const newUser = await prisma.user.create({
      data: user as any
    });
    return newUser as unknown as IUser;
  }

  async updateUser(id: string, updates: Partial<IUser>): Promise<IUser> {
    const updatedUser = await prisma.user.update({
      where: { id },
      data: updates as any
    });
    return updatedUser as unknown as IUser;
  }

  async deleteUser(id: string): Promise<void> {
    await prisma.user.delete({
      where: { id }
    });
  }

  async getAllUsers(): Promise<IUser[]> {
    const users = await prisma.user.findMany();
    return users as unknown as IUser[];
  }
  async searchUsersByEmail(email: string): Promise<IUser[]> {
    //only send basic details

    const users = await prisma.user.findMany({
      where: {
        email: {
          contains: email,
          mode: 'insensitive'
        }
      },
      select: {
        id: true,
        email: true,
        name: true,
        photo_url: true,
        location: true
      }
    });
    return users as unknown as IUser[];
  }
}

export const userRepository = new UserRepository();
