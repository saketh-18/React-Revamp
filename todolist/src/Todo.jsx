import React, { useState } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [arr, setArr] = useState([]);

  function addTask() {
    if (task.trim() === "") return; // prevent empty tasks
    setArr([...arr, task]);
    setTask(""); // clear input after adding
    console.log(task);
    console.log(arr);
  }
  function remove(ind) {
  setArr(arr.filter((_, i) => i !== ind));
}

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-blue-600">
          Todo List
        </h1>

        {/* Input Section */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTask}
            className="px-5 py-2 text-white bg-blue-500 rounded-lg shadow-md 
                       hover:bg-blue-600 active:scale-95 transition"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <div className="bg-gray-50 rounded-lg p-4 shadow-inner">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Tasks:</h2>
          {arr.length === 0 ? (
            <p className="text-gray-500 italic">No tasks yet. Add one above!</p>
          ) : (
            <ul className="list-disc list-inside space-y-2">
              {arr.map((el, ind) => (
                <div className="flex gap-2 w-full justify-between" key={ind}>
                  <li
                    onClick={() => {
                      remove(ind);
                    }}
                    className="text-gray-700 bg-gray-100 px-3 py-2 rounded-lg 
                             hover:bg-gray-200 transition w-2/3"
                  >
                    {el}
                  </li>
                  <button
                    className="px-5 py-2 text-white bg-red-500 rounded-lg shadow-md 
                       hover:bg-red-600 active:scale-95 transition"
                    onClick={() => {
                      remove(ind);
                    }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// take input -> store in an Array
// show all the elements of an array with a for loop
