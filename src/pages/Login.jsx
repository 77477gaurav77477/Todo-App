import { useState } from "react";
import { auth } from "../firebase";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setError(null);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      setError(null);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="h-screen min-h-full bg-radial-[at_50%_75%] from-sky-200 via-blue-400 to-indigo-900 to-90% flex justify-center items-center">
      <div className="bg-blue-200 p-6 rounded-2xl shadow-md w-96 h-96 flex flex-col justify-between items-center">
        <h3 className="flex justify-center items-center text-black text-3xl font-bold ">
          Login
        </h3>
        <form
          onSubmit={handleLogin}
          className="border-2 w-full h-3/5 flex flex-col justify-between items-start p-2 rounded-xl pt-3 pl-3"
        >
          <div className="flex justify-between items-center w-full text-md font-medium">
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
          <div className="flex justify-between items-center w-full text-md font-medium">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              className="p-2 rounded-xl border-white"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
            />
          </div>
          <button
            type="submit"
            className="self-center w-1/2 bg-blue-700 text-white cursor-pointer rounded-xl p-1 text-md hover:bg-blue-800 transition duration-300 ease-in-out"
          >
            Login
          </button>
        </form>
        <div className="flex justify-between items-center w-full">
          <button
            className="text-blue-900 cursor-pointer font-medium hover:text-blue-700"
            onClick={handleGoogleSignIn}
          >
            Sign in with Google
          </button>
          <button
            className=" text-blue-900 cursor-pointer font-medium hover:text-blue-700"
            onClick={() => navigate("/signup")}
          >
            {" "}
            SignUp
          </button>
        </div>
        {error && <p>{error}</p>}
      </div>
    </div>
  );
}

export default Login;
