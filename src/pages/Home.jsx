import { React, useState } from "react";
import Navbar from "../components/Navbar";
import AddTaskModal from "../components/AddTaskModal";
import TaskCard from "../components/TaskCard";
import { useEffect } from "react";
import { db } from "../firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";

const Home = (props) => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (props.user) {
      const q = query(
        collection(db, "tasks"),
        where("userId", "==", props.user.uid)
      );
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const tasksData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTasks(tasksData);
      });
      return () => unsubscribe();
    }
  }, [props.user]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-strat items-center gap-30">
      <Navbar />
      <div className="flex flex-col justify-b items-center  w-9/10 gap-10">
        <AddTaskModal user={props.user} />
        <div className="flex justify-evenly items-center p-4 w-85/100 flex-wrap border-2 border-black">
          {tasks.map(
            (task) => (
              console.log(task),
              (
                <TaskCard
                  key={task.id}
                  id={task.id}
                  taskid={task.taskid}
                  task={task.text}
                  date={task.date}
                  status={task.status}
                />
              )
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
