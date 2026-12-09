import { Router } from "express";
export const submissionRouter = Router();
import { auth, type Auth } from "../middlewares/authMiddleware";
import { db } from "db/client";
import { submissionBody } from "../zod";
import {redisClient} from "../../worker/client";
import {Worker} from "../../worker/index"
  await redisClient.connect()
submissionRouter.post("/:problemId",auth ,  async(req : Auth   ,res)=>{
const userId = req.id;
if(!userId){
    return(res.status(403).json({
        message : "USER_NOT_LOGGED_IN"
    }))
}
    const problemId = req.params.problemId;
    if(!(typeof problemId === "string")){
        console.log("PROBMEiN")
         return(
            res.status(400).json({
                message : "BAD_REQUEST"
            })
         )
    }
    const parsedBody = submissionBody.safeParse(req.body);
    if(!parsedBody.success){
        return(res.status(400).json({
            message : "BAD_INPUTS"
        }))
    }
    const {code , language } = parsedBody.data;
   const response = await db.transaction(async(tx)=>{
  const problemStatus =await tx.orm.public.ProblemStatus.upsert({
        create : {problemId : problemId , userId : userId , status : "attempted"},
        update : {status : "attempted"}
    });
   const submission =await tx.orm.public.Submission.create({
        problemId : problemId,
        userId : userId,
        code : code,
        language : language,
        status : "attempted"
    })
    return {problemStatus, submission};
   })

Worker(problemId, response.submission.code ,response.submission.language , response.submission.id)
    res.json({
        message : "processing.."  ,
        submissionId : response.submission.id
    })

})

submissionRouter.get("/:problemId", auth , async(req : Auth ,res)=>{
    const userId = req.id;
    if(!userId){
        return res.status(400).json({
            message : "user_not_logged_in"
        })
    }
    const problemId = req.params.problemId;
    if(! (typeof problemId === "string")){
        return(res.status(400).json({
            message : "BAD_REQUEST"
        }))
    }
   const response = await db.orm.public.Submission.first({problemId : problemId, userId  : userId});
    if(response?.status === "accepted"){
       return  res.json({
            message : "accepted"
        })
    }
    if(response?.status === "attempted"){
        return res.json({
            message : "attempted"
        })
    }
    else{
        return (
            res.json({
                message : "PROCESSING....."
            })
        )
    }
})
