import Joi from "joi";

const schema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    price: Joi.number().min(0).precision(2).required(),
    stock: Joi.number().integer().min(0).required(),
});

export default schema;
