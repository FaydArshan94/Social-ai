import React, { useState } from "react";
import { useForm } from "react-hook-form";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    if (isLogin) {
      console.log("Logging in with:", data);
      // TODO: Connect login API
    } else {
      console.log("Registering with:", data);
      // TODO: Connect register API
    }
    reset();
  };

  const toggleForm = () => {
    setIsLogin((prev) => !prev);
    reset();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
      <div className="border border-gray-300 p-8 bg-white w-full max-w-sm rounded">
        {/* Logo */}
        {/* <img
          src={}
          alt="Instagram"
          className="mx-auto h-14 mb-6"
        /> */}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Username only in signup */}
          {!isLogin && (
            <div>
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
            </div>
          )}

          {/* Email */}
          <div>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email format",
                },
              })}
              type="email"
              placeholder="Email address"
              className="w-full border rounded px-3 py-2 text-sm bg-gray-50"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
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
              className="w-full border rounded px-3 py-2 text-sm bg-gray-50"
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded font-semibold text-sm"
          >
            {isLogin ? "Log In" : "Sign Up"}
          </button>
        </form>

        {/* Toggle */}
        <div className="mt-4 text-center text-sm">
          {isLogin ? (
            <p>
              Don't have an account?{" "}
              <span
                onClick={toggleForm}
                className="text-blue-500 font-semibold cursor-pointer"
              >
                Sign up
              </span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span
                onClick={toggleForm}
                className="text-blue-500 font-semibold cursor-pointer"
              >
                Log in
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Instagram from Meta
      </div>
    </div>
  );
};

export default AuthPage;
