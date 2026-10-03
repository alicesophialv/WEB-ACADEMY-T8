import type { Request, Response, NextFunction } from "express";
import fs from "fs/promises";
import getEnv from "../utils/getEnv.js";

type LogType = "simple" | "complete";

async function createLogsFolder() {
    const env = getEnv();
    const logsFolder = `${process.cwd()}/${env.LOGS_FOLDER}`;
    try {
        await fs.access(logsFolder);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
        await fs.mkdir(logsFolder);
 
    }
}

function logger(type: LogType) {
    const env = getEnv();
    if (type === "simple") {
        return async (req: Request, res: Response, next: NextFunction) => {
            await createLogsFolder();
            const logFile = `${env.LOGS_FOLDER}/logs.log`;
            const log = `${new Date().toISOString()}, ${req.url}, ${req.method}`;
            await fs.appendFile(logFile, log);
            next();
        };
    } else {
        return async (req: Request, res: Response, next: NextFunction) => {
            await createLogsFolder();
            const logFile = `${env.LOGS_FOLDER}/logs.log`;
            const log = `${new Date().toISOString()}, ${req.url}, ${req.method}, ${req.httpVersion}, ${req.get('User-Agent')}`;
            await fs.appendFile(logFile, log);
            next();
        };
    };
};

export default logger;