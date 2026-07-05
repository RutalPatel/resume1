"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, Loader2, Eye, FileText } from "lucide-react";

interface ResumeData {
  personal: {
    fullName: string; email: string; phone: string; location: string;
    linkedin: string; github: string; website: string; summary: string;
  };
  experience: Array<{
    company: string; role: string; startDate: string; endDate: string;
    current: boolean; description: string;
  }>;
  education: Array<{
    school: string; degree: string; field: string; startDate: string;
    endDate: string; grade: string;
  }>;
  skills: string[];
  projects: Array<{
    name: string; description: string; link: string; technologies: string[];
  }>;
  certifications: Array<{
    name: string; issuer: string; date: string; link: string;
  }>;
}

interface ResumePreviewProps {
  data: ResumeData;
  template: string;
}

export function ResumePreview({ data, template }: ResumePreviewProps) {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [viewMode, setViewMode] = useState<"preview" | "full">("preview");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => { setIsClient(true); }, []);

  const downloadPDF = async () => {
    if (!resumeRef.current || !isClient) return;
    setDownloading(true);
    try {
      // Dynamic import to avoid SSR issues
      const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
        import("jspdf"),
        import("html2canvas"),
      ]);

      const canvas = await html2canvas(resumeRef.current, { scale: 2, useCORS: true, logging: false });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${data.personal.fullName || "Resume"}_ResumePro.pdf`);
    } catch (e) {
      console.error("PDF generation failed:", e);
      alert("PDF download failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const renderModernTemplate = () => (
    <div className="bg-white text-gray-800 p-8 min-h-[297mm] w-[210mm] mx-auto">
      <div className="border-b-2 border-blue-600 pb-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{data.personal.fullName || "Your Name"}</h1>
        <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>• {data.personal.phone}</span>}
          {data.personal.location && <span>• {data.personal.location}</span>}
        </div>
        <div className="flex flex-wrap gap-3 mt-1 text-sm text-blue-600">
          {data.personal.linkedin && <a href={data.personal.linkedin} className="hover:underline">LinkedIn</a>}
          {data.personal.github && <a href={data.personal.github} className="hover:underline">GitHub</a>}
          {data.personal.website && <a href={data.personal.website} className="hover:underline">Portfolio</a>}
        </div>
      </div>
      {data.personal.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 uppercase tracking-wide mb-2">Professional Summary</h2>
          <p className="text-sm text-gray-700 leading-relaxed">{data.personal.summary}</p>
        </div>
      )}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 uppercase tracking-wide mb-3">Experience</h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-start">
                <div><h3 className="font-bold text-gray-900">{exp.role}</h3><p className="text-gray-700">{exp.company}</p></div>
                <span className="text-sm text-gray-500">{exp.startDate} – {exp.current ? "Present" : exp.endDate}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1 whitespace-pre-line">{exp.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 uppercase tracking-wide mb-3">Education</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-start">
                <div><h3 className="font-bold text-gray-900">{edu.school}</h3><p className="text-gray-700">{edu.degree} {edu.field && `in ${edu.field}`}</p></div>
                <span className="text-sm text-gray-500">{edu.startDate} – {edu.endDate}</span>
              </div>
              {edu.grade && <p className="text-sm text-gray-600">Grade: {edu.grade}</p>}
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 uppercase tracking-wide mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, i) => (
              <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">{skill}</span>
            ))}
          </div>
        </div>
      )}
      {data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 uppercase tracking-wide mb-3">Projects</h2>
          {data.projects.map((proj, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-gray-900">{proj.name}</h3>
                {proj.link && <a href={proj.link} className="text-sm text-blue-600 hover:underline">Link</a>}
              </div>
              <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
              {proj.technologies.length > 0 && <p className="text-sm text-gray-500 mt-1">Tech: {proj.technologies.join(", ")}</p>}
            </div>
          ))}
        </div>
      )}
      {data.certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 uppercase tracking-wide mb-3">Certifications</h2>
          {data.certifications.map((cert, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between items-start">
                <div><h3 className="font-bold text-gray-900">{cert.name}</h3><p className="text-gray-700">{cert.issuer}</p></div>
                <span className="text-sm text-gray-500">{cert.date}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderClassicTemplate = () => (
    <div className="bg-white text-gray-800 p-8 min-h-[297mm] w-[210mm] mx-auto">
      <div className="text-center border-b border-gray-300 pb-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{data.personal.fullName || "Your Name"}</h1>
        <div className="flex justify-center flex-wrap gap-2 mt-2 text-sm text-gray-600">
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>• {data.personal.phone}</span>}
          {data.personal.location && <span>• {data.personal.location}</span>}
          {data.personal.linkedin && <span>• <a href={data.personal.linkedin} className="text-blue-600">LinkedIn</a></span>}
        </div>
      </div>
      {data.personal.summary && (
        <div className="mb-6">
          <h2 className="text-md font-bold border-b border-gray-300 pb-1 mb-2">SUMMARY</h2>
          <p className="text-sm text-gray-700">{data.personal.summary}</p>
        </div>
      )}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-md font-bold border-b border-gray-300 pb-1 mb-3">EXPERIENCE</h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between"><span className="font-bold">{exp.role}</span><span className="text-sm text-gray-500">{exp.startDate} – {exp.current ? "Present" : exp.endDate}</span></div>
              <p className="text-sm text-gray-700">{exp.company}</p>
              <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-md font-bold border-b border-gray-300 pb-1 mb-3">EDUCATION</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between"><span className="font-bold">{edu.school}</span><span className="text-sm text-gray-500">{edu.startDate} – {edu.endDate}</span></div>
              <p className="text-sm text-gray-700">{edu.degree} {edu.field && `– ${edu.field}`}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-md font-bold border-b border-gray-300 pb-1 mb-2">SKILLS</h2>
          <p className="text-sm text-gray-700">{data.skills.join(" | ")}</p>
        </div>
      )}
      {data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-md font-bold border-b border-gray-300 pb-1 mb-3">PROJECTS</h2>
          {data.projects.map((proj, i) => (
            <div key={i} className="mb-2">
              <span className="font-bold">{proj.name}</span>
              {proj.link && <span> – <a href={proj.link} className="text-blue-600 text-sm">Link</a></span>}
              <p className="text-sm text-gray-600">{proj.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-md font-bold border-b border-gray-300 pb-1 mb-3">CERTIFICATIONS</h2>
          {data.certifications.map((cert, i) => (
            <div key={i} className="mb-1">
              <span className="font-bold">{cert.name}</span> – {cert.issuer} ({cert.date})
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderMinimalTemplate = () => (
    <div className="bg-white text-gray-800 p-10 min-h-[297mm] w-[210mm] mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-light text-gray-900 mb-2">{data.personal.fullName || "Your Name"}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.location && <span>{data.personal.location}</span>}
        </div>
      </div>
      {data.personal.summary && (
        <div className="mb-8">
          <p className="text-gray-700 leading-relaxed">{data.personal.summary}</p>
        </div>
      )}
      {data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Experience</h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="mb-4">
              <h3 className="font-bold text-gray-900">{exp.role}</h3>
              <p className="text-sm text-gray-600">{exp.company} | {exp.startDate} – {exp.current ? "Present" : exp.endDate}</p>
              <p className="text-sm text-gray-700 mt-2">{exp.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Education</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="mb-3">
              <h3 className="font-bold text-gray-900">{edu.school}</h3>
              <p className="text-sm text-gray-600">{edu.degree} {edu.field && `in ${edu.field}`} | {edu.startDate} – {edu.endDate}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Skills</h2>
          <p className="text-gray-700">{data.skills.join(" | ")}</p>
        </div>
      )}
      {data.projects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Projects</h2>
          {data.projects.map((proj, i) => (
            <div key={i} className="mb-3">
              <h3 className="font-bold text-gray-900">{proj.name}</h3>
              <p className="text-sm text-gray-700">{proj.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const getTemplate = () => {
    switch (template) {
      case "classic": return renderClassicTemplate();
      case "minimal": return renderMinimalTemplate();
      default: return renderModernTemplate();
    }
  };

  if (!isClient) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary-500" />
            Live Preview
          </h3>
        </div>
        <div className="bg-gray-100 rounded-xl p-8 text-center text-gray-500">
          Loading preview...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary-500" />
          Live Preview
        </h3>
        <div className="flex items-center gap-2">
          <button onClick={() => setViewMode(viewMode === "preview" ? "full" : "preview")} className="btn-secondary text-sm px-3 py-2">
            <Eye className="w-4 h-4" />
            {viewMode === "preview" ? "Full View" : "Compact"}
          </button>
          <button onClick={downloadPDF} disabled={downloading} className="btn-primary text-sm px-3 py-2 flex items-center gap-2 disabled:opacity-50">
            {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            PDF
          </button>
        </div>
      </div>
      <div className={`overflow-auto bg-gray-100 rounded-xl ${viewMode === "preview" ? "max-h-[600px]" : ""}`}>
        <div ref={resumeRef} className="origin-top" style={{ transform: viewMode === "preview" ? "scale(0.5)" : "scale(1)", transformOrigin: "top center" }}>
          {getTemplate()}
        </div>
      </div>
    </div>
  );
}