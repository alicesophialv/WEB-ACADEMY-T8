import { cleanEnv, port, str } from "envalid";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

function getEnv() {
    return cleanEnv(process.env, {
        PORT: port({ default: 4466 }),
        NODE_ENV: str({
            choices: ["development", "production"],
            default: "development",
        }),
        DATABASE_HOST: str({ default: "localhost" }),
        DATABASE_PORT: port({ default: 3306 }),
        DATABASE_USER: str({ default: "root" }),
        DATABASE_PASSWORD: str({ default: "" }),
        DATABASE_NAME: str({ default: "expapi" }),
        SESSION_SECRET: str({ devDefault: "Hi9Cf#mK98" }),
    });
}

export default getEnv;
