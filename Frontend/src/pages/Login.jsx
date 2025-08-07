import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { setIsAuthenticated, setUser } = useAuth();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/auth/login",
        data,
        {
          withCredentials: true,
        }
      );

      const token = response.data.token;

      if (token) {
        localStorage.setItem("token", token);
         setUser(response.data.user);
         setIsAuthenticated(true); 
        navigate("/home");
      } else {
        alert("No token received from server");
      }
    } catch (error) {
      const msg = error.response?.data?.message;

      if (msg === "User not registered. Please sign up first.") {
        alert("You are not registered. Redirecting to Sign Up...");
        navigate("/signup"); // redirect to signup
      } else if (msg === "Incorrect password. Please try again.") {
        alert("Incorrect password. Try again.");
      } else {
        alert("Something went wrong. Try again.");
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
      <div className="border border-gray-300 p-8 bg-white w-full max-w-sm rounded">
        <h2 className="text-center text-xl font-bold mb-6 text-black">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <input
            {...register("username", { required: "Username is required" })}
            type="text"
            placeholder="Username"
            className="w-full border rounded px-3 py-2 text-sm text-black bg-gray-50"
          />
          {errors.username && (
            <p className="text-red-500 text-xs mt-1">
              {errors.username.message}
            </p>
          )}

          <input
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            type="password"
            placeholder="Password"
            className="w-full border rounded px-3 py-2 text-sm text-black bg-gray-50"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded font-semibold text-sm"
          >
            Log In
          </button>
        </form>

        <div className="mt-4 text-center text-sm">
          Don’t have an account?{" "}
          <a href="/signup" className="text-blue-500 font-semibold">
            Sign up
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
