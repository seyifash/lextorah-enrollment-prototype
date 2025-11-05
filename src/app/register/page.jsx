"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User registered:", form);
    router.push("/enroll");
  };

  return (
    <main className="min-h-screen bg-gray-100 dark:bg-slate-900 flex flex-col lg:flex-row">
      {/* Left Hero / Illustration */}
      <section className="lg:w-1/2 w-full bg-gradient-to-br from-blue-600 to-blue-400 flex flex-col justify-center items-center text-white p-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center">
          Join & Start Learning
        </h1>
        <p className="text-lg md:text-xl text-center">
          Create your account and unlock access to our premium courses.
        </p>
      </section>

      {/* Right Form */}
      <section className="lg:w-1/2 w-full flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 space-y-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-slate-100">
            Sign Up
          </h2>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="p-4 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              className="p-4 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
              className="p-4 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="p-4 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              className="p-4 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-3 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-blue-500 transition mt-2"
            >
              Register
            </button>
          </form>

          <p className="text-center text-gray-600 dark:text-gray-300 mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-blue-600 dark:text-blue-400 font-semibold underline">
              Login
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
