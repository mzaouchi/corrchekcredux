import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTask } from "../Redux/Actions"

const AddTask=()=>{
    const [title, setTitle] = useState('')

    const dispatch = useDispatch()

    const handleAdd=()=>{

        if(title == ''){
            alert('Thabet ro7ek')
        }else{
            dispatch(addTask(title))
            setTitle('')
        }
        
    }

    return(
        <div>
            <input value={title} type="text" onChange={(e)=> setTitle(e.target.value)}/>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}

export default AddTask