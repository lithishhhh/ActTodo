import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login(props) {

    const navigate = useNavigate()
    const [enusername, setEnusername] = useState()
    const [enpassword, setEnpassword] = useState()
    const [reguser, setReguser] = useState(true)

    const users = props.users

    function checkUser() {

        var userfound = false

        console.log(users)
        users.forEach(function (item) {
            if (item.username === enusername && item.password === enpassword) {
                console.log("Login Succesfull")
                userfound = true
                navigate("/Landing", { state: { user: enusername } })

            }
        })
        if (userfound === false) {
            console.log("Login failed")
            setReguser(false)
        }



    }

    function handleUserInput(evt) {
        setEnusername(evt.target.value)
    }

    function handlePassInput(evt) {
        setEnpassword(evt.target.value)
    }
    return (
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
                            Welcome Back!
                        </h2>

                        <p className="text-center text-slate-500 mt-3">
                            Log in to continue managing
                            <br />
                            your daily activities.
                        </p>

                    </div>
                    <div className="flex flex-col gap-3 mt-5">
                        
                       
                        {reguser ? <p className="text-center">I help you to manage your activities :)</p> : <p className="text-red-400 translate-x-2 transition text-center">Please Sign up before you login</p>}
                    </div>

                    <div className="flex flex-col gap-3 ">
                        <input type="text" placeholder="Enter your username" className=" p-4  w-full mt-5  rounded-xl border border-gray-500  transition" onChange={handleUserInput} />

                        <input type="text" placeholder="Enter your password" className=" p-4 w-full mt-5  rounded-xl border border-gray-500  transition " onChange={handlePassInput} />

                        <button
                            className="w-full bg-blue-500 hover:bg-blue-400 text-white py-4 rounded-md text-lg  transition mt-2" onClick={checkUser}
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


                    <p className="mt-2 text-center text-gray-600">Don't have an account ? <Link to="./Signup" className="underline text-blue-500">Sign Up</Link></p>

                </div>
            </div >
        </>
    )
}
export default Login;
