import Joi from 'joi';

export const createUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().required(),
  photo: Joi.string().optional().allow(null, ''),
  photo_url: Joi.string().optional().allow(null, ''),
  dob: Joi.date().iso().optional().allow(null, ''),
  phone_number: Joi.string().optional().allow(null, ''),
  bio: Joi.string().optional().allow(null, ''),
  location: Joi.string().optional().allow(null, ''),
});

export const updateUserSchema = Joi.object({
  email: Joi.string().email().optional(),
  password: Joi.string().min(6).optional(),
  name: Joi.string().optional(),
  photo: Joi.string().optional().allow(null, ''),
  photo_url: Joi.string().optional().allow(null, ''),
  photourl: Joi.string().optional().allow(null, ''),
  dob: Joi.date().iso().optional().allow(null, ''),
  phone_number: Joi.string().optional().allow(null, ''),
  bio: Joi.string().optional().allow(null, ''),
  location: Joi.string().optional().allow(null, ''),
}).min(1);
