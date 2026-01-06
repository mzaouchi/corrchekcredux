import { useDispatch } from "react-redux"
import { handleDelete, lasmer } from "../Redux/Actions"

const TaskCard=({el})=>{

    const dispatch = useDispatch()

    return(
        <div>
            <h2 className={el.done && "chateb"}>{el.title}</h2>
            {/* <h3>{el.done ? 'TRUE' : 'FALSE'}</h3> */}
            <button onClick={()=> dispatch(lasmer(el.id))}>Done</button>
            <button onClick={()=> dispatch(handleDelete(el.id))}>Delete</button>
        </div>
    )
}

export default TaskCard