import React, { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Download } from 'lucide-react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import './index.css';

function App() {
  const [resumeData, setResumeData] = useState({
    header: {
      name: 'Masroor Ahmed',
      email: 'kalwarmas@gmail.com',
      phone: '+92-300-0000000',
      location: 'Karachi, Pakistan',
      linkedin: 'linkedin.com/in/kalwarmasroor',
      github: 'github.com/kalwarmas',
      summary:
        'Detail-oriented Computer Science graduate with experience building responsive web applications using React, Node.js, and modern JavaScript. Strong foundation in data structures, algorithms, databases, and software engineering best practices, with a focus on clean, maintainable, and testable code.',
    },
    sectionTitles: {
      summary: 'Professional Summary',
      skills: 'Technical Skills',
      experience: 'Professional Experience',
      education: 'Education',
      projects: 'Projects',
      certificates: 'Certifications',
      languages: 'Languages',
      references: 'References',
    },
    skills:
      'JavaScript (ES6+), TypeScript, React, Redux, Node.js, Express, REST APIs, HTML5, CSS3, Tailwind CSS, Git & GitHub, SQL (MySQL/PostgreSQL), MongoDB, Data Structures & Algorithms, Object-Oriented Programming, Unit Testing (Jest), Agile/Scrum',
    experience: [
      {
        company: 'TechNova Solutions',
        role: 'Frontend Developer Intern',
        duration: 'Jun 2024 – Sep 2024',
        location: 'Remote',
        workMode: 'Remote',
        description: [
          'Developed responsive React components for a SaaS dashboard used by 500+ users, improving page load performance by 20%.',
          'Collaborated with backend engineers to integrate REST APIs and handled error states, loading indicators, and authentication flows.',
          'Wrote reusable UI components with Tailwind CSS and implemented form validation for key workflows.',
        ],
      },
      {
        company: 'Open Source Contributions',
        role: 'Contributor',
        duration: '2023 – Present',
        location: 'Remote',
        workMode: 'Remote',
        description: [
          'Contributed bug fixes and documentation improvements to JavaScript and React-based open-source projects on GitHub.',
          'Participated in code reviews and discussions to maintain code quality and follow project guidelines.',
        ],
      },
    ],
    projects: [
      {
        title: 'JobMatch Resume Builder',
        role: 'Full-Stack Developer',
        duration: '2024',
        technologies: 'React, Node.js, Express, MongoDB, Tailwind CSS',
        link: 'github.com/ayeshakhan/jobmatch-resume-builder',
        description: [
          'Built an ATS-friendly resume builder that scores resumes against job descriptions and suggests missing keywords.',
          'Implemented PDF export and a live preview using React and custom print styles.',
        ],
      },
      {
        title: 'Real-Time Chat App',
        role: 'Backend Developer',
        duration: '2023',
        technologies: 'Node.js, Express, Socket.io, Redis',
        link: '',
        description: [
          'Implemented WebSocket-based real-time messaging with typing indicators and message delivery acknowledgements.',
        ],
      },
    ],
    education: [
      {
        school: 'National University of Computer and Emerging Sciences (FAST-NUCES)',
        degree: 'Bachelor of Science in Computer Science',
        year: '2020 – 2024',
      },
    ],
    certificates: [
      {
        name: 'Meta Front-End Developer Professional Certificate',
        issuer: 'Coursera / Meta',
        year: '2023',
      },
      {
        name: 'Algorithms, Part I',
        issuer: 'Princeton University (Coursera)',
        year: '2022',
      },
    ],
    languages: 'English (Fluent), Urdu (Fluent)',
    references: [],
  });

  const [jobDescription, setJobDescription] = useState('');

  const componentRef = useRef(null);
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `${resumeData.header.name}_Resume`,
  });

  return (
    <div className="flex h-screen bg-gray-200">
      {/* Sidebar Editor */}
      <div className="w-1/3 min-w-[350px] bg-white border-r border-gray-300 h-full overflow-y-auto no-print">
        <Editor
          resumeData={resumeData}
          setResumeData={setResumeData}
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
        />
      </div>

      {/* Preview Area */}
      <div className="flex-1 p-8 overflow-y-auto flex flex-col items-center relative">
        <Preview ref={componentRef} resumeData={resumeData} />
        <button
          onClick={handlePrint}
          className="no-print fixed bottom-6 right-6 px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 flex items-center gap-2"
        >
          <Download size={20} /> Export PDF
        </button>
      </div>
    </div>
  );
}

export default App;
