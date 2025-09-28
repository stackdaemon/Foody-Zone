import React from "react";
const Navbar = ({ toggle, setToggle }) => {
  // console.log(toggle);
  return (
    <div className=" ">
      <div className="w-11/12 mx-auto py-5">


        <div className="flex md:justify-between justify-center gap-8 flex-wrap items-center py-10 ">
          <img src="/images/Foody Zone.svg" alt="" />
          <input
            className="border border-red-500 bg-transparent rounded-md text-white py-2 px-4 w-3xs  focus:outline-none focus:border-purple-500"
            type="text"
            placeholder="Search Food..."
          />
        </div>


        <div className="flex justify-center items-center pb-5  ">
          <button
            onClick={() => setToggle("All")}
            className={` cursor-pointer liStyle ${
              toggle == "All" && "!bg-[#FF4343] ! !text-white"
            }`}
          >
            <a href="#">All</a>
          </button>
          <button onClick={() => setToggle("Breakfast")} className={` cursor-pointer liStyle ${
              toggle == "Breakfast" && "!bg-[#FF4343] ! !text-white"
            }`}>
            <a href="#">Breakfast</a>
          </button>
          <button onClick={() => setToggle("Lunch")} className={` cursor-pointer liStyle ${
              toggle == "Lunch" && "!bg-[#FF4343] ! !text-white"
            }`}>
            <a href="#">Lunch</a>
          </button>
          <button onClick={() => setToggle("Dinner")} className={` cursor-pointer liStyle ${
              toggle == "Dinner" && "!bg-[#FF4343] ! !text-white"
            }`}>
            <a href="#">Dinner</a>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
