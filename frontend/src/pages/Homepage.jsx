import LogIn from "./LogIn";
import SignUp from "./SignUp";
import AboutUs from "./AboutUs";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Stats from "../components/Stats";
import WhatweDo from "../components/WhatweDo";
import ProjectGallery from "../pages/ProjectGallery";
import Test from "../pages/Test";
import {
  Code2,
  FileText,
  Users,
  Lightbulb,
  Wrench,
  Rocket,
  Sparkles,
  Bot
} from "lucide-react";
import {
  ShieldCheck,
  BadgeDollarSign,
  BookOpenCheck,
  Headphones,
  Clock,
  Trophy,
} from "lucide-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import CustomProject from "../components/CustomProject";
import { useEffect, useRef } from "react";
import React, { useState } from "react";

export default function Homepage() {
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.01 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: "Professional Execution",
      desc: "Projects developed with structured architecture and real-world standards.",
      icon: ShieldCheck,
    },
    {
      title: "Transparent Pricing",
      desc: "Clear cost structure tailored to academic scope and complexity.",
      icon: BadgeDollarSign,
    },
    {
      title: "Guided Understanding",
      desc: "Step-by-step explanation to ensure full conceptual clarity.",
      icon: BookOpenCheck,
    },
    {
      title: "Dedicated Support",
      desc: "Continuous assistance until final submission and evaluation.",
      icon: Headphones,
    },
    {
      title: "Timely Delivery",
      desc: "Committed schedules aligned with academic deadlines.",
      icon: Clock,
    },
    {
      title: "Proven Track Record",
      desc: "Consistent positive outcomes across multiple institutions.",
      icon: Trophy,
    },
  ];

  const testimonials = [
    {
      review:
        "“Students receive well-structured, high-quality projects with complete explanations, strong documentation, and continuous support, helping them confidently meet academic requirements.”",
      name: "Bharath Kumar K",
      role: "Final Year MCA Student",
      duration: "3 Weeks",
      result: "A+ Grade",
      avatar:
        "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      review:
        "“High-quality academic projects with clear explanations, complete documentation, and dedicated support ensuring students understand their work and submit with confidence.”",
      name: "Santosh",
      role: "Final Year MCA Student",
      duration: "4 Weeks",
      result: "Excellent Viva",
      avatar: "https://i.pravatar.cc/100?img=5",
    },
    {
      review:
        "“Thank you for the opportunity to share my feedback. The project was completed on time with good quality, clear documentation, and helpful guidance for viva presentation.”",
      name: "Pavan Kalyan",
      role: "Final Year MCA Student",
      duration: "2 Weeks",
      result: "Top Project Award",
      avatar:
        "https://images.unsplash.com/photo-1623184663110-89ba5b565eb6?q=80&w=1624&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      review: "“They are providing satisfying Results. The students are well prepared and the code quality is exceptional.”",
      name: "Shwetha Mam",
      role: "JSS College Professor",
      duration: "Ongoing",
      result: "Highly Recommended",
      avatar:
        "https://images.unsplash.com/photo-1735331467260-0153c5fbd31d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const categories = [
    {
      name: "AI & GenAI",
      items: [
        ["python", "Python", "Core AI Language"],
        ["tensorflow", "TensorFlow", "Deep Learning Models"],
        ["pytorch", "PyTorch", "Neural Networks"],
        ["jupyter", "Jupyter", "Data Training"],
      ],
    },
    {
      name: "Frontend",
      items: [
        ["react", "React", "Modern UI Development"],
        ["javascript", "JavaScript", "Interactive Web Apps"],
        ["html5", "HTML5", "Web Structure"],
        ["css3", "CSS3", "Responsive Styling"],
      ],
    },
    {
      name: "Backend",
      items: [
        ["nodejs", "Node.js", "API Development"],
        ["java", "Java", "Enterprise Backend"],
        ["python", "Python", "Backend & Automation"],
        ["express", "Express", "REST APIs"],
      ],
    },
    {
      name: "Database",
      items: [
        ["mysql", "MySQL", "Relational Database"],
        ["mongodb", "MongoDB", "Cloud Database"],
        ["postgresql", "PostgreSQL", "Advanced SQL"],
        ["firebase", "Firebase", "Realtime DB"],
      ],
    },
  ];

  const startX = useRef(0);
  const isDragging = useRef(false);

  const handleDragStart = (e) => {
    isDragging.current = true;
    startX.current = e.touches ? e.touches[0].clientX : e.clientX;
  };

  const handleDragMove = (e) => {
    if (!isDragging.current) return;
  };

  const handleDragEnd = (e) => {
    if (!isDragging.current) return;

    const endX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;

    const diff = startX.current - endX;

    // swipe threshold
    if (diff > 60 && index < categories.length - 1) {
      changeCategory(index + 1);
    } else if (diff < -60 && index > 0) {
      changeCategory(index - 1);
    }

    isDragging.current = false;
  };

  const changeCategory = (i) => {
    setFade(false);
    setTimeout(() => {
      setIndex(i);
      setFade(true);
    }, 200);
  };

  const current = categories[index] || categories[0];

  const [fade, setFade] = useState(true);

  const safeTestimonial = testimonials[index] || testimonials[0];

  const { review, name, role, avatar } = safeTestimonial;

  const nextTestimonial = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
      setFade(true);
    }, 200);
  };

  const prevTestimonial = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
      setFade(true);
    }, 200);
  };

  return (
    <>
      <div className="bg-white text-slate-900 overflow-x-hidden selection:bg-blue-200 selection:text-blue-900">
        <NavBar />

        {/* ================= HERO (OPTIMIZED FOR STUDENTS & AI) ================= */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
          {/* subtle background glow */}
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-300 blur-[150px] opacity-20 mix-blend-multiply pointer-events-none"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-300 blur-[120px] opacity-20 mix-blend-multiply pointer-events-none"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center relative z-10">
            {/* LEFT */}
            <div className="space-y-6 animate-fadeIn">
              {/* Social Proof & AI Callout */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-semibold text-sm shadow-sm">
                <Sparkles className="w-4 h-4 text-blue-500" />
                Now featuring Next-Gen AI Projects
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-slate-900 tracking-tight">
                Build Standout Projects
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mt-2">
                  Powered by Mentorship & AI
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-slate-600 text-lg sm:text-xl max-w-xl leading-relaxed font-medium">
                Skip the confusion. Build real-world applications, integrate cutting-edge AI models, and deliver a project you actually understand. Complete with viva prep and IEEE documentation.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <span className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
                  <Bot size={16} /> AI-Assisted Learning
                </span>
                <span className="bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded-xl shadow-sm">
                  ✔ Viva + Presentation Ready
                </span>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <button
                  onClick={() => {
                    document
                      .getElementById("custom-project")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition transform hover:-translate-y-1 shadow-lg shadow-blue-500/30 active:scale-95"
                >
                  Get Your Project Plan →
                </button>

                <button 
                  onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                  className="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition hover:border-slate-300 active:scale-95"
                >
                  Explore Technologies
                </button>
              </div>

              {/* Micro trust line */}
              <p className="text-xs text-slate-500 font-medium pt-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span> Trusted by 500+ Students Across India
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center relative animate-slideUp">
              <div className="absolute inset-0 bg-blue-400 rounded-full blur-[100px] opacity-20 -z-10"></div>
              <img
                src="/Images/Hero_Image.png"
                className="w-full max-w-[450px] animate-float drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                alt="Student building AI project"
              />
            </div>
          </div>
        </section>
      </div>

      {/* This is the stats section */}
      <Stats />

      {/* ================= WHAT WE DO ================= */}
      <WhatweDo />

      {/* ================= WHY CHOOSE US ================= */}
      <section
        ref={sectionRef}
        className="relative py-28 bg-white overflow-hidden"
       >
        {/* subtle gradient accents */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50 -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-semibold text-sm mb-6">
            <Trophy className="w-4 h-4" />
            Why Students Choose Us
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
            Not Just Projects —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Complete Academic Confidence</span>
          </h2>

          {/* Subtext */}
          <p className="mt-6 text-slate-500 max-w-2xl mx-auto leading-relaxed text-lg">
            Most students struggle with clarity, deadlines, and confidence. We
            solve all three — with guided execution, real understanding, and
            support that stays with you until submission and viva.
          </p>

          {/* Feature Grid */}
          <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className={`
              group relative bg-white border border-slate-100 rounded-3xl p-8 text-left
              transition-all duration-500 ease-out shadow-[0_8px_30px_rgb(0,0,0,0.04)]
              hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] hover:-translate-y-2 hover:border-blue-100
              ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }
            `}
                  style={{
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  {/* glow hover effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

                  {/* Icon */}
                  <div
                    className="
                relative w-14 h-14 flex items-center justify-center rounded-2xl
                bg-slate-50 mb-6 border border-slate-100 shadow-sm
                transition-all duration-300
                group-hover:bg-blue-600 group-hover:scale-110 group-hover:shadow-md
              "
                  >
                    <Icon
                      strokeWidth={2}
                      className="
                  w-6 h-6 text-blue-600
                  transition-all duration-300
                  group-hover:text-white
                "
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 relative z-10 mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-500 leading-relaxed relative z-10 font-medium">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= COLLEGES SCROLL ================= */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10">Trusted By Students From</p>

          <div className="overflow-hidden relative">
            {/* Fade edges */}
            <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
            <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-slate-50 to-transparent z-10"></div>
            
            <div className="flex gap-16 whitespace-nowrap animate-[scroll_10s_linear_infinite] md:animate-[scroll_20s_linear_infinite] opacity-60 hover:opacity-100 transition-opacity duration-300">
              {[
                "./college_Logos/image_314.png",
                "./college_Logos/image_315.png",
                "./college_Logos/image_316.png",
                "./college_Logos/image_317.png",
                "./college_Logos/image_318.png",
                "./college_Logos/image_325.png",
                "./college_Logos/image_314.png",
                "./college_Logos/image_315.png",
                "./college_Logos/image_316.png",
                "./college_Logos/image_317.png",

                // duplicated for seamless loop
                "./college_Logos/image_314.png",
                "./college_Logos/image_315.png",
                "./college_Logos/image_316.png",
                "./college_Logos/image_317.png",
                "./college_Logos/image_318.png",
                "./college_Logos/image_325.png",
                "./college_Logos/image_314.png",
                "./college_Logos/image_315.png",
                "./college_Logos/image_316.png",
                "./college_Logos/image_317.png",
              ].map((img, i) => (
                <img
                  key={i}
                  src={`/Images/${img}`}
                  className="w-24 md:w-28 inline-block object-contain mix-blend-multiply filter grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
                  alt="College Logo"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= PREMIUM TECHNOLOGIES SECTION ================= */}
      <section className="relative py-28 bg-slate-900 overflow-hidden text-white">
        {/* Dark Background Accents */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600 blur-[150px] opacity-20 mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600 blur-[120px] opacity-20 mix-blend-screen pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 font-semibold text-sm mb-6 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
            <Code2 className="w-4 h-4" />
            Modern Tech Stack
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white">
            Built With{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Industry Standard</span> Tools
          </h2>

          {/* Subtext */}
          <p className="mt-6 text-slate-300 max-w-3xl mx-auto leading-relaxed text-lg md:text-xl">
            We don’t use outdated tools. Whether it's crafting AI models or building full-stack platforms, every project uses modern, in-demand technologies.
          </p>

          {/* Category Title */}
          <h3 className="mt-16 text-2xl font-bold text-white flex items-center justify-center gap-3">
            {current.name === "AI & GenAI" && <Bot className="text-blue-400" />}
            {current.name} Technologies
          </h3>

          {/* Swipe / Drag Slider */}
          <div
            className="relative mt-8 overflow-hidden touch-pan-y"
            onMouseDown={handleDragStart}
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={handleDragStart}
            onTouchMove={handleDragMove}
            onTouchEnd={handleDragEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {categories.map((cat, catIndex) => (
                <div
                  key={catIndex}
                  className="w-full flex-shrink-0 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-1"
                >
                  {cat.items?.map(([icon, title, desc]) => (
                    <div
                      key={title}
                      className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center transition-all duration-300 hover:bg-white/10 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] cursor-grab active:cursor-grabbing"
                    >
                      {/* Icon Container */}
                      <div className="relative w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-white/10 group-hover:bg-blue-500/20 transition-colors duration-300 shadow-inner">
                        <img
                          src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}/${icon}-original.svg`}
                          alt={title}
                          className="w-10 h-10 group-hover:scale-110 transition-transform duration-300 drop-shadow-md"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/Images/default-tech.svg";
                          }}
                        />
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-white relative z-10 mb-2">
                        {title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-slate-300 relative z-10 leading-relaxed font-medium">
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-12">
            {categories.map((_, i) => (
              <button
                key={i}
                onClick={() => changeCategory(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? "bg-blue-500 w-8" : "bg-slate-700 w-2.5 hover:bg-blue-400"
                }`}
                aria-label={`Select ${categories[i].name}`}
              />
            ))}
          </div>

          {/* Trust Reinforcement Strip (ADDED FOR CONVERSION) */}
          <div className="mt-20 grid sm:grid-cols-3 gap-6 text-left">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <h4 className="font-bold text-white text-lg flex items-center gap-2"><Sparkles className="text-blue-400 w-5 h-5"/> Industry-Aligned</h4>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Technologies used in real companies — not just academic theory.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <h4 className="font-bold text-white text-lg flex items-center gap-2"><ShieldCheck className="text-blue-400 w-5 h-5"/> Beginner Friendly</h4>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Even if you have zero coding knowledge, we guide you step-by-step.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <h4 className="font-bold text-white text-lg flex items-center gap-2"><Rocket className="text-blue-400 w-5 h-5"/> Future-Ready</h4>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Learn skills that actually help you land jobs after graduation.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= STUDENT TESTIMONIALS ================= */}
      <section className="relative py-28 bg-white overflow-hidden">
        {/* background accents */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50 -z-10"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-semibold text-sm mb-6">
            <Quote className="w-4 h-4" />
            Real Results
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
            Students Who{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Finished With Confidence</span>
          </h2>

          {/* Subtext */}
          <p className="mt-6 text-slate-500 max-w-2xl mx-auto leading-relaxed text-lg">
            Not just reviews — real students who went from confusion to completion,
            with clarity, confidence, and successful project submissions.
          </p>

          {/* Slider */}
          <div className="relative mt-20 max-w-4xl mx-auto">
            <div className="overflow-hidden pb-10">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {testimonials.map((t, i) => (
                  <div key={i} className="w-full flex-shrink-0 px-4 sm:px-8">
                    <div className="group relative bg-white border border-slate-100 rounded-3xl p-10 sm:p-14 shadow-[0_20px_60px_rgb(0,0,0,0.05)] flex flex-col justify-between transition-all duration-300">
                      
                      {/* Stars */}
                      <div className="flex justify-center gap-1 relative z-10 mb-6">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>

                      {/* Quote */}
                      <p className="text-slate-700 text-xl md:text-2xl font-medium leading-relaxed italic relative z-10">
                        "{t.review}"
                      </p>

                      {/* Result badges */}
                      <div className="flex flex-wrap justify-center gap-3 mt-10 text-sm font-semibold relative z-10">
                        <span className="bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2 rounded-xl">
                          ⏱ Completed in {t.duration}
                        </span>
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-4 py-2 rounded-xl">
                          🎯 {t.result}
                        </span>
                      </div>

                      {/* User */}
                      <div className="flex items-center justify-center gap-4 mt-10 pt-8 border-t border-slate-100 relative z-10">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                        />
                        <div className="text-left">
                          <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                            {t.name}
                            <ShieldCheck className="w-4 h-4 text-emerald-500" />
                          </h4>
                          <p className="text-sm text-slate-500 font-medium">{t.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute -left-2 md:-left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center active:scale-95 z-20"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute -right-2 md:-right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center active:scale-95 z-20"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? "bg-blue-600 w-8" : "bg-slate-200 w-2.5 hover:bg-blue-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectGallery />
      <CustomProject />
      <Footer />
    </>
  );
}
