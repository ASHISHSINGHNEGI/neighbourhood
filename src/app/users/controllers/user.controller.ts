import { type Request, type Response } from 'express';
import { userRepository } from '../respositories/user.respository';

export class UserController {
  async getUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      let requestedId = id
      if (id === 'me') {
        if (!req.user) {
          return res.status(401).json({ error: 'Unauthorized' });
        }
        requestedId = req.user.userId
      }
      const user = await userRepository.getUser(requestedId);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      return res.status(200).json(user);
    } catch (error: any) {
      console.error('Error fetching user:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async createUser(req: Request, res: Response) {
    try {
      console.log("creating user");

      const userData = req.body;
      // You might want to add validation (e.g., zod or class-validator) here
      const newUser = await userRepository.createUser(userData);
      return res.status(201).json(newUser);
    } catch (error: any) {
      console.error('Error creating user:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async updateUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      if (updates.photo !== undefined) {
        updates.photo_url = updates.photo;
        delete updates.photo;
      }
      if (updates.photourl !== undefined) {
        updates.photo_url = updates.photourl;
        delete updates.photourl;
      }
      
      const updatedUser = await userRepository.updateUser(id, updates);
      return res.status(200).json(updatedUser);
    } catch (error: any) {
      console.error('Error updating user:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async deleteUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await userRepository.deleteUser(id);
      return res.status(204).send();
    } catch (error: any) {
      console.error('Error deleting user:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async getAllUsers(req: Request, res: Response) {
    try {
      const users = await userRepository.getAllUsers();
      return res.status(200).json(users);
    } catch (error: any) {
      console.error('Error fetching users:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }
  async searchUsers(req: Request, res: Response) {
    try {
      const email = req.query.email as string;
      if (!email) {
        return res.status(400).json({ error: 'Email query parameter is required' });
      }
      const users = await userRepository.searchUsersByEmail(email);
      return res.status(200).json(users);
    } catch (error: any) {
      console.error('Error searching users:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }
}

export const userController = new UserController();
