"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Briefcase, GraduationCap, Wrench, FolderOpen, Award,
  Plus, Trash2, Save, Loader2
} from "lucide-react";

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

const sections = [
  { id: "personal", label: "Personal Info", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "certifications", label: "Certifications", icon: Award },
];

export function ResumeForm({ data, onChange, onSave, saving }: {
  data: ResumeData;
  onChange: (d: ResumeData) => void;
  onSave: () => void;
  saving: boolean;
}) {
  const [activeSection, setActiveSection] = useState("personal");
  const [skillInput, setSkillInput] = useState("");

  const updatePersonal = (field: string, value: string) => {
    onChange({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const addItem = (section: keyof ResumeData, emptyItem: any) => {
    onChange({ ...data, [section]: [...(data[section] as any[]), emptyItem] });
  };

  const removeItem = (section: keyof ResumeData, index: number) => {
    const arr = [...(data[section] as any[])];
    arr.splice(index, 1);
    onChange({ ...data, [section]: arr });
  };

  const updateItem = (section: keyof ResumeData, index: number, field: string, value: any) => {
    const arr = [...(data[section] as any[])];
    arr[index] = { ...arr[index], [field]: value };
    onChange({ ...data, [section]: arr });
  };

  const addSkill = () => {
    if (skillInput.trim() && !data.skills.includes(skillInput.trim())) {
      onChange({ ...data, skills: [...data.skills, skillInput.trim()] });
      setSkillInput("");
    }
  };

  const removeSkill = (index: number) => {
    const arr = [...data.skills];
    arr.splice(index, 1);
    onChange({ ...data, skills: arr });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 mb-6">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeSection === s.id
                ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25"
                : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            <s.icon className="w-4 h-4" />
            {s.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          transition={{ duration: 0.2 }}
        >
          {activeSection === "personal" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name *" className="input-field" value={data.personal.fullName} onChange={(e) => updatePersonal("fullName", e.target.value)} />
                <input type="email" placeholder="Email *" className="input-field" value={data.personal.email} onChange={(e) => updatePersonal("email", e.target.value)} />
                <input type="tel" placeholder="Phone Number" className="input-field" value={data.personal.phone} onChange={(e) => updatePersonal("phone", e.target.value)} />
                <input type="text" placeholder="Location (City, Country)" className="input-field" value={data.personal.location} onChange={(e) => updatePersonal("location", e.target.value)} />
                <input type="text" placeholder="LinkedIn URL" className="input-field" value={data.personal.linkedin} onChange={(e) => updatePersonal("linkedin", e.target.value)} />
                <input type="text" placeholder="GitHub URL" className="input-field" value={data.personal.github} onChange={(e) => updatePersonal("github", e.target.value)} />
                <input type="text" placeholder="Portfolio Website" className="input-field md:col-span-2" value={data.personal.website} onChange={(e) => updatePersonal("website", e.target.value)} />
              </div>
              <textarea placeholder="Professional Summary *" rows={4} className="input-field resize-none" value={data.personal.summary} onChange={(e) => updatePersonal("summary", e.target.value)} />
            </div>
          )}

          {activeSection === "experience" && (
            <div className="space-y-4">
              {data.experience.map((exp, i) => (
                <div key={i} className="card bg-white/5 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-white/80">Experience {i + 1}</h4>
                    <button onClick={() => removeItem("experience", i)} className="text-red-400 hover:text-red-300 p-1"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input type="text" placeholder="Company" className="input-field" value={exp.company} onChange={(e) => updateItem("experience", i, "company", e.target.value)} />
                    <input type="text" placeholder="Role / Title" className="input-field" value={exp.role} onChange={(e) => updateItem("experience", i, "role", e.target.value)} />
                    <input type="text" placeholder="Start Date (e.g. Jan 2022)" className="input-field" value={exp.startDate} onChange={(e) => updateItem("experience", i, "startDate", e.target.value)} />
                    <input type="text" placeholder="End Date" className="input-field" value={exp.endDate} onChange={(e) => updateItem("experience", i, "endDate", e.target.value)} disabled={exp.current} />
                  </div>
                  <label className="flex items-center gap-2 text-sm text-white/70">
                    <input type="checkbox" checked={exp.current} onChange={(e) => updateItem("experience", i, "current", e.target.checked)} className="rounded bg-white/10 border-white/20" />
                    Currently working here
                  </label>
                  <textarea placeholder="Job Description (achievements, responsibilities)" rows={3} className="input-field resize-none" value={exp.description} onChange={(e) => updateItem("experience", i, "description", e.target.value)} />
                </div>
              ))}
              <button onClick={() => addItem("experience", { company: "", role: "", startDate: "", endDate: "", current: false, description: "" })} className="btn-secondary w-full flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Experience
              </button>
            </div>
          )}

          {activeSection === "education" && (
            <div className="space-y-4">
              {data.education.map((edu, i) => (
                <div key={i} className="card bg-white/5 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-white/80">Education {i + 1}</h4>
                    <button onClick={() => removeItem("education", i)} className="text-red-400 hover:text-red-300 p-1"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input type="text" placeholder="School / University" className="input-field" value={edu.school} onChange={(e) => updateItem("education", i, "school", e.target.value)} />
                    <input type="text" placeholder="Degree (e.g. B.Tech)" className="input-field" value={edu.degree} onChange={(e) => updateItem("education", i, "degree", e.target.value)} />
                    <input type="text" placeholder="Field of Study" className="input-field" value={edu.field} onChange={(e) => updateItem("education", i, "field", e.target.value)} />
                    <input type="text" placeholder="Grade / CGPA" className="input-field" value={edu.grade} onChange={(e) => updateItem("education", i, "grade", e.target.value)} />
                    <input type="text" placeholder="Start Date" className="input-field" value={edu.startDate} onChange={(e) => updateItem("education", i, "startDate", e.target.value)} />
                    <input type="text" placeholder="End Date" className="input-field" value={edu.endDate} onChange={(e) => updateItem("education", i, "endDate", e.target.value)} />
                  </div>
                </div>
              ))}
              <button onClick={() => addItem("education", { school: "", degree: "", field: "", startDate: "", endDate: "", grade: "" })} className="btn-secondary w-full flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Education
              </button>
            </div>
          )}

          {activeSection === "skills" && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <input type="text" placeholder="Add a skill (e.g. React, Python, Leadership)" className="input-field flex-1" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())} />
                <button onClick={addSkill} className="btn-primary px-4"><Plus className="w-5 h-5" /></button>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span key={i} className="inline-flex items-center gap-1 bg-primary-600/20 text-primary-300 px-3 py-1.5 rounded-lg text-sm border border-primary-500/20">
                    {skill}
                    <button onClick={() => removeSkill(i)} className="hover:text-white"><Trash2 className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
              {data.skills.length === 0 && <p className="text-white/40 text-sm text-center py-8">No skills added yet. Start typing above!</p>}
            </div>
          )}

          {activeSection === "projects" && (
            <div className="space-y-4">
              {data.projects.map((proj, i) => (
                <div key={i} className="card bg-white/5 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-white/80">Project {i + 1}</h4>
                    <button onClick={() => removeItem("projects", i)} className="text-red-400 hover:text-red-300 p-1"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <input type="text" placeholder="Project Name" className="input-field" value={proj.name} onChange={(e) => updateItem("projects", i, "name", e.target.value)} />
                  <input type="text" placeholder="Project Link (GitHub, Live Demo)" className="input-field" value={proj.link} onChange={(e) => updateItem("projects", i, "link", e.target.value)} />
                  <textarea placeholder="Project Description" rows={3} className="input-field resize-none" value={proj.description} onChange={(e) => updateItem("projects", i, "description", e.target.value)} />
                  <input type="text" placeholder="Technologies (comma separated)" className="input-field" value={proj.technologies.join(", ")} onChange={(e) => updateItem("projects", i, "technologies", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))} />
                </div>
              ))}
              <button onClick={() => addItem("projects", { name: "", description: "", link: "", technologies: [] })} className="btn-secondary w-full flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>
          )}

          {activeSection === "certifications" && (
            <div className="space-y-4">
              {data.certifications.map((cert, i) => (
                <div key={i} className="card bg-white/5 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-white/80">Certification {i + 1}</h4>
                    <button onClick={() => removeItem("certifications", i)} className="text-red-400 hover:text-red-300 p-1"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input type="text" placeholder="Certification Name" className="input-field" value={cert.name} onChange={(e) => updateItem("certifications", i, "name", e.target.value)} />
                    <input type="text" placeholder="Issuing Organization" className="input-field" value={cert.issuer} onChange={(e) => updateItem("certifications", i, "issuer", e.target.value)} />
                    <input type="text" placeholder="Date Obtained" className="input-field" value={cert.date} onChange={(e) => updateItem("certifications", i, "date", e.target.value)} />
                    <input type="text" placeholder="Credential Link" className="input-field" value={cert.link} onChange={(e) => updateItem("certifications", i, "link", e.target.value)} />
                  </div>
                </div>
              ))}
              <button onClick={() => addItem("certifications", { name: "", issuer: "", date: "", link: "" })} className="btn-secondary w-full flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Certification
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="pt-6 border-t border-white/10">
        <button onClick={onSave} disabled={saving} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
          {saving ? <><Loader2 className="w-5 h-5 animate-spin" /> Saving...</> : <><Save className="w-5 h-5" /> Save Resume Data</>}
        </button>
      </div>
    </div>
  );
}