
import TodoItem from "./TodoItem";

function TodoList(props) {

    const activityArr = props.activityArr;
    const setActivityArr = props.setActivityArr;

    return (<>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex-grow">
            <h1 className=" text-3xl font-bold text-gray-800 mb-6">Today's Activities</h1>
              {
        activityArr.length === 0 && <p className=" mt-2 text-center text-gray-400 py-10">No activities added yet</p>
    }
            {
                activityArr.map(function (item, index) {
                    return (<TodoItem activity={item.activity} index={index} activityArr={activityArr} setActivityArr={setActivityArr} id={item.id}/>)
                }
                )
            }
        </div>
    </>
    )
}

    export default TodoList;