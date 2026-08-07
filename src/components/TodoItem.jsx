function TodoItem(props){
   
    const activityArr = props.activityArr;
    const setActivityArr = props.setActivityArr;
    

    function handleDelete(deleteid){
       var temparr = activityArr.filter(function(item){
        if(item.id === deleteid){
            return false
        }
        else{
            return true
        }
    });

       setActivityArr(temparr);
    }
   

    return(<>
    <div className=" flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 mb-4 hover:bg-white hover:shadow-md duration-300">
        <p className="text-gray-800 font-medium text-lg">{props.index + 1}. {props.activity}</p>
        <button className=" bg-red-50 text-red-600 border border-red-200 px-5 py-2 rounded-lg font-medium hover:bg-red-500 hover:text-white duration-300" onClick={()=>{handleDelete(props.id)}}>Delete</button>
       

        </div>
    </>)
}

export default TodoItem;