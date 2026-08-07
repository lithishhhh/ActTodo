function Card(props){
    return(
        <>
        <div style={{ backgroundColor: props.bgcolor }} className=" rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg duration-300 ">

        <h1 className="text-3xl font-bold text-gray-800">{props.title}</h1>
        <p  className="text-gray-600 mt-2">{props.subtitle}</p>
        </div>
        </>
    )
}

export default Card;