import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { doc, updateDoc, getDoc } from "firebase/firestore";

const Update = () => {
  const { id } = useParams();
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const taskRef = doc(db, "tasks", id); // Fetch by Firestore doc id
        const taskDoc = await getDoc(taskRef);
        if (taskDoc.exists()) {
          const data = taskDoc.data();
          setTask(data.text);
          setDate(data.date);
          setStatus(data.status);
        } else {
          console.error("No such document!");
        }
      } catch (error) {
        console.error("Error fetching task:", error.message);
      }
    };
    fetchTask();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const taskRef = doc(db, "tasks", id);
      await updateDoc(taskRef, { text: task, date, status });
      console.log("Task updated!");
      navigate("/");
    } catch (error) {
      console.error("Error updating task:", error.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="mt-10 flex flex-col items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 w-1/2 items-center border-2 border-gray-300 p-6 rounded-lg shadow-md bg-blue-50"
        >
          <h2 className="text-2xl font-bold">Update Task</h2>
          <div className="w-full flex justify-between items-center gap-4">
            <label htmlFor="task" className="text-xl font-semibold">
              Task:
            </label>
            <input
              className="p-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Task name"
            />
          </div>
          <div className="w-full flex justify-between items-center gap-4">
            <label htmlFor="date" className="text-xl font-semibold">
              Deadline:
            </label>
            <input
              className="p-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="w-full flex justify-between items-center gap-4">
            <label htmlFor="status" className="text-xl font-semibold">
              Status:
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="p-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Todo" className="text-">
                Todo
              </option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>
          <button
            type="submit"
            className="bg-green-400 p-2 rounded-xl text-white hover:bg-green-700 cursor-pointer"
          >
            Update Task
          </button>
        </form>
      </div>
    </>
  );
};

export default Update;
