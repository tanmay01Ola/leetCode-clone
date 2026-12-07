import axios from "axios"
import { act, useEffect, useState } from "react"
import { useParams, useSearchParams } from "react-router";
import { Button  } from "@/components/ui/button"
import { useRef } from "react";
import type{ OnMount , Editor} from "@monaco-editor/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Play , ChevronDown} from "lucide-react"; 
import MonacoEditor from '@monaco-editor/react';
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
    const [code , setCode] = useState('');
    const [language , setLanguage] = useState<string>()
    const[problem , setProblem] = useState<Problem>()
    const params  = useParams();
const problemId = params.problemId;
async function sendCode(){
    if(language === ""){
        alert("SELECT LANGUAGE FIRST")
    }
    await axios(`http://localhost:4000/submission/${problemId}`,{
        method : 'Post',
        headers : {
            "authorization" : `Bearer ${token}`
        },
        data : {
            code : code ,
            language : language
        }
    })

const interval = setInterval(async()=>{
  const response =   await axios.get(`http://localhost:4000/submission/${problemId}`,{
        headers : {
          "Authorization" : `Bearer ${token}`
        }
    })
    if(response.data.message === "accepted" || response.data.message === "attempted"){
        clearInterval(interval)
    }
}, 3000)
}
    useEffect(()=>{
        axios.get(`http://localhost:4000/problem/${problemId}`,{
            headers : {
                "authorization" : `Bearer ${token}`
            }
        }).then(response =>{
            setProblem(response.data.problem)
        })
    },[])
    return(
        <div className="flex">
                    <div className="flex-1 pt-4 text-2xl">
            {problem?.problemStatement}
        </div>
        <div className="flex-1">
           <MonacoEditor className="w-screen" height='900px' value= {code} onChange={(value)=>setCode(value ?? "") }></MonacoEditor>
                   <div className="pt-3 flex ">
            <Play size={50} className="bg-green-500 p-0.5 w-25 mr-10" onClick={sendCode}></Play>
            <DropdownMenu >
  <DropdownMenuTrigger  className="flex cursor-pointer   p-3 bg-white">
    {language ? language : "select language"} <ChevronDown />
  </DropdownMenuTrigger>

  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel onClick={()=> setLanguage('javascript')}>Javascript </DropdownMenuLabel>
      <DropdownMenuItem onClick={()=> setLanguage('Rust')}>Rust </DropdownMenuItem>
      <DropdownMenuItem onClick={()=> setLanguage('Go')}>Go</DropdownMenuItem>
       <DropdownMenuItem onClick={()=> setLanguage('Python')}>Python</DropdownMenuItem>
        <DropdownMenuItem onClick={()=> setLanguage('cpp')}>Cpp</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>
        </div>
        
        </div>

        </div>
    )
}