import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Signup(props){

    const navigate = useNavigate()
    const users = props.users
    const setusers = props.setusers

    const [enusername,setEnusername] = useState()
        const [enpassword,setEnpassword] = useState()

        function handleUserInput(evt){
           setEnusername(evt.target.value)
    }

    function handlePassInput(evt){
            setEnpassword(evt.target.value)
    }

    function addUser(){
        setusers([...users,{username:enusername,password:enpassword}])
        navigate("/")
    }

    return(
         <>
         
                  <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

                <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-10">

                            {/* Logo */}

                    <div className="flex flex-col items-center">

                        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                            ✓
                        </div>

                        <h1 className="text-4xl font-bold mt-4">
                            Act<span className="text-indigo-600">Todo</span>
                        </h1>

                        <h2 className="text-3xl font-bold text-slate-800 mt-8">
                            Sign up here!
                        </h2>

                        <p className="text-center text-slate-500 mt-3">
                            Sign in to continue managing
                            <br />
                            your daily activities.
                        </p>

                    </div>
       
        

        
                            <div className="flex flex-col gap-3 ">
                        <input type="text" placeholder="Username" className=" p-4  w-full mt-5  rounded-xl border border-gray-500  transition" onChange={handleUserInput} />

                        <input type="text" placeholder="Password" className=" p-4 w-full mt-5  rounded-xl border border-gray-500  transition " onChange={handlePassInput} />

                        <input type="text" placeholder="Confirm password" className=" p-4 w-full mt-5  rounded-xl border border-gray-500  transition "  />


                        <button
                            className="w-full bg-yellow-500 hover:bg-yellow-400 text-white py-4 rounded-md text-lg  transition mt-2" onClick={addUser}
                        >
                            Login
                        </button>

                    </div>

                    <div className="flex items-center my-8">

          <div className="flex-1 border-t border-gray-300"></div>

          <span className="mx-4 text-gray-500 font-medium">
            OR
          </span>

          <div className="flex-1 border-t border-gray-300"></div>

        </div>
        
        
        <p className="mt-2 text-center">Already have an account ? <Link to="/" className="underline text-blue-500">Login</Link></p>

        </div>
        </div>

        </>
    )
}
export default Signup;
