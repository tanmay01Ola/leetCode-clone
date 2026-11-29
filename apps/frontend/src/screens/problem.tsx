import axios from "axios"
import { useEffect, useState } from "react"
import { useParams, useSearchParams } from "react-router";
const token = localStorage.getItem("token");
interface Problem {
    id : string,
    CPUlimit: number,
  description: string,
  difficultyLevel: "easy" | "medium" | "hard",
  memoryLimit: number,
  problemStatement: string,
  submit: boolean,
}
export function Problem(){
    const[problem , setProblem] = useState<Problem>()
    const params  = useParams();
const problemId = params.problemId;
    useEffect(()=>{
        axios.get(`http://localhost:4000/problem/${problemId}`,{
            headers : {
                "Authorization" : `Bearer ${token}`
            }
        }).then(response =>{
            setProblem(response.data.problem)
            
        })
    },[])
    return(
        <div>
            {problem?.CPUlimit}
        </div>
    )
}