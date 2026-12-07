import axios from "axios"
import {useState , useEffect } from "react"
const token = localStorage.getItem("token");
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
export interface Problems {
    id : string,
    CPULimit : number,
    difficultyLevel : "easy" | "medium" ,
    problemStatement : string,
    description : string
}
export function LandingPage(){
    const navigate = useNavigate()
    const [problems , setProblems ] = useState<Problems[]>([])
    useEffect(()=>{
       axios.get("http://localhost:4000/problem"  , {
        headers : {
            "Authorization" :  `Bearer ${token}`
        }
       }).then(response=>{
        console.log("REPONSE =" , response.data.problems)
        setProblems(response.data.problems)
       })
    },[])
    return (
        <div>
            <div className="flex  gap-15 pt-3 pb-3">
                <Button className="rounded-full bg-gray-300 cursor-pointer" size="lg">Problems</Button>
                <Button className="rounded-full bg-gray-300 cursor-pointer"  size="lg">Contest</Button>
                <Button className="rounded-full bg-gray-300 cursor-pointer" size="lg">Discuss</Button>
                <Button className="rounded-full bg-gray-300 cursor-pointer" size="lg">Interview</Button>
            </div>
            <hr className="w-full border-0 h-1.5 bg-gray-400 mb-4" />
            <div className="flex flex-col w-full">
             {problems.map(p=><div className=" flex justify-between items-center p-4 border border-gray-300 rounded-lg w-full h-30" key={p.id} onClick={()=>{
                navigate(`/problem/${p.id}`)
             }}>
                <div>
                {p.description}
                </div>
                <div className={`${p.difficultyLevel==="easy" ? "text-green-500" : p.difficultyLevel==="medium" ? "text-orange-500" : "text-red-500"}`}>
                {p.difficultyLevel}
                </div>
             </div>)}
             </div>
        </div>
    )
}