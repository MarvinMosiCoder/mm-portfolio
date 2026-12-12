import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaFileDownload, FaMoon, FaSun } from "react-icons/fa";
import { getOsTheme } from "../theme/osTheme";

export type ExperienceItem = {
  company: string;
  role: string;
  time: string;
  bullets: string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  time: string;
  location?: string;
};

export type AwardItem = {
  title: string;
  org: string;
  time: string;
};

export type ResumeData = {
  name: string;
  title: string;
  avatarUrl?: string;
  contact: {
    email?: string;
    phone?: string;
    address?: string;
    website?: string;
    linkedin?: string;
  };
  profile?: string;
  languages?: { name: string; levelDots?: number }[];
  skills?: {
    frontend?: string[];
    backend?: string[];
    devops?: string[];
    tools?: string[];
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  awards?: AwardItem[];
};

type ResumeProps = {
  data: ResumeData;
};

function normalizeUrl(url?: string) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url}`;
}

export default function Resume({ data }: ResumeProps) {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved === "dark") return true;
      if (saved === "light") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);
  const theme = getOsTheme(darkMode);
  const skillGroups = [
    { label: "Frontend", items: data.skills?.frontend },
    { label: "Backend", items: data.skills?.backend },
    { label: "DevOps and Server Administration", items: data.skills?.devops },
    { label: "Tools and Other Skills", items: data.skills?.tools },
  ].filter((group) => group.items?.length);
  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div
      className="resume-print-page min-h-screen pb-10 transition-colors duration-300 print:bg-white print:p-0"
      style={{
        backgroundColor: theme.bg,
        backgroundImage: `linear-gradient(${theme.grid} 1px, transparent 1px), linear-gradient(90deg, ${theme.grid} 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }}
    >
      <div
        className="print:hidden os-mono sticky top-0 z-10 flex items-center justify-between px-4 py-2.5 sm:px-6"
        style={{ background: theme.menubar, borderBottom: `1px solid ${theme.border}` }}
      >
        <Link
          to="/"
          className="flex items-center gap-2 text-xs transition-colors"
          style={{ color: theme.textMuted }}
        >
          <FaArrowLeft size={11} />
          <span>desktop</span>
        </Link>

        <span className="hidden sm:inline text-xs" style={{ color: theme.textDim }}>
          resume.pdf — Harvard style
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDarkMode((v) => !v)}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-7 w-7 items-center justify-center border"
            style={{ borderColor: theme.border, color: theme.textMuted }}
          >
            {darkMode ? <FaSun size={12} /> : <FaMoon size={12} />}
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            aria-label="Download resume as PDF"
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold"
            style={{ background: theme.accent, color: theme.panel }}
          >
            <FaFileDownload size={11} />
            <span className="hidden sm:inline">Download</span>
          </button>
        </div>
      </div>

      <article className="resume-print-sheet mx-auto mt-6 w-full max-w-[794px] bg-white shadow-sm">
        <div className="resume-print-content">
          <header className="resume-header">
            <h1>{data.name}</h1>
            <p className="resume-title">{data.title}</p>
            <div className="resume-contact">
              <p>
                {[
                  data.contact.email ? (
                    <a key="email" href={`mailto:${data.contact.email}`}>
                      {data.contact.email}
                    </a>
                  ) : null,
                  data.contact.phone || null,
                  data.contact.address || null,
                ]
                  .filter(Boolean)
                  .map((item, index) => (
                    <React.Fragment key={index}>
                      {index > 0 ? " | " : null}
                      {item}
                    </React.Fragment>
                  ))}
              </p>
              {data.contact.website || data.contact.linkedin ? (
                <p>
                  {data.contact.website ? (
                    <a href={normalizeUrl(data.contact.website)} target="_blank" rel="noreferrer">
                      {data.contact.website}
                    </a>
                  ) : null}
                  {data.contact.website && data.contact.linkedin ? " | " : null}
                  {data.contact.linkedin ? (
                    <a href={normalizeUrl(data.contact.linkedin)} target="_blank" rel="noreferrer">
                      {normalizeUrl(data.contact.linkedin)}
                    </a>
                  ) : null}
                </p>
              ) : null}
            </div>
          </header>

          {data.profile ? (
            <section className="resume-section">
              <h2>Professional Summary</h2>
              <p>{data.profile}</p>
            </section>
          ) : null}

          {data.experience.length > 0 ? (
            <section className="resume-section">
              <h2>Professional Experience</h2>
              {data.experience.map((exp, index) => (
                <div key={index} className="resume-entry">
                  <div className="resume-entry-heading">
                    <h3>{exp.company}</h3>
                    <p className="resume-entry-date">{exp.time}</p>
                  </div>
                  <p className="resume-entry-meta">{exp.role}</p>
                  {exp.bullets.length > 0 ? (
                    <ul>
                      {exp.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </section>
          ) : null}

          {data.education.length > 0 ? (
            <section className="resume-section">
              <h2>Education</h2>
              {data.education.map((edu, index) => (
                <div key={index} className="resume-entry">
                  <div className="resume-entry-heading">
                    <h3>{edu.school}</h3>
                    <p className="resume-entry-date">{edu.time}</p>
                  </div>
                  <p className="resume-entry-meta">{edu.degree}</p>
                  {edu.location ? <p>{edu.location}</p> : null}
                </div>
              ))}
            </section>
          ) : null}

          {skillGroups.length > 0 ? (
            <section className="resume-section">
              <h2>Technical Skills</h2>
              {skillGroups.map((group) => (
                <p className="resume-skill-group" key={group.label}>
                  <strong>{group.label}:</strong> {group.items?.join(", ")}
                </p>
              ))}
            </section>
          ) : null}

          {data.awards && data.awards.length > 0 ? (
            <section className="resume-section">
              <h2>Awards</h2>
              {data.awards.map((award, index) => (
                <div key={index} className="resume-entry">
                  <h3>{award.title}</h3>
                  <p className="resume-entry-meta">{award.org} | {award.time}</p>
                </div>
              ))}
            </section>
          ) : null}

          {data.languages && data.languages.length > 0 ? (
            <section className="resume-section">
              <h2>Languages</h2>
              <p>{data.languages.map((language) => language.name).join(", ")}</p>
            </section>
          ) : null}
        </div>
      </article>
    </div>
  );
}
