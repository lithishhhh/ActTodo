function Header(props){
    return(<>
     <div className="bg-white border border-gray-200 rounded-2xl shadow-sm px-8 py-5 flex justify-between items-center  min-[500px]:flex-row  gap-5">
       

    <div className="flex items-center gap-4 md:flex-col  sm:flex-col">

        
        <div className="w-14 h-14 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-3xl">
            ✓
        </div>

        <div>
            <h1  className="text-3xl sm:text-4xl  min-[500px]:text-2xl font-bold">
                Act<span className="text-indigo-600">Todo</span>
            </h1>

            <p className="text-gray-500 mt-1">
                Hello,
                <span className="font-semibold text-indigo-600">
                    {" "}{props.username}
                </span>
                👋
            </p>
        </div>

        </div>

    

    <button className=" bg-yellow-500 text-white font-semibold px-6 py-3 rounded-xl shadow-md md:rounded-md ">
        ⭐ Premium
    </button>

</div>
            </>
    )
}
export default Header;