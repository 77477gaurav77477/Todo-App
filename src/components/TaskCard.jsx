import React from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { doc, deleteDoc } from "firebase/firestore";

const TaskCard = (props) => {
  const navigate = useNavigate();
  const handleDeleteTask = async (taskId) => {
    console.log("Deleting task with ID:", taskId);
    try {
      const taskRef = doc(db, "tasks", taskId);
      await deleteDoc(taskRef);
      console.log("Task deleted successfully");
    } catch (error) {
      console.error("Error deleting task:", error.message);
    }
  };
  return (
    <div
      className={` w-70 h-60 flex flex-col justify-between gap-2 p-4 border-2 border-gray-300 rounded-lg shadow-md  ${
        props.status === "Done"
          ? "bg-green-200"
          : props.status === "In Progress"
          ? "bg-blue-200"
          : "bg-gray-200"
      }`}
    >
      <h3 className=" flex items-center justify-center text-black text-2xl font-bold">
        {props.task}
      </h3>
      <div className="flex justify-between items-center">
        <div>
          <h4 className="font-semibold text-lg">Deadline</h4>
          <p>{props.date}</p>
        </div>
        <p className="font-semibold text-lg">{props.status}</p>
      </div>
      <div className="flex justify-between items-center mt-2">
        <button
          className="bg-red-700 p-2 pl-4 pr-4  rounded-xl cursor-pointer text-white hover:bg-red-900"
          onClick={() => handleDeleteTask(props.id)}
        >
          Delete
        </button>
        <button
          className="bg-yellow-600 p-2 pl-4 pr-4 rounded-xl cursor-pointer text-white hover:bg-yellow-900"
          onClick={() => navigate(`Edit/${props.id}`)}
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
