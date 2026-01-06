import { useSelector } from "react-redux"
import TaskCard from "./TaskCard"
import { useState } from "react"

const TasksList=()=>{

    const tasks = useSelector(state => state.tasks)

    const [filterTasks, setFilterTasks] = useState('all')

    return(
        <div>
            <div>
                <button onClick={()=>setFilterTasks('all')}>All</button>
                <button onClick={()=>setFilterTasks('done')}>Done</button>
                <button onClick={()=>setFilterTasks('notdone')}>Not Done</button>
            </div>

            {
                filterTasks == 'all' ?

                tasks.map((el,i,t)=> <TaskCard el={el}/> )
           
                :

                filterTasks == 'done' ?

                tasks.filter((el,i,t)=> el.done == true).map((el,i,t)=> <TaskCard el={el}/> )
                
                :

                tasks.filter((el,i,t)=> el.done == false).map((el,i,t)=> <TaskCard el={el}/> )
            }
            
            {/* {
                tasks.map((el,i,t)=> <TaskCard el={el}/> )
            } */}
        </div>
    )
}

export default TasksList