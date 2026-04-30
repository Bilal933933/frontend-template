import { app as arApp } from "./ar/app";
import { app as enApp } from "./en/app";
import { auth as arAuth } from "./ar/auth";
import { auth as enAuth } from "./en/auth";
import { levelAdmin as arlevelAdmin } from "./admin/ar/level.admin";
import { levelAdmin as enlevelAdmin } from "./admin/en/level.admin";


export const locales = {
    ar: {
        app: arApp,
        auth: arAuth,
        levelAdmin: arlevelAdmin
    },
    en: {
        app: enApp,
        auth: enAuth,
        levelAdmin: enlevelAdmin
    }
} as const

export type Locale = keyof typeof locales
