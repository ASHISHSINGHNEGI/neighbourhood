import { type Request, type Response } from 'express';
import { relationshipRepository } from '../repositories/relationship.repository';

export class RelationshipController {
  async createRelationship(req: Request, res: Response) {
    try {
      const { requester_id, addressee_id, type } = req.body;
      if (!requester_id || !addressee_id || !type) {
        return res.status(400).json({ error: 'requester_id, addressee_id, and type are required' });
      }

      const relationship = await relationshipRepository.createRelationship({
        requester_id,
        addressee_id,
        type
      });
      return res.status(201).json(relationship);
    } catch (error: any) {
      console.error('Error creating relationship:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async getRelationships(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const relationships = await relationshipRepository.getRelationshipsForUser(userId);
      return res.status(200).json(relationships);
    } catch (error: any) {
      console.error('Error fetching relationships:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async updateRelationshipStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({ error: 'status is required' });
      }

      const updated = await relationshipRepository.updateRelationshipStatus(id, status);
      return res.status(200).json(updated);
    } catch (error: any) {
      console.error('Error updating relationship:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async deleteRelationship(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await relationshipRepository.deleteRelationship(id);
      return res.status(204).send();
    } catch (error: any) {
      console.error('Error deleting relationship:', error);
      return res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }
}

export const relationshipController = new RelationshipController();
