import React, { useState } from "react";

const CustomProject = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    domain: "",
    budget: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://shiksha-l2iu.onrender.com/api/custom-project",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Request submitted successfully!");
        setFormData({
          name: "",
          domain: "",
          budget: "",
          description: "",
        });
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      alert("Server error");
    }

    setLoading(false);
  };

  return (
    <section
      id="custom-project"
      className="relative py-28 bg-slate-50 overflow-hidden"
    >
      {/* background accents */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-30 -z-10"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-xs uppercase tracking-[0.25em] text-blue-700 mb-4 font-semibold">
            Start Your Project
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            Tell Us Your Idea —{" "}
            <span className="text-blue-700">We’ll Build It With You</span>
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Share your requirements and get a clear roadmap, pricing, and expert
            guidance — no confusion, no guesswork.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-xl p-10 md:p-14 grid md:grid-cols-2 gap-14">
          
          {/* LEFT */}
          <div className="flex flex-col justify-center space-y-10">
            
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-6">
                What You’ll Get
              </h3>

              <ul className="space-y-5 text-gray-600 text-sm leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="mt-1 w-2 h-2 rounded-full bg-blue-600"></span>
                  A complete project roadmap tailored to your syllabus
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 w-2 h-2 rounded-full bg-blue-600"></span>
                  Full documentation (IEEE paper + report + PPT)
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 w-2 h-2 rounded-full bg-blue-600"></span>
                  Step-by-step explanation for viva and interviews
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 w-2 h-2 rounded-full bg-blue-600"></span>
                  Deployment + live demo support
                </li>
              </ul>
            </div>

            {/* Trust Box */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
              <h4 className="font-semibold text-blue-900">
                ⚡ Fast Response Guarantee
              </h4>
              <p className="text-sm text-blue-800 mt-2">
                Get your project roadmap, scope, and pricing within 24 hours.
              </p>
            </div>

            {/* Micro Trust */}
            <p className="text-xs text-gray-500">
              No spam. No pressure. Just clear guidance.
            </p>
          </div>

          {/* RIGHT FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div>
              <label className="block text-sm mb-2 text-gray-700 font-semibold">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700 font-semibold">
                Project Domain
              </label>
              <select
                name="domain"
                required
                value={formData.domain}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              >
                <option value="">Select Domain</option>
                <option>Artificial Intelligence</option>
                <option>Web Development</option>
                <option>Cyber Security</option>
                <option>Mobile Application</option>
                <option>Cloud Computing</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700 font-semibold">
                Budget Range
              </label>
              <select
                name="budget"
                required
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              >
                <option value="">Select Budget</option>
                <option>₹2,000 - ₹4,000</option>
                <option>₹4,000 - ₹6,000</option>
                <option>₹6,000 - ₹10,000</option>
                <option>₹10,000+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700 font-semibold">
                Project Description
              </label>
              <textarea
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Briefly explain your idea or requirements"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-lg hover:-translate-y-1"
            >
              {loading ? "Submitting..." : "Get My Project Plan →"}
            </button>

            {/* Trust line */}
            <p className="text-xs text-gray-500 text-center">
              Free consultation. No commitment required.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CustomProject;