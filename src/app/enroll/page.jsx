"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import COURSES from "@/component/courses";
/**
 * Final Enroll Page
 * - Per-course expandable reviews (2-3 each)
 * - 4.5 half-star rendering
 * - Fast fade-up animations (~0.6s)
 * - Auto carousel at 1s
 * - Theme toggle remembers preference and updates <html> class
 *
 * Paste into: src/app/enroll/page.jsx
 * Requires: TailwindCSS with darkMode: 'class'
 */

/* -------------------------
   Helper: Fade-up on scroll
   ------------------------- */
function useFadeUp() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-fade-up]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("opacity-100", "translate-y-0"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* -------------------------
   Data: Courses & Reviews
   ------------------------- */

/* -------------------------
   Helper: Stars with half star
   ------------------------- */
function Stars({ rating = 5 }) {
  // rating can be like 4.5
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: full }).map((_, i) => (
        <svg key={`f-${i}`} className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.455a1 1 0 00-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.37 2.455c-.785.57-1.84-.197-1.54-1.118l1.286-3.955a1 1 0 00-.364-1.118L2.642 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z" />
        </svg>
      ))}
      {half && (
        <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20" aria-hidden>
          <defs>
            <linearGradient id="half-grad">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path fill="url(#half-grad)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.455a1 1 0 00-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.37 2.455c-.785.57-1.84-.197-1.54-1.118l1.286-3.955a1 1 0 00-.364-1.118L2.642 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z" />
        </svg>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <svg key={`e-${i}`} className="w-4 h-4 text-gray-300 dark:text-gray-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.455a1 1 0 00-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.37 2.455c-.785.57-1.84-.197-1.54-1.118l1.286-3.955a1 1 0 00-.364-1.118L2.642 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z" />
        </svg>
      ))}
    </div>
  );
}

/* -------------------------
   CourseCard - includes expandable reviews
   ------------------------- */
