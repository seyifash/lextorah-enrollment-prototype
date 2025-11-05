"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-between bg-gradient-to-br from-white via-blue-50 to-blue-100 text-gray-900">
      {/* NAVBAR */}
      <nav className="w-full max-w-6xl mx-auto flex justify-between items-center py-6 px-6">
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="text-blue-600">Lextorah</span> Learning
        </h1>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="#" className="hover:text-blue-600 transition-all">Courses</Link>
          <Link href="#" className="hover:text-blue-600 transition-all">Tutors</Link>
          <Link href="#" className="hover:text-blue-600 transition-all">Pricing</Link>
          <Link
            href="/enroll"
            className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-all"
          >
            Enroll Now
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between w-full max-w-6xl px-6 py-10 md:py-20 gap-10">
        {/* LEFT */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Learn Smarter, <br />
            <span className="text-blue-600">Grow Faster.</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-md">
            Discover personalized learning paths with AI tutor recommendations tailored just for you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
            <Link
              href="/enroll"
              className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition-all"
            >
              Start Learning
            </Link>
            <a
              href="https://www.lextorah-elearning.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-all"
            >
              Visit Site
            </a>
          </div>
        </div>

        {/* RIGHT (IMAGE / MOCKUP) */}
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-[90%] md:w-[80%] aspect-video rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://plus.unsplash.com/premium_photo-1661386099040-5f84e72a2e7f?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8&ixlib=rb-4.1.0&q=60&w=3000"
              alt="Lextorah Dashboard Preview"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </section>

    
      {/* FOOTER  */}
      <footer className="w-full border-t bg-slate-900 border-gray-200 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Lextorah Learning Hub · Built by You
      </footer>
    </main>
  );
}
