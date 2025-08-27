import { use, useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import Login from "./Login";

function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confPassword, setConfPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    if (password !== confPassword) {
      setError("Passwords do not match");
    } else {
      e.preventDefault();
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        setError(null);
      } catch (error) {
        setError(error.message);
      }
    }
  };

  return (
    <div className="h-screen min-h-full bg-radial-[at_50%_75%] from-sky-200 via-blue-400 to-indigo-900 to-90% flex flex-col justify-center items-center border-2 border-black w-full">
      {error && (
        <p className="bg-blue-200 rounded-xl p-2  text-red-800 font-medium text-lg border-2 border-red-500 self-cneter">
          {error}
        </p>
      )}
      <div className="bg-blue-200 p-6 rounded-2xl shadow-md w-96 h-96 flex flex-col justify-between items-center">
        <h3 className="flex justify-center items-center text-black text-3xl font-bold ">
          Sign Up
        </h3>
        <form
          onSubmit={handleSignUp}
          className="border-2 w-full h-70/100 flex flex-col justify-between items-start p-2 rounded-xl"
        >
          <div className="flex justify-between items-center w-full text-sm font-medium">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              value={email}
              className="p-2 rounded-xl border-white"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
            />
          </div>
          <div className="flex justify-between items-center w-full text-sm font-medium">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              value={password}
              className="p-2 rounded-xl border-white"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
            />
          </div>
          <div className="flex justify-between items-center w-full text-sm font-medium">
            <label htmlFor="confPassword"> Confirm Password:</label>
            <input
              type="password"
              className="p-2 rounded-xl border-white"
              value={confPassword}
              onChange={(e) => setConfPassword(e.target.value)}
              placeholder="Confirm Password"
              required
            />
          </div>
          <button
            type="submit"
            className="self-center w-1/2 bg-blue-700 text-white cursor-pointer rounded-xl p-1 text-md hover:bg-blue-800 transition duration-300 ease-in-out"
          >
            Sign Up
          </button>
        </form>
        <div className="flex justify-end w-full item-end">
          <button
            onClick={() => navigate("/login")}
            className="w-full object-end text-blue-900 cursor-pointer font-medium hover:text-blue-700"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
