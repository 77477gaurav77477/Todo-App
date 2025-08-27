import React, { useState } from "react";
import { db } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

const AddTaskModal = (props) => {
  const [newTask, setNewTask] = useState("");
  const [date, setDate] = useState("");
  const handlesubmit = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    try {
      await addDoc(collection(db, "tasks"), {
        text: newTask,
        status: "Todo",
        date: date,
        userId: props.user.uid,
        createdAt: new Date(),
        taskid: Date.now().toString(),
      });
      setNewTask("");
    } catch (error) {
      console.error("Error adding task:", error.message);
    }
  };
  return (
    <div className="w-full border-2 border-gray-300 p-4 rounded-lg shadow-md bg-white ">
      <form
        onSubmit={handlesubmit}
        className="flex justify-between items-center "
      >
        <div className="w-full flex items-center gap-2">
          <input
            type="text"
            id="task"
            name="task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter your task"
            className="p-2 w-4/5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="date"
            className="focus:outline-none focus:ring-2 focus:ring-blue-500 p-2 rounded-lg border border-gray-300"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition duration-200 cursor-pointer"
          >
            Add Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTaskModal;
