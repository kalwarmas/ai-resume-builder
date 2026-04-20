import React, { useState } from 'react';
import { Download, Plus, Trash2 } from 'lucide-react';
import { calculateScore } from '../utils/scoring';
import { enhanceResumeWithGemini } from '../utils/gemini';

const JdSection = ({ jobDescription, setJobDescription, resumeData, setResumeData }) => {
  const [loading, setLoading] = useState(false);
  const { score, missingKeywords } = calculateScore(resumeData, jobDescription);

  const handleGeminiOptimize = async () => {
    if (!jobDescription || !jobDescription.trim()) return;
    setLoading(true);
    try {
      const updated = await enhanceResumeWithGemini(resumeData, jobDescription);
      if (updated) {
        setResumeData(updated);
      }
    } catch (error) {
      console.error('Gemini optimize failed', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-6 bg-blue-50 p-4 rounded border border-blue-200">
      <h3 className="font-semibold mb-2">Job Description Match</h3>
      <textarea
        className="w-full p-2 mb-2 border rounded text-sm"
        rows="4"
        placeholder="Paste Job Description here to get AI suggestions..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />
      {jobDescription && (
        <>
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold">Match Score:</span>
            <span className={`text-xl font-bold ${score > 70 ? 'text-green-600' : score > 40 ? 'text-yellow-600' : 'text-red-600'}`}>
              {score}%
            </span>
          </div>
          {missingKeywords.length > 0 && (
            <div className="text-xs text-gray-700">
              <span className="font-semibold block mb-1">Missing Keywords:</span>
              <div className="flex flex-wrap gap-1">
                {missingKeywords.slice(0, 10).map((kw, i) => (
                  <span key={i} className="bg-red-100 text-red-800 px-1 rounded">{kw}</span>
                ))}
                {missingKeywords.length > 10 && <span>...</span>}
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={handleGeminiOptimize}
            disabled={!jobDescription || loading}
            className="mt-3 inline-flex items-center px-3 py-1 text-xs font-semibold bg-purple-600 text-white rounded disabled:opacity-60"
          >
            {loading ? 'Optimizing with Gemini…' : 'Use Gemini to tailor resume'}
          </button>
        </>
      )}
    </div>
  );
};

const Editor = ({ resumeData, setResumeData, jobDescription, setJobDescription }) => {
  const handleChange = (e, section, index = null) => {
    const { name, value } = e.target;
    if (index !== null) {
      const updatedSection = [...resumeData[section]];
      updatedSection[index][name] = value;
      setResumeData({ ...resumeData, [section]: updatedSection });
    } else {
      setResumeData({ ...resumeData, [section]: { ...resumeData[section], [name]: value } });
    }
  };

  const addItem = (section, initialData) => {
    setResumeData({ ...resumeData, [section]: [...resumeData[section], initialData] });
  };

  const removeItem = (section, index) => {
    const updatedSection = [...resumeData[section]];
    updatedSection.splice(index, 1);
    setResumeData({ ...resumeData, [section]: updatedSection });
  };

  return (
    <div className="w-full max-w-md p-4 bg-gray-100 h-screen overflow-y-auto no-print">
      <h2 className="text-xl font-bold mb-4">Resume Editor</h2>

      <JdSection
        jobDescription={jobDescription}
        setJobDescription={setJobDescription}
        resumeData={resumeData}
        setResumeData={setResumeData}
      />

      {/* Header */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Personal Info</h3>
        <input className="w-full p-2 mb-2 border rounded" type="text" name="name" placeholder="Full Name" value={resumeData.header.name} onChange={(e) => handleChange(e, 'header')} />
        <input className="w-full p-2 mb-2 border rounded" type="text" name="email" placeholder="Email" value={resumeData.header.email} onChange={(e) => handleChange(e, 'header')} />
        <input className="w-full p-2 mb-2 border rounded" type="text" name="phone" placeholder="Phone" value={resumeData.header.phone} onChange={(e) => handleChange(e, 'header')} />
        <input className="w-full p-2 mb-2 border rounded" type="text" name="location" placeholder="Location" value={resumeData.header.location} onChange={(e) => handleChange(e, 'header')} />
        <input className="w-full p-2 mb-2 border rounded" type="text" name="linkedin" placeholder="LinkedIn URL" value={resumeData.header.linkedin} onChange={(e) => handleChange(e, 'header')} />
        <input className="w-full p-2 mb-2 border rounded" type="text" name="github" placeholder="GitHub URL" value={resumeData.header.github} onChange={(e) => handleChange(e, 'header')} />
        <textarea
          className="w-full p-2 mb-2 border rounded"
          name="summary"
          rows="3"
          placeholder="Profile / summary (2–4 concise sentences)…"
          value={resumeData.header.summary || ''}
          onChange={(e) => handleChange(e, 'header')}
        />
      </div>

      {/* Experience */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2 flex justify-between items-center">
          Experience <button onClick={() => addItem('experience', { company: '', role: '', duration: '', location: '', description: [] })} className="text-blue-500"><Plus size={16} /></button>
        </h3>
        {resumeData.experience.map((exp, index) => (
          <div key={index} className="mb-4 p-2 bg-white rounded shadow relative">
            <button onClick={() => removeItem('experience', index)} className="absolute top-2 right-2 text-red-500"><Trash2 size={16} /></button>
            <input className="w-full p-2 mb-2 border rounded" type="text" name="company" placeholder="Company" value={exp.company} onChange={(e) => handleChange(e, 'experience', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="role" placeholder="Role" value={exp.role} onChange={(e) => handleChange(e, 'experience', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="duration" placeholder="Duration" value={exp.duration} onChange={(e) => handleChange(e, 'experience', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="location" placeholder="Location (City, Country)" value={exp.location} onChange={(e) => handleChange(e, 'experience', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="workMode" placeholder="Onsite / Remote / Hybrid" value={exp.workMode || ''} onChange={(e) => handleChange(e, 'experience', index)} />
            <textarea className="w-full p-2 mb-2 border rounded" name="description" placeholder="One bullet per line…" value={Array.isArray(exp.description) ? exp.description.join('\n') : exp.description} onChange={(e) => {
              const updatedSection = [...resumeData.experience];
              updatedSection[index].description = e.target.value.split('\n');
              setResumeData({ ...resumeData, experience: updatedSection });
            }} />
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2 flex justify-between items-center">
          Education <button onClick={() => addItem('education', { school: '', degree: '', year: '' })} className="text-blue-500"><Plus size={16} /></button>
        </h3>
        {resumeData.education.map((edu, index) => (
          <div key={index} className="mb-4 p-2 bg-white rounded shadow relative">
            <button onClick={() => removeItem('education', index)} className="absolute top-2 right-2 text-red-500"><Trash2 size={16} /></button>
            <input className="w-full p-2 mb-2 border rounded" type="text" name="school" placeholder="School" value={edu.school} onChange={(e) => handleChange(e, 'education', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="degree" placeholder="Degree" value={edu.degree} onChange={(e) => handleChange(e, 'education', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="year" placeholder="Year" value={edu.year} onChange={(e) => handleChange(e, 'education', index)} />
          </div>
        ))}
      </div>

      {/* Projects */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2 flex justify-between items-center">
          Projects <button onClick={() => addItem('projects', { title: '', role: '', duration: '', technologies: '', link: '', description: [] })} className="text-blue-500"><Plus size={16} /></button>
        </h3>
        {(resumeData.projects || []).map((proj, index) => (
          <div key={index} className="mb-4 p-2 bg-white rounded shadow relative">
            <button onClick={() => removeItem('projects', index)} className="absolute top-2 right-2 text-red-500"><Trash2 size={16} /></button>
            <input className="w-full p-2 mb-2 border rounded" type="text" name="title" placeholder="Project title" value={proj.title} onChange={(e) => handleChange(e, 'projects', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="role" placeholder="Role (e.g. Full-Stack Developer)" value={proj.role} onChange={(e) => handleChange(e, 'projects', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="duration" placeholder="Duration / Year" value={proj.duration} onChange={(e) => handleChange(e, 'projects', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="technologies" placeholder="Tech stack (React, Node.js, MongoDB…)" value={proj.technologies} onChange={(e) => handleChange(e, 'projects', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="link" placeholder="GitHub / Live link (optional)" value={proj.link} onChange={(e) => handleChange(e, 'projects', index)} />
            <textarea
              className="w-full p-2 mb-2 border rounded"
              name="description"
              placeholder="One bullet per line…"
              value={Array.isArray(proj.description) ? proj.description.join('\n') : proj.description}
              onChange={(e) => {
                const updatedSection = [...(resumeData.projects || [])];
                updatedSection[index].description = e.target.value.split('\n');
                setResumeData({ ...resumeData, projects: updatedSection });
              }}
            />
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Technical Skills</h3>
        <textarea className="w-full p-2 mb-2 border rounded" name="skills" placeholder="One skill per line or separated by commas…" value={resumeData.skills} onChange={(e) => setResumeData({ ...resumeData, skills: e.target.value })} />
      </div>

      {/* Languages */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Languages</h3>
        <textarea className="w-full p-2 mb-2 border rounded" name="languages" placeholder="English (Fluent), Spanish (Intermediate)..." value={resumeData.languages} onChange={(e) => setResumeData({ ...resumeData, languages: e.target.value })} />
      </div>

      {/* Certificates */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2 flex justify-between items-center">
          Certificates <button onClick={() => addItem('certificates', { name: '', issuer: '', year: '' })} className="text-blue-500"><Plus size={16} /></button>
        </h3>
        {(resumeData.certificates || []).map((cert, index) => (
          <div key={index} className="mb-4 p-2 bg-white rounded shadow relative">
            <button onClick={() => removeItem('certificates', index)} className="absolute top-2 right-2 text-red-500"><Trash2 size={16} /></button>
            <input className="w-full p-2 mb-2 border rounded" type="text" name="name" placeholder="Certificate name" value={cert.name} onChange={(e) => handleChange(e, 'certificates', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="issuer" placeholder="Issuing organization" value={cert.issuer} onChange={(e) => handleChange(e, 'certificates', index)} />
            <input className="w-full p-2 mb-2 border rounded" type="text" name="year" placeholder="Year" value={cert.year} onChange={(e) => handleChange(e, 'certificates', index)} />
          </div>
        ))}
      </div>

      {/* Section Headings */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Section Headings</h3>
        <input
          className="w-full p-2 mb-2 border rounded"
          type="text"
          name="summary"
          placeholder="Summary heading"
          value={resumeData.sectionTitles?.summary || 'Professional Summary'}
          onChange={(e) => handleChange(e, 'sectionTitles')}
        />
        <input
          className="w-full p-2 mb-2 border rounded"
          type="text"
          name="skills"
          placeholder="Skills heading"
          value={resumeData.sectionTitles?.skills || 'Technical Skills'}
          onChange={(e) => handleChange(e, 'sectionTitles')}
        />
        <input
          className="w-full p-2 mb-2 border rounded"
          type="text"
          name="experience"
          placeholder="Experience heading"
          value={resumeData.sectionTitles?.experience || 'Professional Experience'}
          onChange={(e) => handleChange(e, 'sectionTitles')}
        />
        <input
          className="w-full p-2 mb-2 border rounded"
          type="text"
          name="projects"
          placeholder="Projects heading"
          value={resumeData.sectionTitles?.projects || 'Projects'}
          onChange={(e) => handleChange(e, 'sectionTitles')}
        />
        <input
          className="w-full p-2 mb-2 border rounded"
          type="text"
          name="education"
          placeholder="Education heading"
          value={resumeData.sectionTitles?.education || 'Education'}
          onChange={(e) => handleChange(e, 'sectionTitles')}
        />
        <input
          className="w-full p-2 mb-2 border rounded"
          type="text"
          name="certificates"
          placeholder="Certificates heading"
          value={resumeData.sectionTitles?.certificates || 'Certifications'}
          onChange={(e) => handleChange(e, 'sectionTitles')}
        />
        <input
          className="w-full p-2 mb-2 border rounded"
          type="text"
          name="languages"
          placeholder="Languages heading"
          value={resumeData.sectionTitles?.languages || 'Languages'}
          onChange={(e) => handleChange(e, 'sectionTitles')}
        />
        <input
          className="w-full p-2 mb-2 border rounded"
          type="text"
          name="references"
          placeholder="References heading"
          value={resumeData.sectionTitles?.references || 'References'}
          onChange={(e) => handleChange(e, 'sectionTitles')}
        />
      </div>

    </div>
  );
};

export default Editor;
