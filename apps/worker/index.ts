// import { spawn } from "child_process";
import {redisClient} from "./client";
import fs from "fs";
import { db } from "db/client";
import { file, redis } from "bun";

export async function Worker(problemId : string , code : string,language :string, submissionId : string) {
      const job = {
        problemId,
        code ,
        language ,
        submissionId
    }
       await redisClient.lPush("problems" , JSON.stringify({job}))
}