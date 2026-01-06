import { ADDTASK, HANDLEDELETE, LASMER } from "./ActionsTypes"

const initialState = {
    tasks : [
        {title : "Go to gym", done : false, id : Math.random()},
        {title : "Go to wc", done : false, id : Math.random()},
        {title : "Go to cinema", done : false, id : Math.random()}
    ]
}

const Reducer=(state = initialState, action)=>{
    switch (action.type) {

        case ADDTASK : return {...state, tasks : [...state.tasks, {title : action.payload, done : false, id : Math.random()}]}
        case LASMER : return {...state, tasks : state.tasks.map((el,i,t)=> el.id == action.payload ? {...el, done : !el.done} : el )}
        case HANDLEDELETE : return {...state, tasks : state.tasks.filter((el,i,t)=> el.id != action.payload)}
        default: return state
    }
}

export default Reducer