function CourseCard({ course, isOpen, toggleOpen }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md overflow-hidden transition transform hover:-translate-y-1 duration-300">
      <div className="w-full h-40 relative">
        <img src={course.img} alt={course.title} className="object-cover w-full h-full" />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{course.title}</h3>
        

        <div className="flex flex-col justify-between mt-4">
          <div className="flex items-center justify-between w-full mb-3">
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{course.instructor}</p>
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{course.price}</span>
            {/*<Stars rating={ (course.reviews && course.reviews[0]) ? course.reviews[0].rating : 4 } />*/}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => toggleOpen(course.id)}
              className="text-sm px-2 py-1 rounded-full border border-gray-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 transition"
            >
              {isOpen ? "Hide Reviews" : "Reviews"}
            </button>
            <Link href={`/courses/${course.id}`} className="bg-blue-600 text-white px-3 py-1 rounded-full hover:bg-blue-700 transition text-sm">
              Course details
            </Link>
          </div>
        </div>

        {/* Expandable panel */}
        <div
          className={`mt-4 overflow-hidden transition-max-h duration-500 ${isOpen ? "max-h-96" : "max-h-0"}`}
        >
          <div className="space-y-3">
            {(course.reviews || []).slice(0, 3).map((r, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-gray-50 dark:bg-slate-700/30 p-3 rounded-lg">
                <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{r.name}</div>
                    <div><Stars rating={r.rating} /></div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------
   TutorCard used in carousel
   ------------------------- */
function TutorCard({ course }) {
  return (
    <div className="min-w-[280px] bg-white dark:bg-slate-800 rounded-2xl shadow-md p-4 mr-4">
      <div className="w-full h-36 overflow-hidden rounded-lg mb-3">
        <img src={course.img} alt={course.title} className="object-cover w-full h-full" />
      </div>
      <h4 className="font-semibold text-slate-900 dark:text-slate-100">{course.title}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400">{course.instructor}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{course.price}</span>
        <button className="text-sm px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700">Enroll</button>
      </div>
    </div>
  );
}

/* -------------------------
   Auto Carousel hook (1s)
   ------------------------- */
function useAutoCarousel(len) {
  const [index, setIndex] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    ref.current = setInterval(() => {
      setIndex((i) => (i + 1) % Math.max(1, len));
    }, 60000); // 1 second
    return () => clearInterval(ref.current);
  }, [len]);

  return [index, setIndex];
}

/* -------------------------
   Theme Toggle component (Fixed Hydration)
   ------------------------- */
function ThemeToggle() {
  const [theme, setTheme] = useState("light"); // always start light
  const [mounted, setMounted] = useState(false);

  // 1️⃣ On mount, force light mode and ignore system preference
  useEffect(() => {
    document.documentElement.classList.remove("dark"); // remove dark class if any
    setMounted(true); // mark mounted so toggle can show
  }, []);

  // 2️⃣ Apply theme when it changes
  useEffect(() => {
    if (!mounted) return;
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme, mounted]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  if (!mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-xl shadow-lg bg-slate-900 dark:bg-white flex items-center justify-center border border-gray-200 transition hover:scale-105"
      aria-label="Toggle theme"
      title="Toggle light / dark"
    >
      {theme === "dark" ? "🌙" : "☀️"}
    </button>
  );
}




/* -------------------------
   Main Page Component
   ------------------------- */
export default function EnrollPage() {
  useFadeUp();
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState(null);
  const recIds = ["react", "ielts", "uiux"];
  const recCourses = recIds.map((id) => COURSES.find((c) => c.id === id)).filter(Boolean);
  const [recIndex] = useAutoCarousel(recCourses.length);
  const filtered = COURSES.filter((c) => (filter === "all" ? true : c.category === filter));

  const toggleOpen = (id) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* NAV */}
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

      {/* HERO */}
      <header className="max-w-6xl mx-auto px-6 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div data-fade-up className="opacity-0 translate-y-6 transition-all duration-600">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Upgrade your skills — <span className="text-blue-600 dark:text-blue-400">study with confidence</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-xl">
              Browse curated courses, get AI tutor recommendations, and enroll quickly — everything you need to grow professionally.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="#courses" className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-full hover:bg-blue-700 transition">
                Explore Courses
              </Link>
              <a href="#recommendations" className="inline-flex items-center gap-2 border border-gray-200 dark:border-slate-700 px-5 py-3 rounded-full hover:bg-gray-50 dark:hover:bg-slate-800 transition text-sm">How Recommendations Work</a>
            </div>

            <div className="mt-6 flex gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600">✓</span>
                <span>Certificates on completion</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600">⚡</span>
                <span>Self-paced & live classes</span>
              </div>
            </div>
          </div>

          <div data-fade-up className="opacity-0 translate-y-6 transition-all duration-600">
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1500&auto=format&fit=crop&ixlib=rb-4.0.3&s=abcd1234" alt="Hero mockup" className="object-cover w-full h-64 md:h-80" />
            </div>
          </div>
        </div>
      </header>

      {/* WHAT YOU'LL LEARN */}
      <section className="max-w-6xl mx-auto px-6 mt-12" id="what-you-learn">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "AI-powered suggestions", desc: "Personalized course & tutor matches.", icon: "🤖" },
            { title: "Certified courses", desc: "Recognized certificates to grow your CV.", icon: "📜" },
            { title: "Flexible learning", desc: "Self-paced or live sessions to suit your schedule.", icon: "⏱️" },
          ].map((card, idx) => (
            <div key={idx} data-fade-up className="opacity-0 translate-y-6 transition-all duration-600 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md">
              <div className="text-3xl">{card.icon}</div>
              <h4 className="mt-3 font-semibold text-lg text-slate-900 dark:text-slate-100">{card.title}</h4>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COURSES + FILTER */}
      <section className="max-w-6xl mx-auto px-6 mt-12" id="courses">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold" data-fade-up>Popular Courses</h3>
          <div className="flex items-center gap-3" data-fade-up>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-full border border-gray-200 dark:border-slate-700 px-4 py-2 bg-white dark:bg-slate-900 text-sm"
            >
              <option value="all">All categories</option>
              <option value="tech">Technology</option>
              <option value="design">Design</option>
              <option value="business">Business</option>
              <option value="english">English</option>
              <option value="soft">Soft skills</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((c) => (
            <div data-fade-up key={c.id} className="opacity-0 translate-y-6 transition-all duration-600 flex">
  <CourseCard course={c} isOpen={openId === c.id} toggleOpen={toggleOpen} />
</div>

          ))}
        </div>
      </section>

      {/* REVIEWS note: already per-course inside each card */}

      {/* AI TUTOR RECOMMENDATIONS (carousel) */}
      <section className="max-w-6xl mx-auto px-6 mt-16" id="recommendations">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-semibold" data-fade-up>Recommended for you</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400" data-fade-up>Handpicked courses based on your interests</p>
        </div>

        <div data-fade-up className="opacity-0 translate-y-6 transition-all duration-600">
          <div className="relative">
            <div className="flex overflow-hidden">
              <div
                className="flex transition-transform duration-700"
                style={{ transform: `translateX(-${recIndex * 100}%)` }}
              >
                {recCourses.map((rc) => (
                  <div className="flex-shrink-0 w-full md:w-[340px] px-2" key={rc.id}>
                    <TutorCard course={rc} />
                  </div>
                ))}
              </div>
            </div>

            {/* indicators */}
            <div className="mt-3 flex gap-2 justify-center">
              {recCourses.map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full ${i === recIndex ? "bg-blue-600" : "bg-gray-300 dark:bg-slate-700"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-6 mt-20 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-gray-100 dark:border-slate-800 pt-8">
          <div>
            <h4 className="font-semibold">Lextorah Learning</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Helping learners grow with practical, job-ready skills.</p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="text-gray-500 hover:text-blue-600">Twitter</a>
              <a href="#" className="text-gray-500 hover:text-blue-600">LinkedIn</a>
              <a href="#" className="text-gray-500 hover:text-blue-600">Instagram</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Help</h4>
            <ul className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              <li className="mt-2"><a href="#">Support</a></li>
              <li className="mt-2"><a href="#">FAQ</a></li>
              <li className="mt-2"><a href="#">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Company</h4>
            <ul className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              <li className="mt-2"><a href="#">About</a></li>
              <li className="mt-2"><a href="#">Careers</a></li>
              <li className="mt-2"><a href="#">Terms</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Lextorah · All rights reserved
        </div>
      </footer>

      {/* Floating theme toggle */}
      <ThemeToggle />
    </main>
  );
}
