import React, { use, useState } from "react";

const Main = ({ fetchPromise, toggle }) => {
  const promiseData = use(fetchPromise);
  const [test, setTest] = useState(promiseData);
  // console.log(test)

  const filterData =
    toggle == "All" ? test : test.filter((ele) => ele.type === toggle);
  console.log(filterData);

  return (
    <div className="  ">
      <div
        className=" md:h-[calc(100vh-190px)] pb-5 md:pb-0 bg-no-repeat bg-cover bg-center w-full bg-fixed   "
        style={{ backgroundImage: "url('/images/bg.png') " }}
      >
        <div className="md:w-10/12 mx-auto gap-5 w-full p-3   pt-20 grid md:grid-cols-3 grid-cols-1">
          {/* map korasi */}
          {filterData.map((data) => (
            <div
              className="bg-no-repeat bg-cover p-5 rounded-b-4xl w-full "
              style={{ backgroundImage: "url('/images/Card.png') " }}
            >
              <div className="flex  items-center gap-3">
                <img className="w-[100px] md:w-full" src={data.image} alt="" />
                <div className="text-white">
                  <h2 className="text-xl font-semibold">{data.name}</h2>
                  <p>{data.text}</p>
                </div>
              </div>
              <div className="flex justify-end">
                <button className=" price cursor-pointer  ">
                  $ <span>{data.price}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Main;
