import Joi from "joi";
import { UserTypes } from "../userType/userType.constants.js";

const userTypeIds = Object.values(UserTypes);

export const createUserSchema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    email: Joi.string().email().max(100).required(),
    password: Joi.string().min(6).max(50).required(),
    userTypeId: Joi.string()
        .valid(...userTypeIds)
        .required(),
});

export const updateUserSchema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    email: Joi.string().email().max(100).required(),
    password: Joi.string().min(6).max(50),
    userTypeId: Joi.string()
        .valid(...userTypeIds)
        .required(),
});
