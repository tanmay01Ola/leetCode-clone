// import { spawn } from "child_process";
import {redisClient} from "./client";
import fs from "fs";
import { db } from "db/client";
// import { submissionBody } from "../backend/zod";
// import { exit } from "process";
// import { preconnect } from "react-dom";
// export async function WorkerLoop(){
//        while(true){
//         console.log("WORKER RAN")
//     const popped = await redisClient.brPop("problems" , 0);
//     if(!popped) continue
//     const parsed = JSON.parse(popped.element);
//    const code =  parsed.job.code;
//    console.log("WORKER WALA CODE =", code)
//     const language = parsed.job.language;
//     console.log("WORKER WALI LANGUAFE =", language)
//     let finalOutput = "";
//     if (language === "javascript"){
//         const filePath = __dirname + "/code/a.js";

import { file, redis } from "bun";

//     fs.writeFileSync(filePath , code);
//       const response = Bun.spawn({
//         cmd  : ["docker", "run", "--rm", "--network","none","--memory=128m","--cpus=","-v", "$(pwd)/code:/app:ro" , "-w","/app","node:22-alpine","node","a.js"],
//         stdout : "pipe",
//         stderr : "pipe"
//       })
      
//       response.stderr.on("data" , (error)=>{
//         finalOutput = finalOutput + error.toString();
//       })

//       response.on("close" , async(exitCode)=>{
//         if(exitCode === 0){
//                  const result = await db.orm.public.ProblemStatus.where({id : parsed.job.problemId}).update({
//                   status : "accepted"
//        })
//         }
//         else {
//           const result = await db.orm.public.ProblemStatus.where({id : parsed.job.submissionId}).update({
//             status : "attempted"
//           })
//         }
//       })
//     }

//     if(language === "cpp"){
//       const filePath= __dirname + "/code/a.cpp";

//       fs.writeFileSync(filePath , code);

//       const compile_code = spawn()
//     }
//     }     
   
// }


export async function WorkerLoop() {
     while(true){
    const popped = await redisClient.brPop("problems", 0);
    if(!popped) continue
   
    const parsed = JSON.parse(popped.element);
   const code =  parsed.job.code;
   const language = parsed.job.language;
     let finalOutput = '';
     if(language === "javascript"){
     const filePath = __dirname + '/code/a.js';
     const writeFile = fs.writeFileSync(filePath , code);
     const result = Bun.spawn({
        cmd : ["node","a.js"],
        cwd : __dirname + '/code',
        stderr : "pipe",
        stdout : "pipe"
    }) 
    const exitcode = await result.exited;
    if(exitcode ===0){
    const output = await result.stdout.text();
    finalOutput = finalOutput + output;
           await db.orm.public.ProblemStatus.where({id : parsed.job.submissionId}).update({
     status  : "accepted",
     code : finalOutput
   })
    }
   else {
    const err = await result.stderr.text();
    finalOutput = finalOutput + err;
       await db.orm.public.ProblemStatus.where({id : parsed.job.submissionId}).update({
     status  : "attempted",
     code : finalOutput
   })
   }
  }
   }
}