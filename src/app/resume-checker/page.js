
"use client";

import { useState } from "react";

export default function ResumeChecker() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file) => {
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Maximum file size is 5MB");
      return;
    }

    setResume(file);
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume || !jobDescription.trim()) {
      alert("Upload resume and enter job description");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jobDescription", jobDescription);

    try {
      setLoading(true);
      setResult(null);

      const response = await fetch("/api/resume/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Analysis failed");
      }

      setResult(data.data);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const score = Math.min(
    100,
    Math.max(0, Number(result?.atsScore) || 0)
  );

  return (
    <main className="relative z-10 min-h-screen bg-[#080811] text-white selection:bg-purple-500/40">

      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[450px] w-[450px] rounded-full bg-purple-700/10 blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-16 md:px-10">

        {/* Header */}
        <header className="mb-16 text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs font-medium tracking-widest text-purple-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />
            AI POWERED RESUME ANALYSIS
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Your Resume.
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Decoded by AI.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Analyze your resume against any job description.
            Discover missing keywords, improve your profile
            and get closer to your next opportunity.
          </p>

        </header>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-2">

          {/* Resume Upload */}
          <section className="group rounded-3xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl transition duration-300 hover:border-purple-400/30 hover:bg-white/[0.05] sm:p-8">

            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs tracking-widest text-purple-400">
                  STEP 01
                </p>
                <h2 className="mt-2 text-xl font-semibold">
                  Upload Resume
                </h2>
              </div>

              <span className="text-3xl">📄</span>
            </div>

            <label
              htmlFor="resume"
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                handleFile(e.dataTransfer.files?.[0]);
              }}
              className={`flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-6 text-center transition-all duration-300 ${
                dragging
                  ? "scale-[1.02] border-purple-400 bg-purple-500/10"
                  : "border-white/20 bg-black/20 hover:border-purple-400/60 hover:bg-purple-500/[0.05]"
              }`}
            >

              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 text-3xl transition duration-300 group-hover:scale-110">
                ↑
              </div>

              <p className="font-medium">
                {resume ? resume.name : "Drop your resume here"}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {resume
                  ? `${(resume.size / 1024 / 1024).toFixed(2)} MB`
                  : "or click to browse your files"}
              </p>

              <span className="mt-6 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-300">
                PDF ONLY · MAX 5MB
              </span>

              <input
                id="resume"
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />

            </label>

            {resume && (
              <button
                type="button"
                onClick={() => setResume(null)}
                className="mt-4 text-xs text-red-400 hover:text-red-300"
              >
                Remove resume ×
              </button>
            )}

          </section>

          {/* Job Description */}
          <section className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl transition duration-300 hover:border-blue-400/30 hover:bg-white/[0.05] sm:p-8">

            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs tracking-widest text-blue-400">
                  STEP 02
                </p>
                <h2 className="mt-2 text-xl font-semibold">
                  Job Description
                </h2>
              </div>

              <span className="text-3xl">💼</span>
            </div>

            <textarea
              rows={11}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here...

Example:
We are looking for a MERN Stack Developer with experience in React, Node.js, Express, MongoDB..."
              className="min-h-[260px] w-full resize-y rounded-2xl border border-white/10 bg-black/20 p-5 text-sm leading-7 text-gray-200 outline-none transition placeholder:text-gray-600 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/10"
            />

            <div className="mt-3 flex justify-between text-xs text-gray-500">
              <span>Paste the complete job requirements</span>
              <span>{jobDescription.length} characters</span>
            </div>

          </section>

          {/* Submit */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 px-6 py-5 font-semibold shadow-[0_10px_50px_rgba(99,102,241,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_60px_rgba(99,102,241,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Analyzing your resume...
                </>
              ) : (
                <>
                  ✦ Analyze My Resume
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </>
              )}
            </button>
          </div>

        </form>

        {/* Loading */}
        {loading && (
          <div className="mt-12 animate-pulse rounded-3xl border border-purple-400/20 bg-purple-500/[0.04] p-10 text-center">
            <div className="mx-auto mb-5 h-12 w-12 rounded-full border-2 border-purple-400/20 border-t-purple-400 animate-spin" />
            <h3 className="text-lg font-semibold">
              AI is analyzing your profile
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Comparing skills, experience and keywords...
            </p>
          </div>
        )}

        {/* Results */}
        {result && (
          <section className="mt-16 space-y-6 animate-[fadeIn_.7s_ease-out]">

            <div className="text-center">
              <p className="text-xs tracking-widest text-purple-400">
                ANALYSIS COMPLETE
              </p>
              <h2 className="mt-3 text-3xl font-bold">
                Your ATS Report
              </h2>
            </div>

            {/* Score */}
            <div className="flex flex-col items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.035] p-10 backdrop-blur-xl sm:flex-row">

              <div
                className="flex h-44 w-44 shrink-0 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(#a78bfa ${score * 3.6}deg, #27243c 0deg)`,
                }}
              >
                <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-[#0d0c19]">
                  <span className="text-5xl font-bold">{score}</span>
                  <span className="mt-1 text-xs text-gray-500">
                    OUT OF 100
                  </span>
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left">
                <span className="text-xs tracking-widest text-purple-400">
                  ATS COMPATIBILITY SCORE
                </span>
                <h3 className="mt-3 text-2xl font-bold">
                  {score >= 80
                    ? "Strong Match"
                    : score >= 60
                    ? "Good Potential"
                    : "Needs Improvement"}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
                  {result.summary}
                </p>
              </div>

            </div>

            {/* Keywords */}
            <div className="grid gap-6 md:grid-cols-2">

              <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/[0.04] p-7">
                <h3 className="mb-5 font-semibold text-emerald-400">
                  ✓ Matched Keywords
                </h3>

                <div className="flex flex-wrap gap-2">
                  {result.matchedKeywords?.map((item, index) => (
                    <span
                      key={index}
                      className="rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs text-emerald-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-red-400/20 bg-red-500/[0.04] p-7">
                <h3 className="mb-5 font-semibold text-red-400">
                  × Missing Keywords
                </h3>

                <div className="flex flex-wrap gap-2">
                  {result.missingKeywords?.map((item, index) => (
                    <span
                      key={index}
                      className="rounded-lg border border-red-400/20 bg-red-400/10 px-3 py-2 text-xs text-red-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Strengths and weaknesses */}
            <div className="grid gap-6 md:grid-cols-2">

              <ResultList
                title="Your Strengths"
                items={result.strengths}
                color="text-emerald-400"
              />

              <ResultList
                title="Areas to Improve"
                items={result.weaknesses}
                color="text-orange-400"
              />

            </div>

            {/* Suggestions */}
            <div className="rounded-3xl border border-purple-400/20 bg-purple-500/[0.04] p-7">
              <h3 className="mb-6 text-xl font-semibold">
                ✦ AI Recommendations
              </h3>

              <div className="space-y-4">
                {result.suggestions?.map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.025] p-4"
                  >
                    <span className="text-purple-400">
                      0{index + 1}
                    </span>
                    <p className="text-sm leading-6 text-gray-300">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-center text-xs text-gray-600">
              AI-generated assessment. Actual ATS screening results may differ.
            </p>

          </section>
        )}

        {/* Footer */}
        <footer className="mt-20 border-t border-white/10 pt-8 text-center text-xs text-gray-600">
          Powered by Groq + LangChain · Built with Next.js
        </footer>

      </div>
    </main>
  );
}

function ResultList({ title, items = [], color }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-7">
      <h3 className={`mb-5 font-semibold ${color}`}>
        {title}
      </h3>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="flex gap-3 text-sm text-gray-300">
            <span className={color}>✦</span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
