import React, { useState } from "react";
import { personalDetails } from "../data";
import { Mail, MapPin, Globe, Send, CheckCircle2, Phone, Calendar, Download, FileText, ArrowRight, Github, Linkedin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const resumeUrl = (import.meta.env?.VITE_RESUME_URL) || "/resume.pdf";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    company: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to save contact message to database.");
        }
        return res.json();
      })
      .then((data) => {
        setSuccess(true);
        setFormData({ name: "", email: "", subject: "", company: "", message: "" });
        setTimeout(() => setSuccess(false), 5000);
      })
      .catch((err) => {
        console.error("Error committing contact transmission to backend:", err);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const handleDownloadDraft = () => {
    // Generate a simple print-ready text file representation of the portfolio details and download it
    const text = `
========================================
MADHAVAN NADAR | AI & DATA SCIENCE ENGINEER
========================================
Email: ${personalDetails.emails[0]} | ${personalDetails.emails[1]}
Phone: ${personalDetails.phoneNumbers.join(" / ")}
GitHub: https://github.com/MADHAVAN200
LinkedIn: https://www.linkedin.com/in/madhavan-nadar-33a489265/
BirthDate: ${personalDetails.dateOfBirth}
Languages: ${personalDetails.languages.join(", ")}

----------------------------------------
EXECUTIVE BIOGRAPHY
----------------------------------------
Passionate about leveraging data and AI to solve complex problems and create impactful business solutions. Aspires to lead innovation through technology and strategic thinking while delivering scalable success.

----------------------------------------
EDUCATION OVERVIEW
----------------------------------------
B.E. in Artificial Intelligence and Data Science (CGPA: 8.68)
SIES Graduate School of Technology (2022 - 2026)

----------------------------------------
PROFESSIONAL EXPERIENCE
----------------------------------------
1. MitrasAI Inc | Software Engineering Intern (AI/ML) (June 2024 - Present)
   * Engineered production-grade LLM applications, RAG Pipelines, and optimized prompts.
   * Boosted prediction accuracy by 35%, automated manual report pipelines by 70%.

2. Kloudkraft | Software Developer Intern (Jan 2024 - May 2024)
   * Deployed AWS serverless compute with React & Node.js, achieved 99.9% uptime SLA.

3. Mano Project Private Limited | Software Developer Intern (June 2023 - Dec 2023)
   * Architected full construction tracker ERP, reduced client reporting timeline by 60%.

----------------------------------------
PROJECTS METRICS
----------------------------------------
* AI-Powered Consultant Evaluation (Groq Llama 3.3 / PDF Case Parsing / Live Sims): HA Rotating Failover
* Voice2Viz (Speech & Text Visualisation / Safe SQL SELECT Sandbox): Natural Language Analytics & Charting
* LabsKraft (React 19 / Node.js / MySQL / Proctored Assessment Platform): Automated Evaluation Engine
* AWS Manager Cloud Optimization (Boto3 / Cost Explorer / Idle-Stop Engine): 70% Workflow Automation
* AI-Powered B2B Scraper & Analytics (Llama-3.1 / Scraping / Chart.js): 239+ Products Processed
* AI Powered Forecasting System (LSTM / Flower Federated): 92% Forecast Accuracy
* Mintech Mining Safety App (Flutter / AI): 70% Less Report Latency
* DisasterIQ (Satellite imagery / ML decision): 92% Incident Classification
* AI Construction ERP (Durable MySQL / LLM summarise): 60% Effort Saved
* AI Railway Traffic Optimizer (MILP scheduling / Edge): 60% Train Delay Reduction
* SkillMapper AI Skill Sorting: 94% Recommendation Match
* MANO Attendance Workforce Platform: 99.2% Attendance accuracy

Generated securely from madhavan-portfolio.local
========================================
    `;

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Madhavan_Nadar_AI_Engineer_CV.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="contact"
      className="py-10 sm:py-14 md:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#ffffff] dark:from-[#06070c] dark:via-[#080912] dark:to-[#040407] w-full max-w-full"
    >
      {/* ── Concentric Sonar / Radar Beacon Radio Waves ───── */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden transform-gpu">
        {/* Radar Rings & Cardinal Axes */}
        <svg
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] opacity-52 dark:opacity-32"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 100px, black 220px, black calc(100% - 140px), transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 100px, black 220px, black calc(100% - 140px), transparent 100%)"
          }}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 1000"
        >
          <circle cx="500" cy="500" r="100" fill="none" stroke="#2563eb" strokeWidth="1.0" strokeDasharray="3,3" />
          <circle cx="500" cy="500" r="220" fill="none" stroke="#4f46e5" strokeWidth="1.3" />
          <circle cx="500" cy="500" r="360" fill="none" stroke="#2563eb" strokeWidth="1.1" strokeDasharray="6,6" />
          <circle cx="500" cy="500" r="480" fill="none" stroke="#4f46e5" strokeWidth="1.3" />
          <circle cx="500" cy="500" r="620" fill="none" stroke="#2563eb" strokeWidth="1.0" strokeDasharray="4,8" />

          {/* Radar Cardinal Axis Crosshairs & Angle Rays */}
          <line x1="500" y1="40" x2="500" y2="960" stroke="#2563eb" strokeWidth="1.0" strokeDasharray="4,6" opacity="0.45" />
          <line x1="40" y1="500" x2="960" y2="500" stroke="#2563eb" strokeWidth="1.0" strokeDasharray="4,6" opacity="0.45" />
          <line x1="180" y1="180" x2="820" y2="820" stroke="#4f46e5" strokeWidth="0.8" strokeDasharray="4,6" opacity="0.35" />
          <line x1="820" y1="180" x2="180" y2="820" stroke="#4f46e5" strokeWidth="0.8" strokeDasharray="4,6" opacity="0.35" />

          {/* Central Beacon Pulse */}
          <circle cx="500" cy="500" r="14" fill="#2563eb" opacity="0.35" className="animate-ping" />
          <circle cx="500" cy="500" r="5" fill="#2563eb" />
        </svg>

        {/* Central beacon warm glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-gradient-to-r from-blue-500/12 via-indigo-500/15 to-purple-500/10 rounded-full blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full max-w-full">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10 w-full max-w-full">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
            Collaborate on Intelligent Systems
          </h2>
          <p className="mt-2 text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400">
            Secure client inquiries, enterprise project coordination, research partnerships, and talent procurement.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 lg:items-stretch w-full max-w-full">
          {/* Left panel: Info details */}
          <div className="lg:col-span-5 h-full flex flex-col">
            <div className="bg-white/60 dark:bg-zinc-900/60 border border-gray-200/50 dark:border-zinc-800 rounded-xl p-4 sm:p-6 lg:p-8 shadow-xl glass-panel text-left h-full flex flex-col justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4 sm:mb-6 font-display">
                  Contact &amp; Coordinates
                </h3>

                <div className="space-y-4 sm:space-y-5">
                  {/* Phone */}
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10 shrink-0 mt-0.5">
                      <Phone className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-wide text-gray-400 block">Hotlines</span>
                      <span className="block text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 mt-0.5">
                        {personalDetails.phoneNumbers.join("  |  ")}
                      </span>
                    </div>
                  </div>

                  {/* Mail */}
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="p-2 sm:p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/10 shrink-0 mt-0.5">
                      <Mail className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-wide text-gray-400 block">Contact Channels</span>
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalDetails.emails[0]}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-500 transition-colors mt-0.5"
                      >
                        {personalDetails.emails[0]}
                      </a>
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalDetails.emails[1]}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[11px] sm:text-xs font-mono text-gray-500 hover:text-blue-500 transition-colors mt-0.5"
                      >
                        {personalDetails.emails[1]}
                      </a>
                    </div>
                  </div>

                  {/* GitHub */}
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="p-2 sm:p-2.5 rounded-xl bg-neutral-500/10 text-neutral-600 dark:text-neutral-400 border border-neutral-500/10 shrink-0 mt-0.5">
                      <Github className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-wide text-gray-400 block">GitHub Forge</span>
                      <a
                        href="https://github.com/MADHAVAN200"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-500 transition-colors mt-0.5"
                      >
                        github.com/MADHAVAN200
                      </a>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="p-2 sm:p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/10 shrink-0 mt-0.5">
                      <Linkedin className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-wide text-gray-400 block">Professional Network</span>
                      <a
                        href="https://www.linkedin.com/in/madhavan-nadar-33a489265/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-500 transition-colors mt-0.5"
                      >
                        linkedin.com/in/madhavan-nadar-33a489265
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bio facts summary */}
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-150 dark:border-zinc-800 space-y-3 sm:space-y-4">
                <div>
                  <span className="text-[10px] font-mono tracking-wide text-gray-400">Languages Fluency</span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {personalDetails.languages.map((lang) => (
                      <span
                        key={lang}
                        className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 rounded-md bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-1 sm:pt-2">
                  <button
                    onClick={() => window.open(resumeUrl, "_blank")}
                    className="w-full py-2.5 sm:py-3 rounded-xl border border-gray-250/50 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/40 hover:bg-neutral-50 dark:hover:bg-zinc-800/80 text-gray-950 dark:text-white text-xs font-bold shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <FileText className="w-4 h-4 text-indigo-500" /> View Resume
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Glass-morphism Form */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white/60 dark:bg-zinc-900/60 border border-gray-200/50 dark:border-zinc-800 rounded-xl p-4 sm:p-6 lg:p-8 shadow-xl glass-panel text-left flex flex-col justify-between h-full">
              <div className="flex flex-col flex-1">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 font-display flex items-center gap-2">
                  <Send className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-blue-500" /> Send a Message
                </h3>

                {success ? (
                  <div className="p-6 sm:p-8 text-center bg-emerald-500/5 border border-emerald-500/10 rounded-lg animate-in fade-in duration-300">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                      <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce" />
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">Message Synced Successfully</h4>
                    <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 mt-2 max-w-sm mx-auto leading-relaxed">
                      Thank you. Your inquiry was processed and routed to Madhavan's primary system. You will receive a secure response within 6 standard business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 flex flex-col flex-1">
                    <div className="space-y-3 sm:space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div>
                          <label className="block text-[10px] font-mono tracking-wide text-gray-400 mb-1">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Enter name"
                            className="w-full px-3.5 py-2 sm:py-2.5 text-xs rounded-xl bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-blue-500/40"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono tracking-wide text-gray-400 mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="Enter email"
                            className="w-full px-3.5 py-2 sm:py-2.5 text-xs rounded-xl bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-blue-500/40"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div>
                          <label className="block text-[10px] font-mono tracking-wide text-gray-400 mb-1">
                            Subject Line
                          </label>
                          <input
                            type="text"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            placeholder="Enter subject"
                            className="w-full px-3.5 py-2 sm:py-2.5 text-xs rounded-xl bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-blue-500/40"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono tracking-wide text-gray-400 mb-1">
                            Company Name
                          </label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="Enter organization"
                            className="w-full px-3.5 py-2 sm:py-2.5 text-xs rounded-xl bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-blue-500/40"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono tracking-wide text-gray-400 mb-1">
                          Your Message *
                        </label>
                        <textarea
                          required
                          rows={3}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Enter message"
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-blue-500/40 resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full max-w-full box-border py-2.5 sm:py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-4 sm:mt-6"
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Send
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stylized print ready resume modal preview */}
      {showResumeModal && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-gray-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-gray-900 w-full max-w-3xl rounded-xl border border-gray-250 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col transform transition-transform scale-100 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-sm sm:text-base text-gray-900">
                  Madhavan Nadar | Interactive Curriculum Vitae
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleDownloadDraft}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-medium shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download TXT File
                </button>
                <button
                  onClick={() => setShowResumeModal(false)}
                  className="p-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-150 text-gray-600 text-[11px] font-medium cursor-pointer"
                >
                  Collapse
                </button>
              </div>
            </div>

            {/* Resume content viewport */}
            <div className="p-6 overflow-y-auto space-y-6 font-sans text-xs bg-white text-left selection:bg-indigo-200">
              {/* Header block */}
              <div className="text-center pb-5 border-b border-gray-200 space-y-1">
                <h4 className="text-2xl font-bold text-gray-900">MADHAVAN NADAR</h4>
                <p className="text-xs uppercase font-mono tracking-widest text-indigo-600 font-semibold">
                  AI Engineer | Data Scientist | Full-Stack Architect
                </p>
                <p className="text-[10px] text-gray-500 font-mono">
                  Mumbai, India | madhavannadar23@gmail.com | +91-9869140691
                </p>
              </div>

              {/* Bio block */}
              <div className="space-y-1.5">
                <h5 className="font-semibold text-xs uppercase tracking-wider text-indigo-600 border-b border-gray-200 pb-1">
                  Professional summary
                </h5>
                <p className="text-xs text-gray-700 leading-relaxed font-normal">
                  Driven AI undergraduate passionate about leveraging data and AI to solve complex enterprise problems. Highly competent in designing ML neural systems, prompting, federated architectures, construction ERP, and automated workflow modules. Proven leader elected as Design head and UI/UX leads at GDG and GST.
                </p>
              </div>

              {/* Work history */}
              <div className="space-y-4">
                <h5 className="font-semibold text-xs uppercase tracking-wider text-indigo-600 border-b border-gray-200 pb-1">
                  Professional Tenure
                </h5>

                <div className="space-y-3.5">
                  <div>
                    <div className="flex justify-between items-center text-xs">
                      <strong className="text-gray-950">Software Engineering Intern (AI/ML) | MitrasAI Inc</strong>
                      <span className="font-mono text-gray-500 text-[10px]">June 2024 - Present</span>
                    </div>
                    <p className="text-[10px] italic text-gray-500 mt-0.5">Prompt Engineering, LLM applications, RAG pipelines, NLP</p>
                    <ul className="list-disc pl-4 space-y-1 mt-1.5 text-[11px] text-gray-700">
                      <li>Designed and optimized prompt engineering pipelines, improving output accuracy by 35% across client cases.</li>
                      <li>Built automated model evaluation frameworks measuring precision, response latency across 5+ variants.</li>
                      <li>Integrated speech-to-text transcription and report generation, reducing manual workflows by 70%.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-xs">
                      <strong className="text-gray-950">Software Developer Intern | Kloudkraft</strong>
                      <span className="font-mono text-gray-500 text-[10px]">Jan 2024 - May 2024</span>
                    </div>
                    <p className="text-[10px] italic text-gray-500 mt-0.5">SaaS Serverless Deployments, AWS Lambda, DynamoDB, Cognito</p>
                    <ul className="list-disc pl-4 space-y-1 mt-1.5 text-[11px] text-gray-700">
                      <li>Developed 15+ responsive React frontend panels improving benchmarks by 28%.</li>
                      <li>Configured multi-region failover strategies achieving 99.9% uptime SLA compliance.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-xs">
                      <strong className="text-gray-950">Software Developer Intern | Mano Project Pvt Ltd</strong>
                      <span className="font-mono text-gray-500 text-[10px]">June 2023 - Dec 2023</span>
                    </div>
                    <p className="text-[10px] italic text-gray-500 mt-0.5">Construction ERP development, Database Schemas, WebSockets</p>
                    <ul className="list-disc pl-4 space-y-1 mt-1.5 text-[11px] text-gray-700">
                      <li>Built custom construction enterprise ERP with live progress widgets, reducing manual timeline audits by 60%.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Education section */}
              <div className="space-y-2">
                <h5 className="font-semibold text-xs uppercase tracking-wider text-indigo-600 border-b border-gray-200 pb-1">
                  Academia
                </h5>
                <div>
                  <div className="flex justify-between items-center font-semibold text-gray-900">
                    <span>SIES Graduate School of Technology, Mumbai</span>
                    <span className="font-mono text-[10px]">2022 - 2026</span>
                  </div>
                  <p className="text-xs mt-0.5 text-gray-700">
                    B.E. in Artificial Intelligence and Data Science | <strong>CGPA: 8.68 / 10</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Liquid Glass Toaster for Contact Success */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9, x: "-50%" }}
            animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
            exit={{ opacity: 0, y: 20, scale: 0.9, x: "-50%" }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="fixed bottom-8 left-1/2 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-xl border border-white/20 dark:border-white/10 bg-white/50 dark:bg-[#0c0c0f]/50 backdrop-blur-xl shadow-2xl text-gray-900 dark:text-white w-[90%] max-w-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-500 animate-bounce animate-pulse" />
            <div className="text-left flex-1 min-w-0">
              <p className="text-xs font-bold leading-tight font-display">Message Sent</p>
              <p className="text-[10px] text-gray-500 dark:text-zinc-400 mt-0.5 truncate">Your transmission has been securely routed.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
