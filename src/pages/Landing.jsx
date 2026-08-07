
import Header from "../components/Header";
import Card from "../components/Card";
import TodoContainer from "../components/TodoContainer";
import { useLocation } from "react-router-dom";
function Landing() {

  const data = useLocation()
  console.log(data)

  return (<>

    <div className="min-h-screen bg-[#F5F7FB] px-8 py-8">
      <div className="max-w-8xl mx-auto bg-white rounded-3xl shadow-lg border border-gray-200 p-8 ">

        <Header username={data.state.user} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-7">
          <Card bgcolor={"#8272DA"} title={"23"} subtitle={"Chennai"} />
          <Card bgcolor={"#FD6663"} title={"December"} subtitle={"14:03:26"} />
          <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"} />
        </div>
        <TodoContainer />
      </div>

    </div>

  </>
  );
}

export default Landing;