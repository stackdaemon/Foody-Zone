import { Suspense, useState } from "react";
import "./App.css";
import Main from "./components/Main";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const fetchData = async () => {
  const fettch = await fetch("/Data.json");
  return fettch.json();
};

const fetchPromise = fetchData();
function App() {
  const [toggle, setToggle] = useState("All");

  return (
    <>
      <div className="bg-[#323334]">
        <Navbar toggle={toggle} setToggle={setToggle}></Navbar>
        <Suspense fallback={<h2 className="text-red-500 text-2xl text-center">loading...</h2>}>
          <Main
            fetchPromise={fetchPromise}
            setToggle={setToggle}
            toggle={toggle}
          ></Main>
        </Suspense>
      </div>
      <Footer></Footer>
    </>
  );
}

export default App;
