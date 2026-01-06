import { ADDTASK, HANDLEDELETE, LASMER } from "./ActionsTypes"

export const addTask=(payload)=>{
    return(
        {
            type : ADDTASK,
            payload
        }
    )
}

export const lasmer=(payload)=>{
    return(
        {
            type : LASMER,
            payload
        }
    )
}


export const handleDelete=(payload)=>{
    return(
        {
            type : HANDLEDELETE,
            payload
        }
    )
}