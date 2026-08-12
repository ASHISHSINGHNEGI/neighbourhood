import { Router } from "express";
import { relationshipController } from "../controllers/relationship.controller";

export const relationshipRoute = Router();

relationshipRoute.post("/", relationshipController.createRelationship);
relationshipRoute.get("/user/:userId", relationshipController.getRelationships);
relationshipRoute.put("/:id", relationshipController.updateRelationshipStatus);
relationshipRoute.delete("/:id", relationshipController.deleteRelationship);
