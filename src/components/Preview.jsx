import React, { forwardRef } from 'react';

const Preview = forwardRef(({ resumeData }, ref) => {
  const {
    header,
    experience = [],
    education = [],
    skills,
    references,
    projects = [],
    certificates = [],
    sectionTitles = {},
  } = resumeData;

  const getTitle = (key, fallback) => sectionTitles[key] || fallback;

  const skillList = skills
    ? skills
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter((s) => s)
    : [];
  const midIndex = Math.ceil(skillList.length / 2);
  const leftSkills = skillList.slice(0, midIndex);
  const rightSkills = skillList.slice(midIndex);

  const languagesValue = Array.isArray(resumeData.languages)
    ? resumeData.languages.join(', ')
    : resumeData.languages;

  return (
    <div ref={ref} className="print-container bg-white">
      <div className="resume-preview shadow-lg print:shadow-none">
        {/* Header */}
        <div className="resume-header">
          <h1 className="resume-name">{header.name}</h1>
          <div className="resume-contact">
            <span>Phone: {header.phone}</span>
            {header.email && <span className="mx-1">|</span>}
            <span>Email: {header.email}</span>
            {header.location && <span className="mx-1">|</span>}
            <span>{header.location}</span>
            <br />
            {header.linkedin && (
              <>
                <a
                  href={`https://${header.linkedin.replace(/^https?:\/\//, '')}`}
                  className="text-black no-underline"
                >
                  {header.linkedin}
                </a>
              </>
            )}
            {header.github && (
              <>
                <span className="mx-1">|</span>
                <a
                  href={`https://${header.github.replace(/^https?:\/\//, '')}`}
                  className="text-black no-underline"
                >
                  {header.github}
                </a>
              </>
            )}
          </div>
        </div>

        {/* Profile/Summary */}
        {header.summary && (
          <div className="resume-section mb-4">
            <h2 className="section-header">{getTitle('summary', 'Professional Summary')}</h2>
            <p className="resume-content">{header.summary}</p>
          </div>
        )}

        {/* Technical Skills */}
        {skillList.length > 0 && (
          <div className="resume-section mb-4">
            <h2 className="section-header">
              {getTitle('skills', 'Technical Skills')}
            </h2>
            <div className="resume-content skills-grid">
              <ul>
                {leftSkills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
              <ul>
                {rightSkills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="resume-section mb-4">
            <h2 className="section-header">
              {getTitle('experience', 'Professional Experience')}
            </h2>
            {experience.map((exp, index) => (
              <div key={index} className="experience-item">
                <div className="job-header">
                  <span>{exp.company}</span>
                  <span>{exp.location}</span>
                </div>
                <div className="job-subheader">
                  <span>{exp.role}</span>
                  <span>
                    {exp.duration}
                    {exp.workMode ? ` • ${exp.workMode}` : ''}
                  </span>
                </div>
                <ul className="resume-content">
                  {(Array.isArray(exp.description)
                    ? exp.description
                    : (exp.description || '').split('\n')
                  )
                    .filter((d) => d)
                    .map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="resume-section mb-4">
            <h2 className="section-header">{getTitle('projects', 'Projects')}</h2>
            {projects.map((proj, index) => (
              <div key={index} className="experience-item">
                <div className="job-header">
                  <span>{proj.title}</span>
                  <span>{proj.duration}</span>
                </div>
                <div className="job-subheader">
                  <span>{proj.role}</span>
                  <span>{proj.technologies}</span>
                </div>
                {proj.link && (
                  <div className="resume-content text-[10.5pt] mb-1">
                    <a
                      href={`https://${proj.link.replace(/^https?:\/\//, '')}`}
                      className="text-black no-underline"
                    >
                      {proj.link}
                    </a>
                  </div>
                )}
                <ul className="resume-content">
                  {(Array.isArray(proj.description)
                    ? proj.description
                    : (proj.description || '').split('\n')
                  )
                    .filter((d) => d)
                    .map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="resume-section mb-4">
            <h2 className="section-header">
              {getTitle('education', 'Education')}
            </h2>
            {education.map((edu, index) => (
              <div key={index} className="mb-2">
                <div className="font-bold text-[10.5pt] border-b border-gray-300 pb-1 mb-1">
                  {edu.school}
                </div>
                <div className="italic text-[10.5pt] flex justify-between">
                  <span>{edu.degree}</span>
                  <span>{edu.year}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Certificates */}
        {certificates.length > 0 && (
          <div className="resume-section mb-4">
            <h2 className="section-header">
              {getTitle('certificates', 'Certifications')}
            </h2>
            <ul className="resume-content">
              {certificates.map((cert, index) => (
                <li key={index}>
                  <span className="font-bold">{cert.name}</span>
                  {cert.issuer && <span>, {cert.issuer}</span>}
                  {cert.year && <span> — {cert.year}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Languages */}
        {languagesValue && languagesValue.length > 0 && (
          <div className="resume-section mb-4">
            <h2 className="section-header">
              {getTitle('languages', 'Languages')}
            </h2>
            <ul className="resume-content">
              {languagesValue
                .split(/[\n,]+/)
                .map((lang) => lang.trim())
                .filter((lang) => lang)
                .map((lang, index) => (
                  <li key={index}>{lang}</li>
                ))}
            </ul>
          </div>
        )}

        {/* References */}
        <div className="resume-section mb-4">
          <h2 className="section-header">
            {getTitle('references', 'References')}
          </h2>
          <p className="resume-content">Will be available upon request</p>
        </div>
      </div>
    </div>
  );
});

export default Preview;
