import Joi from "joi";

export const LANGUAGES = ["pt-BR", "en-US"] as const;

const schema = Joi.object({
    lang: Joi.string()
        .valid(...LANGUAGES)
        .required(),
});

export default schema;
