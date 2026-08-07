import {useState} from "react";
function AddTodoform(props) {

   const activityArr = props.activityArr;
   const setActivityArr = props.setActivityArr;

   const [newActivity, setNewActivity] = useState("");

   function handleChange(evt){
    setNewActivity(evt.target.value);
   }
   function addActivity(){
    setActivityArr([...activityArr, {id: activityArr.length + 1, activity: newActivity}]);
    setNewActivity("");
   }
    return(

     
    <>
    

     <div className=" bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 ">

        <h1 className="text-3xl font-bold text-gray-800 mb-5">Manage Activities</h1>

      <div className="flex gap-4 flex-col md:flex-row">

        <input  value={newActivity} onChange={handleChange} type="text" placeholder="Add your activity here" className=" flex-1 border border-gray-300 rounded-xl px-5 py-4  placeholder:text-gray-400 "/>

        <button className="bg-black p-1 text-white border bg-gradient-to-r from-blue-600 to-indigo-600 px-10 py-4 rounded-xl hover:scale-105 hover:shadow-lg duration-300" onClick={addActivity}>Add</button>
        </div>
      </div>
      
     </>
)
}
export default AddTodoform;