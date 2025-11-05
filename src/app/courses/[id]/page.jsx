"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import COURSES from "@/component/courses";


export default function CourseDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const c = COURSES.find((c) => c.id === id);
    if (c) setCourse(c);
  }, [id]);

  if (!course) return <div className="p-6 text-center">Course not found.</div>;

  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar */}
       <nav className="max-w-6xl mx-auto flex items-center justify-between py-6 px-6">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold">L</div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Lextorah Learning</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Learn. Grow. Succeed.</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="#" className="text-sm text-slate-700 dark:text-slate-200 hover:text-blue-600">Courses</Link>
          <Link href="#" className="text-sm text-slate-700 dark:text-slate-200 hover:text-blue-600">Tutors</Link>
          <Link href="/enroll" className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm hover:bg-blue-700">Enroll Now</Link>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="relative w-full h-[500px]">
        <img 
          src={course.img} 
          alt={course.title} 
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">{course.title}</h1>
          <p className="text-xl md:text-2xl text-gray-200 drop-shadow">{course.tutor}</p>
        </div>
      </section>

      {/* Floating Info Panel */}
      <section className="relative -mt-20 mx-6 md:mx-24 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-gray-600 dark:text-gray-300"><span className="font-semibold">Duration:</span> {course.duration}</p>
            <p className="text-gray-600 dark:text-gray-300"><span className="font-semibold">Class Type:</span> {course.type}</p>
            <p className="text-gray-600 dark:text-gray-300"><span className="font-semibold">Language:</span> {course.language || "English"}</p>
          </div>
          <p className="text-2xl md:text-3xl text-blue-600 dark:text-blue-400 font-bold">{course.price}</p>
        </div>
        <button
          onClick={() => router.push("/register")}
          className="bg-blue-600 dark:bg-blue-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
        >
          Enroll Now
        </button>
      </section>

      {/* Subjects */}
      <section className="w-full py-12 px-6 md:px-24 bg-gray-50 dark:bg-slate-900">
        <h2 className="text-3xl font-bold mb-8 text-center">Subjects You'll Learn</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {course.subjects.map((s, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 text-center font-semibold text-gray-700 dark:text-gray-200"
            >
              {s}
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="w-full py-12 px-6 md:px-24 bg-white dark:bg-slate-900">
        <h2 className="text-3xl font-bold mb-8 text-center">Student Reviews</h2>
        <div className="flex flex-col md:flex-row gap-6 overflow-x-auto pb-6">
          {course.reviews.map((r, idx) => (
            <div key={idx} className="flex-shrink-0 bg-gray-50 dark:bg-slate-800 p-6 rounded-2xl shadow-md w-full md:w-80 hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-4">
                <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-yellow-400 font-semibold">{r.rating}⭐</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Back to Courses */}
      <section className="w-full py-12 px-6 md:px-24 flex justify-center">
        <Link href="/enroll" className="text-blue-600 dark:text-blue-400 underline text-lg">
          ← Back to courses
        </Link>
      </section>
    </main>
  );
}
