import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const data = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=21`
    );
    setUserData(data.data);
  };

  useEffect(
    function () {
      getData();
    },
    [index]
  );

  let printUserData = (
    <h3 className="text-gray-500 absolute top-50% left-50% translate-x-1/2 translate-y-1/2">
      Loading Images...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div className="h-screen flex flex-col overflow-auto bg-black">
      <h1 className="text-white text-center mt-4 text-4xl font-semibold ">
        Gallery Site
      </h1>

      <div className="flex flex-wrap gap-10 p-4">{printUserData}</div>
      <div className="flex justify-center items-center p-4 gap-10">
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className="bg-pink-400 text-black text-sm cursor-pointer active:scale-75 rounded px-4 py-2 font-semibold"
          onClick={() => {
            if (index > 1) {
              setUserData([]);
              setIndex(index - 1);
            }
          }}
        >
          Previous
        </button>
        <h3 className="text-white">Page{index}</h3>
        <button
          className="bg-pink-400 text-black text-sm cursor-pointer active:scale-75 rounded px-4 py-2 font-semibold"
          onClick={() => {
            setUserData([]);
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
