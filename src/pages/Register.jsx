import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faGithub } from "@fortawesome/free-brands-svg-icons";

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = (data) => {
        console.log(data);
        /** send data as post request to /api/auth/login using axios */
        axios.post("http://localhost:8000/api/auth/register", data, {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true,
        })
            .then((response) => {
                console.log(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    };

    return (
        <div className="flex items-center justify-center bg-white-100 h-screen">
            <div className="w-full max-w-md mt-8 p-8 bg-white rounded-lg shadow-lg">
                <form className="mb-4" onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-md font-light text-black">
                            Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            placeholder="Enter your name"
                            {...register("name", {
                                required: "Name is required",
                                pattern: {
                                    value: /^[A-Za-z\s]+$/,
                                    message: "Name can only contain alphabet letters"
                                }
                            })}
                            className="w-full px-3 py-2 mt-1 border-1 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-light text-black"
                        />
                        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                    </div>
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
                    <div className="mb-8">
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
                        Sign up
                    </button>
                </form>
            </div>
        </div>
    )
};

export default Register;