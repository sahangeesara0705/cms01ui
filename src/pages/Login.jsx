import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faGithub } from "@fortawesome/free-brands-svg-icons";

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loginError, setLoginError] = useState("");

    const onSubmit = (data) => {
        console.log(data);
        /** send data as post request to /api/auth/login using axios */
        axios.post("http://localhost:8000/api/auth/login", data, {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true,
        })
            .then((response) => {
                console.log(response.data);
                // Handle successful login, e.g., redirect to dashboard
                // window.location.href = "/";
                /* sample response: {
                        "success": true,
                        "message": "Authentication successful",
                        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiOGVlN2VjMmEtNmVlZi00ZWJjLTllMjAtMDYwYmRjMTkyMGJiIiwiZW1haWwiOiJ5YXNob2RoYWVAZ21haWwuY29tIiwibmFtZSI6Illhc2hvZGhhIiwicHJvZmlsZV9pbWFnZV91cmwiOiJhYmMiLCJleHAiOjE3NDE4ODI5OTJ9.k3K5Tq0ZL2Fa2BgI0Y-uy2rxUMOK2UgiJvbczioJgzU"
                    } */
                // if success is true, save token to local storage
                if (response.data.success) {
                    localStorage.setItem("token", response.data.token);
                    // redirect to dashboard
                    window.location.href = "/";
                } else {
                    // Handle login error, e.g., show error message
                    setLoginError(response.data.message || "Login failed");
                }
            })
            .catch((error) => {
                console.error(error);
                // Handle login error, e.g., show error message
                setLoginError("An error occurred during login. Please try again.");
            });
    };

    return (
        <div className="flex items-center justify-center bg-white-100 h-screen">
            <div className="w-full max-w-md mt-8 p-8 bg-white rounded-lg shadow-lg">
                <form className="mb-4" onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-md font-light text-black">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="Enter your email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                    message: "Invalid email address"
                                }
                            })}
                            className="w-full px-3 py-2 mt-1 border-1 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-light text-black"
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                    </div>
                    <div className="mb-6">
                        <label htmlFor="password" className="block text-md font-light text-black">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            id="password"
                            placeholder="Enter your password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 8,
                                    message: "Password must have at least 8 characters"
                                }
                            })}
                            className="w-full px-3 py-2 mt-1 border-1 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-light text-black"
                        />
                        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                    </div>
                    <button
                        type="submit"
                        className="w-full px-4 py-2 text-white bg-blue-500 rounded-md focus:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Login
                    </button>
                    {loginError && <p className="mt-4 text-center text-md font-light text-red-500">{loginError}</p>}
                    <p className="mt-4 text-center text-md font-light text-gray-700">Forgot password? <a href="/forgot-password">Reset</a></p>
                    <hr className="my-6 border-gray-200" />
                    <p className="mt-6 text-center text-md font-light text-gray-700">or continue with</p>
                    <div className="flex justify-center gap-3 mt-6">
                        <a href="#" className="w-1/2 px-4 py-2 text-white bg-blue-500 rounded-md text-center focus:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <FontAwesomeIcon icon={faGoogle} className="me-2" /> Google
                        </a>
                        <a href="#" className="w-1/2 px-4 py-2 text-white bg-black rounded-md text-center focus:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <FontAwesomeIcon icon={faGithub} className="me-2" /> Github
                        </a>
                    </div>
                    <p className="mt-6 text-center text-md font-light">New user? <a href="/register">Sign up</a></p>
                </form>
            </div>
        </div>
    )
};

export default Login;