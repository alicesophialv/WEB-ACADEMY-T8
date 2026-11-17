import type { LANGUAGES } from "./language.schema.js";

export type Language = (typeof LANGUAGES)[number];

export interface ChangeLanguageDto {
    lang: Language;
}
