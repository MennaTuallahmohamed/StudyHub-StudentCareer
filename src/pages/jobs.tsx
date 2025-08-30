import { useState, useEffect } from "react";
import type { ChangeEvent } from "react";
import { Link } from 'react-router-dom';
import { MessageSquare, BookOpen, Briefcase } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import "./jobs.css";
import Apply from './Apply';

import {
  FaSearch,
  FaMapMarkerAlt,
  FaPen,
  FaMoneyBillWave,
  FaLaptopCode,
  FaBriefcase,
} from "react-icons/fa";

import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from "../firebase/firebaseConfig";

interface Hiring {
  company: string;
  title: string;
  location: string;
  remote: string;
  salary: string;
  tech: string;
  type: string;
}

interface Filters {
  title: string;
  location: string;
  remote: string;
  salary: string;
  tech: string;
  type: string;
}

function Jobs() {
  const [jobsData, setJobsData] = useState<any[]>([]);
  const [hireData, setHireData] = useState<Hiring>({
    company: "",
    title: "",
    location: "",
    remote: "",
    salary: "",
    tech: "",
    type: "",
  });

  const [filters, setFilters] = useState<Filters>({
    title: "",
    location: "",
    remote: "",
    salary: "",
    tech: "",
    type: "",
  });

  
  useEffect(() => {
    const jobsRef = collection(db, 'jobs');
    const q = query(jobsRef, orderBy('timestamp', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const jobsList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setJobsData(jobsList);
    });

    return () => unsubscribe();
  }, []);

  const handleFilterChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleHireChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setHireData({ ...hireData, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    console.log("Search Filters:", filters);
  };

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'jobs'), {
        ...hireData,
        timestamp: new Date(),
      });
      alert('done! Job posted successfully.');
      setHireData({
        company: "",
        title: "",
        location: "",
        remote: "",
        salary: "",
        tech: "",
        type: "",
      });
    } catch (error) {
      console.error("Error posting job: ", error);
      alert(" fail to post job. Please try again." );
    }
  };

  const searchTerms = [
    'designer', 'Writer', 'Team leader', 'Fullstack', 'web developer',
    'Senior', 'Financial Analyst', 'Software', 'Web', 'Techno'
  ];

  return (
    <div className="jobsearch">
      <div className="Jobs">
       
        <nav className="navbar-container">
          <div className="navbar-logo">
            <img src="src/assets/img/logo2.png" className="logo" alt="Logo" />
          </div>
          <ul className="navbar-links">
            <li>
              <NavLink to="/courses" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
                <BookOpen size={20} className="nav-icon" /> Course
              </NavLink>
            </li>
            <li>
              <NavLink to="/jobs" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
                <Briefcase size={20} className="nav-icon" /> Jobs
              </NavLink>
            </li>
            <li>
              <NavLink to="/ai" className={({ isActive }) => `nav-link-item chatbot-link ${isActive ? 'active' : ''}`}>
                <MessageSquare size={20} className="nav-icon" /> Chatbot AI
              </NavLink>
            </li>
          </ul>
          <div className="navbar-actions">
            <button className="login-button">Log In</button>
            <button className="signup-button">Sign Up</button>
          </div>
        </nav>

        {/* Hero Section */}
        <img src="https://i.pinimg.com/1200x/42/ac/3d/42ac3da633954a5dd14666ce3f3acc21.jpg" alt="" className="backgroundimg" />
        <div className="hero-content1">
          <h1 className="titleJob1">
            Ready for Your Next Job? <br />
            Let’s Get <span className="highlight3">You Hired!</span>
          </h1>
          <p className="JobParagraph">
            Find roles that match your skills and
            Start your journey for a better career.
          </p>
          <div className="button-group1">
            <div className="search2">
              <input type="text" className="search__input2" placeholder="Discover your next opportunity" />
              <button title='btn' className="search__button2">
                <svg className="search__icon2" aria-hidden="true" viewBox="0 0 24 24">
                  <g>
                    <path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"></path>
                  </g>
                </svg>
              </button>
            </div>
            <div className="popular-searches-container">
              <h2 className="popular-searches-title">Popular Searches</h2>
              <div className="tags-container">
                {searchTerms.map((term, index) => (
                  <button key={index} className="tag">{term}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

       
        <div className="containerFilter">
          <img src="https://i.pinimg.com/736x/71/f8/03/71f80339a5b02f46e92a1b41ccf05946.jpg" className="containerFilter-img" alt="" />
          <h3 className="containerFilter-header">Are You Looking For Shaping Your Career?</h3>
          <p className="containerFilter-paragraph">Start From here search your job needs between those we provide and Apply Now!</p>
        </div>

       
        <div className="filter-container">
          <h1 className="filter-title">Find Your Dream Job</h1>
          <p className="filter-paragraph">
            Browse <span>exciting job openings</span>, explore <span>new career paths</span>,
            and apply <span>instantly</span> with just a few clicks.
          </p>

          <div className="Filter-bar">
            <div className="filter-input">
              <FaPen className="filter-icon" />
              <input
                type="text"
                name="title"
                placeholder="Job Title"
                value={filters.title}
                onChange={handleFilterChange}
              />
            </div>
            <div className="filter-input">
              <FaMapMarkerAlt className="filter-icon" />
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={filters.location}
                onChange={handleFilterChange}
              />
            </div>
            <div className="filter-input">
              <FaBriefcase className="filter-icon" />
              <select name="type" value={filters.type} onChange={handleFilterChange}>
                <option value="">Job Type</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
              </select>
            </div>
            <div className="filter-input">
              <FaLaptopCode className="filter-icon" />
              <input
                type="text"
                name="tech"
                placeholder="Tech Stack"
                value={filters.tech}
                onChange={handleFilterChange}
              />
            </div>
            <div className="filter-input">
              <FaMoneyBillWave className="filter-icon" />
              <input
                type="text"
                name="salary"
                placeholder="Salary Range"
                value={filters.salary}
                onChange={handleFilterChange}
              />
            </div>
            <div className="filter-input">
              <select name="remote" value={filters.remote} onChange={handleFilterChange}>
                <option value="">Remote or On-site</option>
                <option value="remote">Remote</option>
                <option value="on-site">On-site</option>
              </select>
            </div>
            <button className="filter-button" onClick={handleSearch}>
              <FaSearch /> Search
            </button>
          </div>

          <div className="filter-card">
            {jobsData.map((job, index) => (
              <div
                key={job.id}
                className={`job-card ${index === 0 ? "blue" : index === 1 ? "pink" : "yellow"}`}
              >
                <div className="job-header">
                  <span className="job-type">{job.type}</span>
                  <span className="job-time">{job.remote}</span>
                </div>
                <h3 className="job-title">{job.title}</h3>
                <p className="job-salary">€ {job.salary} / Yearly</p>
                <div className="job-footer">
                  <p><FaMapMarkerAlt /> {job.location}</p>
                  <p><FaBriefcase /> {job.tech}</p>
                  <p><FaMoneyBillWave /> {job.salary}</p>
                </div>
                <Link to={`/apply/${job.id}`} className="apply-button">Apply Now</Link>
              </div>
            ))}
          </div>
        </div>

        
        <div className="hirring">
          <img src="https://i.pinimg.com/originals/a4/8e/33/a48e33a09335b257fe221c0943e4e1ea.gif" className="hirreimage" alt="" />
          <h1 className="hire-head">Discover Your Perfect Team Member Quickly</h1>
          <p className="hire-paragraph">Find your perfect worker in the fastest time possible. Connect with skilled professionals quickly and efficiently to get the right fit for your team.</p>
        </div>

        <div className="body-form">
          <h1 className="form-title-hire">Hire the Best Talent</h1>
          <p className="form-para-hire">Post a job and get candidates quickly.</p>
          <h2 className="hire-title">Enter Job Details</h2>
          <form className="hire-bar" onSubmit={handlePostJob}>
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={hireData.company}
              onChange={handleHireChange}
              required
            />
            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={hireData.title}
              onChange={handleHireChange}
              required
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={hireData.location}
              onChange={handleHireChange}
              required
            />
            <select
              name="type"
              value={hireData.type}
              onChange={handleHireChange}
              required
            >
              <option value="">Job Type</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
            </select>
            <input
              type="text"
              name="tech"
              placeholder="Tech Stack (e.g. React, Node.js)"
              value={hireData.tech}
              onChange={handleHireChange}
              required
            />
            <input
              type="text"
              name="salary"
              placeholder="Salary Offered"
              value={hireData.salary}
              onChange={handleHireChange}
              required
            />
            <select
              name="remote"
              value={hireData.remote}
              onChange={handleHireChange}
              required
            >
              <option value="">Remote or On-site</option>
              <option value="remote">Remote</option>
              <option value="on-site">On-site</option>
            </select>
            <button type="submit" className="hire-button">Post Job</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Jobs;