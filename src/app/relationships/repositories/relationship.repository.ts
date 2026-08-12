import { prisma } from '../../../db/supabase';

export interface CreateRelationshipDto {
  requester_id: string;
  addressee_id: string;
  type: string;
}

export class RelationshipRepository {
  async createRelationship(data: CreateRelationshipDto) {
    return prisma.relationship.create({
      data: {
        requester_id: data.requester_id,
        addressee_id: data.addressee_id,
        type: data.type,
        status: 'PENDING',
      },
    });
  }

  async getRelationshipsForUser(userId: string) {
    return prisma.relationship.findMany({
      where: {
        OR: [
          { requester_id: userId },
          { addressee_id: userId },
        ],
      },
      include: {
        requester: {
          select: { id: true, name: true, email: true, photo_url: true }
        },
        addressee: {
          select: { id: true, name: true, email: true, photo_url: true }
        }
      }
    });
  }

  async updateRelationshipStatus(id: string, status: string) {
    return prisma.relationship.update({
      where: { id },
      data: { status },
    });
  }

  async deleteRelationship(id: string) {
    return prisma.relationship.delete({
      where: { id },
    });
  }
}

export const relationshipRepository = new RelationshipRepository();
