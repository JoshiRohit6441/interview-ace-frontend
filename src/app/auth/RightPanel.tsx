"use client";
import {
  loginValidation,
  registrationValidation,
} from "@/src/validation/validation";
import { Button } from "@heroui/react";
import { useFormik } from "formik";
import React, { useState } from "react";
import { RiEyeOffLine, RiEyeLine } from "@remixicon/react";
import { useLoginUserMutation } from "@/src/redux/features/AuthAPIEndPoint";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setToken } from "@/src/redux/services/authSlice";
import { useRouter } from "next/navigation";

export default function RightPanel() {

  const router=useRouter()
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const dispatch = useDispatch();

  const [login, { isLoading }] = useLoginUserMutation();

  const loginInitialValues = {
    email: "",
    password: "",
  };

  const registrationInitialValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const formik = useFormik({
    initialValues: isLogin ? loginInitialValues : registrationInitialValues,
    validationSchema: isLogin ? loginValidation : registrationValidation,
    enableReinitialize: true,
    onSubmit: async (values: any) => {
      try {
        if (login) {
          const resp = await login(values).unwrap();
          toast.success("Login successful");
          dispatch(setToken(resp?.data?.token));
          router.push("/dashboard")
        }
      } catch (err) {
        console.log(err);
      }
    },
  });

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  return (
    <>
      <div className="h-screen flex items-center justify-center">
        <div>
          <p className="text-2xl font-bold">Welcome back</p>
          <p className="text-gray-400">
            Sign in to continue your interview prep
          </p>

          <form onSubmit={formik.handleSubmit}>
            {!isLogin && (
              <div className="mt-3 grid">
                <label htmlFor="name">Name</label>
                <input
                  type="name"
                  name="name"
                  id="name"
                  className="border-2 border-gray-300 rounded-md p-2"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.name && formik.touched.name && (
                  <p className="text-red-500 text-sm">
                    {formik.errors.name as string}
                  </p>
                )}
              </div>
            )}
            <div className="mt-3 grid">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                className="border-2 border-gray-300 rounded-md p-2"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.errors.email && formik.touched.email && (
                <p className="text-red-500 text-sm">
                  {formik.errors.email as string}
                </p>
              )}
            </div>

            <div className="mt-3 grid">
              <label htmlFor="password">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  className="border-2 border-gray-300 rounded-md p-2 w-full"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />

                <div
                  className="absolute right-2 top-2"
                  onClick={handleShowPassword}
                >
                  {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
                </div>
              </div>
              {formik.errors.password && formik.touched.password && (
                <p className="text-red-500 text-sm">
                  {formik.errors.password as string}
                </p>
              )}
            </div>
            {!isLogin && (
              <div className="mt-3 grid">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    id="confirmPassword"
                    className="border-2 border-gray-300 rounded-md p-2 w-full"
                    value={formik.values.confirmPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  <div
                    className="absolute right-2 top-2"
                    onClick={handleShowConfirmPassword}
                  >
                    {showConfirmPassword ? <RiEyeOffLine /> : <RiEyeLine />}
                  </div>
                </div>
                {formik.errors.confirmPassword &&
                  formik.touched.confirmPassword && (
                    <p className="text-red-500 text-sm">
                      {formik.errors.confirmPassword as string}
                    </p>
                  )}
              </div>
            )}

            <div className="mt-10 grid justify-center">
              <Button
                type="submit"
                className="bg-blue-500 text-white rounded-md p-2"
              >
                Login
              </Button>
            </div>

            <div className="mt-10">
              {isLogin ? (
                <p>
                  Don't have an account?{" "}
                  <span
                    className="text-blue-500 cursor-pointer"
                    onClick={() => setIsLogin(!isLogin)}
                  >
                    Sign Up
                  </span>
                </p>
              ) : (
                <p>
                  Already have an account?{"  "}
                  <span
                    className="text-blue-500 cursor-pointer"
                    onClick={() => setIsLogin(!isLogin)}
                  >
                    Sign In
                  </span>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
