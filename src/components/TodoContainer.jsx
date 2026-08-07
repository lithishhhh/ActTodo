import {useState} from "react";
import AddTodoform from "./AddTodoform";
import TodoList from "./TodoList";

function TodoContainer(){

     const [activityArr, setActivityArr] = useState([
            {
                id: 1,
                activity: "Go to the gym",
            },
            {
                id: 2,
                activity: "Go to the School",
            },
            {
                id:3,
                activity: "Go to the market",
            }
    
        ]);
    
    return(<>

    <div className="flex gap-5 flex-wrap justify-between">
     
        <AddTodoform activityArr={activityArr} setActivityArr={setActivityArr} />
        <TodoList activityArr={activityArr} setActivityArr={setActivityArr} />
        </div>
    </>
    )
}
export default TodoContainer;