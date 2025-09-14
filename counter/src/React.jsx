import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [db, setDb] = useState(0);
  const [arr, setArr] = useState([]);
  function button(){
    setCount(count+1);
    setArr([...arr, count]);
    console.log(arr);
  }
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100 gap-2 flex-col">
      <div className="flex gap-4">
        <button
          onClick={button}
          className="px-6 py-3 text-xl font-semibold text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-600 active:scale-95 transition"
        >
          Single Counter: {count}
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-6 py-3 text-xl font-semibold text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-600 active:scale-95 transition"
        >
          Reset Counter
        </button>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => {setDb(db + 2); arr.push(db)}}
          className="px-6 py-3 text-xl font-semibold text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-600 active:scale-95 transition"
        >
          Double Counter : {db}
        </button>
        <button
          onClick={() => setDb(0)}
          className="px-6 py-3 text-xl font-semibold text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-600 active:scale-95 transition"
        >
          Reset Counter
        </button>
      </div>
    </div>
  );
}
