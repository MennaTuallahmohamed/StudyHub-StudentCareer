//bosi ana 7atet code css f code 3lshan ana mit2kda ank ra7 t8ery designn fa bs hwa tab3n al code mssh clean code khals atsrfi

import { MessageSquare, BookOpen, Briefcase, Users, FileText, Award, Star, Clock, Play, Download, Eye, ThumbsUp, Calendar, ChevronLeft, CheckCircle, PlayCircle, FileVideo, User, Globe, Scroll, Book, FlaskConical, Languages } from 'lucide-react';
import React, { useState, useEffect } from "react";
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';



const faPaintBrush = '🎨';
const faShieldAlt = '🛡️';
const faChartLine = '📈';
const faCode = '💻';
const faMobileAlt = '📱';

interface Lesson {
  id: number;
  title: string;
  duration: string;
  videoUrl: string;
  completed: boolean;
  description: string;
  quiz?: {
    questions: {
      question: string;
      options: string[];
      correct: number;
    }[];
  };
}

interface Course {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  instructor: string;
  rating: number;
  students: number;
  duration: string;
  level: string;
  price: string;
  originalPrice?: string;
  modules: number;
  certificate: boolean;
  lessons: Lesson[];
  overview: string;
  requirements: string[];
  whatYouLearn: string[];
  reviews?: {
    student: string;
    avatar: string;
    rating: number;
    comment: string;
    date: string;
  }[];
  progress?: number;
}

interface Exercise {
  id: number;
  title: string;
  type: string;
  difficulty: string;
  duration: string;
  points: number;
  completed?: boolean;
}

interface SharedNote {
  id: number;
  title: string;
  author: string;
  uploadDate: string;
  profilePic: string;
  course: string;
  likes: number;
  downloads: number;
  views: number;
  fileType: string;
  size: string;
  preview: string;
}

interface SectionType {
  id: string;
  title: string;
  icon: any;
  courses: Course[];
  exercises: Exercise[];
  sharedNotes: SharedNote[];
}

// --- ENHANCED MOCK DATA WITH REAL VIDEOS AND LESSONS --- //
const SECTIONS: SectionType[] = [
  {
    id: 'graphic',
    title: 'Graphic Design',
    icon: faPaintBrush,
    courses: [
      { 
        id: 1, 
        title: 'Complete Photoshop Masterclass', 
        description: 'Master every tool and technique in Adobe Photoshop from beginner to professional level.',
        thumbnail: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&h=250&fit=crop',
        instructor: 'Sarah Johnson',
        rating: 4.8,
        students: 12547,
        duration: '32 hours',
        level: 'Beginner to Advanced',
        price: 'Free',
        modules: 12,
        certificate: true,
        overview: 'This comprehensive Photoshop course will take you from complete beginner to advanced user. Learn industry-standard techniques used by professionals worldwide.',
        requirements: [
          'No prior experience needed',
          'Adobe Photoshop (any version)',
          'Windows or Mac computer'
        ],
        whatYouLearn: [
          'Master all Photoshop tools and features',
          'Create professional photo manipulations',
          'Design stunning digital artwork',
          'Prepare images for print and web',
          'Work with layers, masks, and blend modes',
          'Color correction and grading techniques'
        ],
        lessons: [
          {
            id: 1,
            title: 'Introduction to Photoshop Interface',
            duration: '15:30',
            videoUrl: 'https://www.youtube.com/embed/IyR_uYsRdPs',
            completed: false,
            description: 'Get familiar with the Photoshop workspace, panels, and essential tools.'
          },
          {
            id: 2,
            title: 'Working with Layers',
            duration: '22:15',
            videoUrl: 'https://www.youtube.com/embed/z2bcqL0FI_4',
            completed: false,
            description: 'Learn the fundamentals of layers - the backbone of Photoshop editing.'
          },
          {
            id: 3,
            title: 'Selection Tools Mastery',
            duration: '18:45',
            videoUrl: 'https://www.youtube.com/embed/YNClGWGOgQU',
            completed: false,
            description: 'Master all selection tools for precise editing and manipulation.'
          },
          {
            id: 4,
            title: 'Color Correction Techniques',
            duration: '25:20',
            videoUrl: 'https://www.youtube.com/embed/3Kq1MIfTWCE',
            completed: false,
            description: 'Professional color correction and grading methods.',
            quiz: {
              questions: [
                {
                  question: "What is the shortcut for the Move Tool?",
                  options: ["V", "M", "T", "B"],
                  correct: 0
                },
                {
                  question: "Which panel controls layer visibility?",
                  options: ["History", "Layers", "Properties", "Paths"],
                  correct: 1
                }
              ]
            }
          },
          {
            id: 5,
            title: 'Photo Manipulation Project',
            duration: '35:10',
            videoUrl: 'https://www.youtube.com/embed/hxhqfE2wlE8',
            completed: false,
            description: 'Create a stunning photo manipulation from start to finish.'
          }
        ],
        reviews: [
          {
            student: "Ahmed Ali",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
            rating: 5,
            comment: "Best Photoshop course I've ever taken. Clear and practical.",
            date: "2024-12-10"
          },
          {
            student: "Lina Mohamed",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b123?w=100&h=100&fit=crop&crop=face",
            rating: 5,
            comment: "The instructor is amazing. Highly recommend!",
            date: "2024-12-05"
          }
        ],
        progress: 40
      },
      { 
        id: 2, 
        title: 'Adobe Illustrator Complete Course', 
        description: 'Create stunning vector graphics, logos, and illustrations with industry-standard techniques.',
        thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop',
        instructor: 'Mike Chen',
        rating: 4.9,
        students: 8932,
        duration: '28 hours',
        level: 'Intermediate',
        price: 'Free',
        modules: 10,
        certificate: true,
        overview: 'Master Adobe Illustrator and create professional vector graphics, logos, and illustrations that scale to any size.',
        requirements: [
          'Basic computer skills',
          'Adobe Illustrator installed',
          'Creative mindset'
        ],
        whatYouLearn: [
          'Create vector graphics and logos',
          'Master the Pen tool',
          'Design business cards and branding',
          'Work with typography',
          'Create illustrations and icons',
          'Prepare files for print and web'
        ],
        lessons: [
          {
            id: 6,
            title: 'Illustrator Basics and Interface',
            duration: '12:30',
            videoUrl: 'https://www.youtube.com/embed/Ke90Tje7VS0',
            completed: false,
            description: 'Get started with Illustrator interface and basic tools.'
          },
          {
            id: 7,
            title: 'Pen Tool Mastery',
            duration: '28:15',
            videoUrl: 'https://www.youtube.com/embed/qwfE7fSVaZM',
            completed: false,
            description: 'Master the most important tool in Illustrator - the Pen tool.'
          },
          {
            id: 8,
            title: 'Logo Design Project',
            duration: '35:45',
            videoUrl: 'https://www.youtube.com/embed/09TeUXjzpKs',
            completed: false,
            description: 'Design a professional logo from concept to completion.'
          }
        ],
        reviews: [
          {
            student: "Omar Tarek",
            avatar: "https://images.unsplash.com/photo-1565992441154-43b2e856871c?w=100&h=100&fit=crop&crop=face",
            rating: 5,
            comment: "Pen tool finally makes sense after this course!",
            date: "2024-12-12"
          }
        ],
        progress: 75
      },
      { 
        id: 3, 
        title: 'Brand Identity Design Bootcamp', 
        description: 'Learn to create comprehensive brand identities from concept to final delivery.',
        thumbnail: 'https://images.unsplash.com/photo-1626785774625-0b1c2c4eab67?w=400&h=250&fit=crop',
        instructor: 'Emma Rodriguez',
        rating: 4.7,
        students: 5647,
        duration: '24 hours',
        level: 'Advanced',
        price: 'Free',
        modules: 8,
        certificate: true,
        overview: 'Complete brand identity design course covering strategy, visual identity, and brand guidelines.',
        requirements: [
          'Intermediate design skills',
          'Adobe Creative Suite',
          'Understanding of design principles'
        ],
        whatYouLearn: [
          'Brand strategy development',
          'Logo design process',
          'Color palette creation',
          'Typography selection',
          'Brand guideline creation',
          'Client presentation skills'
        ],
        lessons: [
          {
            id: 9,
            title: 'Brand Strategy Fundamentals',
            duration: '20:30',
            videoUrl: 'https://www.youtube.com/embed/VPvVD8t02U8',
            completed: false,
            description: 'Understanding brand positioning and strategy development.'
          },
          {
            id: 10,
            title: 'Visual Identity Systems',
            duration: '32:15',
            videoUrl: 'https://www.youtube.com/embed/WEDIj9JBTC8',
            completed: false,
            description: 'Creating cohesive visual identity systems.'
          }
        ],
        reviews: [],
        progress: 20
      }
    ],
    exercises: [
      { id: 11, title: 'Typography Hierarchy Challenge', type: 'Design Challenge', difficulty: 'Intermediate', duration: '45 min', points: 150, completed: false },
      { id: 12, title: 'Logo Redesign Project', type: 'Practical Project', difficulty: 'Advanced', duration: '2 hours', points: 300, completed: true },
      { id: 13, title: 'Color Palette Creation', type: 'Creative Exercise', difficulty: 'Beginner', duration: '30 min', points: 100, completed: false },
      { id: 14, title: 'Photo Manipulation Workshop', type: 'Hands-on Practice', difficulty: 'Intermediate', duration: '1.5 hours', points: 200, completed: false }
    ],
    sharedNotes: [
      { 
        id: 21, 
        title: 'Complete Color Theory Guide', 
        author: 'Jane Doe', 
        uploadDate: '2024-12-15', 
        profilePic: 'https://images.unsplash.com/photo-1494790108755-2616b612b123?w=100&h=100&fit=crop&crop=face',
        course: 'Photoshop Masterclass',
        likes: 234,
        downloads: 1247,
        views: 3456,
        fileType: 'PDF',
        size: '2.3 MB',
        preview: 'Comprehensive guide covering color wheels, harmony, psychology, and practical applications in design.'
      }
    ]
  },
  {
    id: 'cyber',
    title: 'Cyber Security',
    icon: faShieldAlt,
    courses: [
      { 
        id: 4, 
        title: 'Ethical Hacking Complete Course', 
        description: 'Learn penetration testing and ethical hacking from industry experts.',
        thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop',
        instructor: 'Alex Thompson',
        rating: 4.9,
        students: 15623,
        duration: '45 hours',
        level: 'Intermediate',
        price: 'Free',
        modules: 15,
        certificate: true,
        overview: 'Complete ethical hacking course covering penetration testing methodologies and security assessment techniques.',
        requirements: [
          'Basic networking knowledge',
          'Linux familiarity helpful',
          'Ethical mindset'
        ],
        whatYouLearn: [
          'Penetration testing methodologies',
          'Network security assessment',
          'Web application security',
          'Social engineering awareness',
          'Incident response',
          'Security reporting'
        ],
        lessons: [
          {
            id: 11,
            title: 'Introduction to Ethical Hacking',
            duration: '18:30',
            videoUrl: 'https://www.youtube.com/embed/3Kq1MIfTWCE',
            completed: false,
            description: 'Understanding the fundamentals and ethics of penetration testing.'
          },
          {
            id: 12,
            title: 'Network Reconnaissance',
            duration: '25:45',
            videoUrl: 'https://www.youtube.com/embed/hxhqfE2wlE8',
            completed: false,
            description: 'Information gathering and network scanning techniques.'
          }
        ],
        reviews: [],
        progress: 10
      }
    ],
    exercises: [
      { id: 31, title: 'Network Vulnerability Assessment', type: 'Security Lab', difficulty: 'Advanced', duration: '3 hours', points: 500, completed: false }
    ],
    sharedNotes: []
  },
  {
    id: 'web',
    title: 'Web Development',
    icon: faCode,
    courses: [
      { 
        id: 6, 
        title: 'React Complete Developer Course', 
        description: 'Build professional React applications with hooks, context, and modern patterns.',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
        instructor: 'Ahmed Hassan',
        rating: 4.8,
        students: 18765,
        duration: '52 hours',
        level: 'Intermediate',
        price: 'Free',
        modules: 18,
        certificate: true,
        overview: 'Master React development with modern hooks, state management, and build production-ready applications.',
        requirements: [
          'JavaScript fundamentals',
          'HTML & CSS knowledge',
          'ES6+ familiarity'
        ],
        whatYouLearn: [
          'React components and JSX',
          'State management with hooks',
          'Context API usage',
          'Building full-stack apps',
          'Testing React applications',
          'Deployment strategies'
        ],
        lessons: [
          {
            id: 13,
            title: 'React Fundamentals',
            duration: '22:30',
            videoUrl: 'https://www.youtube.com/embed/Ke90Tje7VS0',
            completed: false,
            description: 'Learn React basics, components, and JSX syntax.'
          },
          {
            id: 14,
            title: 'State Management with Hooks',
            duration: '28:15',
            videoUrl: 'https://www.youtube.com/embed/qwfE7fSVaZM',
            completed: false,
            description: 'Master useState, useEffect, and other React hooks.'
          }
        ],
        reviews: [],
        progress: 60
      }
    ],
    exercises: [
      { id: 51, title: 'Build a Todo App with React Hooks', type: 'Coding Project', difficulty: 'Intermediate', duration: '2.5 hours', points: 350, completed: false }
    ],
    sharedNotes: []
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    icon: faMobileAlt,
    courses: [
      {
        id: 15,
        title: 'Mobile App Development Roadmap',
        description: 'Learn the complete journey of building mobile apps from scratch.',
        thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop',
        instructor: 'Sarah Kim',
        rating: 4.7,
        students: 9800,
        duration: '40 hours',
        level: 'Beginner to Intermediate',
        price: 'Free',
        modules: 12,
        certificate: true,
        whatYouLearn: [
          'App development roadmap',
          'Android & iOS basics',
          'No-code app building',
          'React Native crash course',
          'Publishing your app'
        ],
        lessons: [
          {
            id: 1,
            title: 'The Complete App Development Roadmap',
            duration: '32:10',
            videoUrl: 'https://www.youtube.com/embed/yye7rSsiV6k',
            completed: false,
            description: 'Everything you need to know to become a mobile developer.'
          },
          {
            id: 2,
            title: 'Build Your Mobile App in 22 Minutes (AI)',
            duration: '22:15',
            videoUrl: 'https://www.youtube.com/embed/ADgIkx5NHJ8',
            completed: false,
            description: 'Use AI tools to create an app without coding.'
          },
          {
            id: 3,
            title: 'Android App Development for Beginners',
            duration: '45:30',
            videoUrl: 'https://www.youtube.com/embed/FjrKMcnKahY',
            completed: false,
            description: 'Start building real Android apps from day one.'
          },
          {
            id: 4,
            title: 'React Native Crash Course',
            duration: '180:00',
            videoUrl: 'https://www.youtube.com/embed/bCpFbERgj7s',
            completed: false,
            description: 'Build a full mobile app with React Native in 3 hours.'
          }
        ],
        reviews: [],
        progress: 0,
        overview: '',
        requirements: []
      }
    ],
    exercises: [
      {
        id: 61,
        title: 'Build a Simple Mobile App',
        type: 'Coding Project',
        difficulty: 'Intermediate',
        duration: '3 hours',
        points: 400,
        completed: false
      }
    ],
    sharedNotes: []
  },
  {
    id: 'finance',
    title: 'Finance',
    icon: faChartLine,
    courses: [
      {
        id: 16,
        title: 'Personal Finance Made Easy',
        description: 'Learn how to budget, save, invest, and retire with confidence.',
        thumbnail: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=250&fit=crop',
        instructor: 'David Lee',
        rating: 4.8,
        students: 12300,
        duration: '28 hours',
        level: 'Beginner',
        price: 'Free',
        modules: 10,
        certificate: true,
        whatYouLearn: [
          'Budgeting and saving',
          'Debt management',
          'Investing basics',
          'Retirement planning',
          'Financial independence'
        ],
        lessons: [
          {
            id: 1,
            title: 'Personal Finance for Beginners',
            duration: '40:15',
            videoUrl: 'https://www.youtube.com/embed/nu_pCVPKzTk',
            completed: false,
            description: 'Start managing your money like a pro.'
          },
          {
            id: 2,
            title: 'How to Invest with Little Money',
            duration: '35:20',
            videoUrl: 'https://www.youtube.com/embed/ZxKM3DCV2kE',
            completed: false,
            description: 'Smart investing strategies for beginners.'
          }
        ],
        reviews: [],
        progress: 0,
        overview: '',
        requirements: []
      }
    ],
    exercises: [
      {
        id: 71,
        title: 'Create a Monthly Budget',
        type: 'Financial Exercise',
        difficulty: 'Beginner',
        duration: '1 hour',
        points: 150,
        completed: false
      }
    ],
    sharedNotes: []
  },
  // ===================== UPDATED SECTIONS WITH REAL LINKS =====================
  {
    id: 'history',
    title: 'History',
    icon: <Scroll size={24} />,
    courses: [
      {
        id: 7,
        title: 'History of Palestine: From Ancient Times to Present',
        description: 'A comprehensive journey through the history of Palestine, its civilizations, and modern political developments.',
        thumbnail: 'https://images.unsplash.com/photo-1568480123302-d489152874d8?w=400&h=250&fit=crop',
        instructor: 'Dr. Leila Hassan',
        rating: 4.8,
        students: 9834,
        duration: '26 hours',
        level: 'Intermediate',
        price: 'Free',
        modules: 11,
        certificate: true,
        overview: 'Explore the rich and complex history of Palestine, from Canaanite roots to Ottoman rule and modern statehood struggles.',
        requirements: [
          'Interest in Middle Eastern history',
          'Basic historical knowledge',
          'Open mind to diverse perspectives'
        ],
        whatYouLearn: [
          'Ancient civilizations of Palestine',
          'Ottoman and British rule periods',
          '1948 Nakba and its impact',
          'Modern political movements',
          'Cultural heritage and resistance',
          'International diplomacy and peace efforts'
        ],
        lessons: [
          {
            id: 1,
            title: 'The Israel-Palestine Conflict Explained',
            duration: '15:30',
            videoUrl: 'https://www.youtube.com/embed/VMlqA5b-Kyk',
            completed: false,
            description: 'A comprehensive overview of the Israel-Palestine conflict.'
          },
          {
            id: 2,
            title: 'Palestine and Israel Explained',
            duration: '18:45',
            videoUrl: 'https://www.youtube.com/embed/wfGA6-aehDI',
            completed: false,
            description: 'Detailed explanation of the historical context and current situation.'
          },
          {
            id: 3,
            title: 'History of Palestine - Documentary',
            duration: '45:20',
            videoUrl: 'https://www.youtube.com/embed/uxFvGOLklJo',
            completed: false,
            description: 'Full documentary covering Palestine\'s complete historical timeline.'
          },
          {
            id: 4,
            title: 'The History of Palestine',
            duration: '32:10',
            videoUrl: 'https://www.youtube.com/embed/lPcrgdTFUDA',
            completed: false,
            description: 'In-depth analysis of Palestinian history and culture.'
          },
          {
            id: 5,
            title: 'Palestine: A Four Thousand Year History',
            duration: '28:30',
            videoUrl: 'https://www.youtube.com/embed/NPibuuyHA8g',
            completed: false,
            description: 'Comprehensive look at 4000 years of Palestinian history.'
          },
          {
            id: 6,
            title: 'The Palestinian Story',
            duration: '22:15',
            videoUrl: 'https://www.youtube.com/embed/YR2_lwHbwPw',
            completed: false,
            description: 'Personal stories and historical accounts from Palestinians.'
          },
          {
            id: 7,
            title: 'Palestine Before Israel',
            duration: '35:40',
            videoUrl: 'https://www.youtube.com/embed/2cO2-5QhTUE',
            completed: false,
            description: 'What Palestine looked like before the creation of Israel.'
          },
          {
            id: 8,
            title: 'The Nakba: Palestine\'s Catastrophe',
            duration: '26:20',
            videoUrl: 'https://www.youtube.com/embed/8N4HjYqZ9F4',
            completed: false,
            description: 'Understanding the 1948 Nakba and its lasting impact.'
          },
          {
            id: 9,
            title: 'Palestinian Refugees: The Right of Return',
            duration: '31:10',
            videoUrl: 'https://www.youtube.com/embed/F_9S9aJk-1w',
            completed: false,
            description: 'The story of Palestinian displacement and the right of return.'
          },
          {
            id: 10,
            title: 'Modern Palestine: Challenges and Hope',
            duration: '24:45',
            videoUrl: 'https://www.youtube.com/embed/bFZpiO4p4Fw',
            completed: false,
            description: 'Contemporary Palestinian society and future prospects.'
          }
        ],
        reviews: [
          {
            student: "Youssef Ali",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
            rating: 5,
            comment: "Finally, a course that tells the full story with respect and accuracy.",
            date: "2024-12-08"
          }
        ],
        progress: 30
      },
      {
        id: 8,
        title: 'Egyptology: Secrets of Ancient Egypt',
        description: 'Uncover the mysteries of Pharaohs, pyramids, and hieroglyphs in this deep dive into Ancient Egypt.',
        thumbnail: 'https://unsplash.com/photos/PIXKiwf7iQA?w=800&h=500&fit=crop&utm_source=chatgpt.com&utm_medium=referral',
        instructor: 'Prof. James Carter',
        rating: 4.9,
        students: 12400,
        duration: '30 hours',
        level: 'Beginner to Advanced',
        price: 'Free',
        modules: 14,
        certificate: true,
        overview: 'From the Pyramids of Giza to the Valley of the Kings, explore the wonders of one of history\'s greatest civilizations.',
        requirements: [
          'No prior knowledge needed',
          'Curiosity about ancient cultures'
        ],
        whatYouLearn: [
          'Pharaonic dynasties and rulers',
          'Hieroglyphic writing system',
          'Religion and afterlife beliefs',
          'Construction of the pyramids',
          'Tutankhamun and famous tombs',
          'Modern archaeology in Egypt'
        ],
        lessons: [
          {
            id: 1,
            title: 'The ENTIRE History of Egypt',
            duration: '45:30',
            videoUrl: 'https://www.youtube.com/embed/CskfvgEItPA',
            completed: false,
            description: 'A full documentary covering Egypt from pre-dynastic to Roman times.'
          },
          {
            id: 2,
            title: 'Ancient Egypt - Crash Course World History',
            duration: '12:15',
            videoUrl: 'https://www.youtube.com/embed/ZU2Roq-emxw',
            completed: false,
            description: 'Fast-paced overview of Ancient Egypt by Crash Course.'
          },
          {
            id: 3,
            title: 'Mysteries of Ancient Egypt',
            duration: '42:10',
            videoUrl: 'https://www.youtube.com/embed/8AgeNvHZ_ks',
            completed: false,
            description: 'Hidden chambers, mummies, and lost cities of Ancient Egypt.'
          },
          {
            id: 4,
            title: 'Ancient Egyptian Civilization Documentary',
            duration: '38:45',
            videoUrl: 'https://www.youtube.com/embed/TeDYNXPjw6c',
            completed: false,
            description: 'In-depth look at the rise and fall of Egyptian civilization.'
          },
          {
            id: 5,
            title: 'Secrets of Ancient Egypt',
            duration: '40:20',
            videoUrl: 'https://www.youtube.com/embed/BoBapnk6TB8',
            completed: false,
            description: 'Archaeological discoveries revealing Egypt\'s secrets.'
          },
          {
            id: 6,
            title: 'Ancient Egyptian History',
            duration: '28:30',
            videoUrl: 'https://www.youtube.com/embed/_95uuPSDYOI',
            completed: false,
            description: 'Comprehensive overview of Egyptian dynasties and culture.'
          },
          {
            id: 7,
            title: 'Egypt: Engineering an Empire',
            duration: '50:15',
            videoUrl: 'https://www.youtube.com/embed/lmq7ZcBvqyM',
            completed: false,
            description: 'How ancient Egyptians built their magnificent monuments.'
          },
          {
            id: 8,
            title: 'Life in Ancient Egypt',
            duration: '26:40',
            videoUrl: 'https://www.youtube.com/embed/_YT_CYR6vGs',
            completed: false,
            description: 'Daily life, customs, and society in ancient Egypt.'
          },
          {
            id: 9,
            title: 'The Great Pyramid Mystery',
            duration: '52:30',
            videoUrl: 'https://www.youtube.com/embed/Qd5w9x7n1XQ',
            completed: false,
            description: 'Scientific exploration of pyramid construction techniques.'
          },
          {
            id: 10,
            title: 'Egyptian Pharaohs and Their Legacy',
            duration: '48:15',
            videoUrl: 'https://www.youtube.com/embed/1J1tu7dJ0eA',
            completed: false,
            description: 'The great pharaohs who shaped ancient Egypt.'
          }
        ],
        reviews: [],
        progress: 0
      },
      {
        id: 9,
        title: 'History of Lebanon: Civilizations and Conflicts',
        description: 'From Phoenicians to modern civil war, explore Lebanon\'s diverse history and cultural legacy.',
        thumbnail: 'https://images.unsplash.com/photo-1593697823848-bdc50efc0a17?w=400&h=250&fit=crop',
        instructor: 'Dr. Samir Fakhouri',
        rating: 4.7,
        students: 4321,
        duration: '22 hours',
        level: 'Intermediate',
        price: 'Free',
        modules: 9,
        certificate: true,
        overview: 'Trace Lebanon\'s journey from the Phoenician seafarers to a modern nation shaped by war and resilience.',
        whatYouLearn: [
          'Phoenician maritime empire',
          'Roman and Byzantine heritage',
          'Ottoman and French rule',
          'Lebanese Civil War (1975-1990)',
          'Religious diversity and politics',
          'Cultural contributions to the world'
        ],
        lessons: [
          {
            id: 1,
            title: 'History of Lebanon - Documentary',
            duration: '44:10',
            videoUrl: 'https://www.youtube.com/embed/XwqpZ7HjzG0',
            completed: false,
            description: 'How Lebanon was created as a nation and its role in the Middle East.'
          },
          {
            id: 2,
            title: 'Lebanon Explained: Geography and History',
            duration: '38:20',
            videoUrl: 'https://www.youtube.com/embed/QsAX8jOxNXs',
            completed: false,
            description: 'Understanding Lebanon\'s unique position and diverse population.'
          },
          {
            id: 3,
            title: 'The Creation of Modern Lebanon',
            duration: '35:45',
            videoUrl: 'https://www.youtube.com/embed/asYBpskdKSY',
            completed: false,
            description: 'How Lebanon emerged from the Ottoman Empire collapse.'
          },
          {
            id: 4,
            title: 'Lebanon: A Country Divided',
            duration: '32:10',
            videoUrl: 'https://www.youtube.com/embed/x2dFrcpDvhI',
            completed: false,
            description: 'Understanding Lebanon\'s complex sectarian system.'
          },
          {
            id: 5,
            title: 'Phoenicians: Masters of the Mediterranean',
            duration: '30:40',
            videoUrl: 'https://www.youtube.com/embed/WlVh7Aw9Gq8',
            completed: false,
            description: 'How the Phoenicians shaped Lebanon\'s maritime identity.'
          },
          {
            id: 6,
            title: 'Lebanese Civil War Explained',
            duration: '28:15',
            videoUrl: 'https://www.youtube.com/embed/TigyWfjEKw8',
            completed: false,
            description: 'Causes and consequences of the 15-year civil war.'
          },
          {
            id: 7,
            title: 'Lebanon in the 20th Century',
            duration: '40:20',
            videoUrl: 'https://www.youtube.com/embed/aBswCrpLSao',
            completed: false,
            description: 'From French mandate to independence and beyond.'
          },
          {
            id: 8,
            title: 'Modern Lebanon: Crisis and Resilience',
            duration: '33:15',
            videoUrl: 'https://www.youtube.com/embed/HqiJ58NN1cc',
            completed: false,
            description: 'Lebanon\'s contemporary challenges and cultural strength.'
          },
          {
            id: 9,
            title: 'Lebanon: Cultural Crossroads',
            duration: '25:30',
            videoUrl: 'https://www.youtube.com/embed/CMeXpWAp0b4',
            completed: false,
            description: 'How Lebanon became the cultural hub of the Arab world.'
          },
          {
            id: 10,
            title: 'The Future of Lebanon',
            duration: '22:30',
            videoUrl: 'https://www.youtube.com/embed/GMdHd4X8clQ',
            completed: false,
            description: 'Prospects for Lebanon\'s political and economic recovery.'
          }
        ],
        reviews: [],
        progress: 0,
        requirements: []
      }
    ],
    exercises: [
      {
        id: 61,
        title: 'Timeline of Palestinian History',
        type: 'Research Project',
        difficulty: 'Intermediate',
        duration: '1.5 hours',
        points: 250,
        completed: false
      },
      {
        id: 62,
        title: 'Egyptian Gods Chart',
        type: 'Creative Exercise',
        difficulty: 'Beginner',
        duration: '1 hour',
        points: 180,
        completed: false
      },
      {
        id: 63,
        title: 'Lebanon Civil War Causes',
        type: 'Essay',
        difficulty: 'Advanced',
        duration: '2 hours',
        points: 300,
        completed: false
      }
    ],
    sharedNotes: [
      {
        id: 31,
        title: 'Ancient Egyptian Gods Chart',
        author: 'Nadia Khalil',
        uploadDate: '2024-12-14',
        profilePic: 'https://images.unsplash.com/photo-1494790108755-2616b612b123?w=100&h=100&fit=crop&crop=face',
        course: 'Egyptology',
        likes: 189,
        downloads: 876,
        views: 2100,
        fileType: 'PDF',
        size: '1.8 MB',
        preview: 'Detailed chart of major Egyptian deities, their symbols, and myths.'
      },
      {
        id: 32,
        title: 'Nakba Testimonies Compilation',
        author: 'Ahmed Farouk',
        uploadDate: '2024-12-12',
        profilePic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        course: 'History of Palestine',
        likes: 245,
        downloads: 1100,
        views: 3200,
        fileType: 'PDF',
        size: '2.1 MB',
        preview: 'Collection of personal stories from survivors of the 1948 displacement.'
      }
    ]
  },
  {
    id: 'languages',
    title: 'Languages',
    icon: <Languages size={24} />,
    courses: [
      {
        id: 10,
        title: 'English for Beginners: Speak with Confidence',
        description: 'Master basic English grammar, vocabulary, and conversation skills in 8 weeks.',
        thumbnail: ' 7wty swra  ',
        instructor: 'Emma Wilson',
        rating: 4.7,
        students: 14500,
        duration: '18 hours',
        level: 'Beginner',
        price: 'Free',
        modules: 8,
        certificate: true,
        whatYouLearn: [
          'Basic grammar and sentence structure',
          'Common vocabulary (food, family, travel)',
          'Pronunciation and listening skills',
          'Everyday conversations',
          'Writing simple emails and texts',
          'Cultural tips for speaking English'
        ],
        lessons: [
          {
            id: 1,
            title: 'Greetings and Introductions',
            duration: '12:15',
            videoUrl: 'https://www.youtube.com/embed/3Kq1MIfTWCE',
            completed: false,
            description: 'Learn how to say hello, introduce yourself, and ask simple questions.'
          }
        ],
        progress: 0,
        overview: '',
        requirements: []
      },
      {
        id: 11,
        title: 'Learn German: From Zero to A2',
        description: 'Start speaking German with clear lessons on grammar, vocabulary, and pronunciation.',
        thumbnail: 'https://images.unsplash.com/photo-1598135753163-6167c1a1ad64?w=400&h=250&fit=crop',
        instructor: 'Hans Müller',
        rating: 4.8,
        students: 7200,
        duration: '24 hours',
        level: 'Beginner',
        price: 'Free',
        modules: 10,
        certificate: true,
        whatYouLearn: [
          'German alphabet and pronunciation',
          'Basic grammar (cases, gender)',
          'Essential phrases for travel',
          'Numbers, time, and dates',
          'Reading simple texts',
          'Understanding native speakers'
        ],
        lessons: [
          {
            id: 1,
            title: 'German Alphabet and Sounds',
            duration: '14:30',
            videoUrl: 'https://www.youtube.com/embed/hxhqfE2wlE8',
            completed: false,
            description: 'Master the unique sounds of German, including ä, ö, ü, and ß.'
          }
        ],
        progress: 0,
        overview: '',
        requirements: []
      },
      {
        id: 12,
        title: 'French Essentials: Speak Like a Local',
        description: 'Learn French quickly with practical lessons focused on real-life communication.',
        thumbnail: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=250&fit=crop',
        instructor: 'Sophie Laurent',
        rating: 4.9,
        students: 8900,
        duration: '20 hours',
        level: 'Beginner',
        price: 'Free',
        modules: 9,
        certificate: true,
        whatYouLearn: [
          'French pronunciation and accents',
          'Greeting and small talk',
          'Ordering food and shopping',
          'Grammar basics (verbs, articles)',
          'Listening to native speakers',
          'Cultural etiquette in France'
        ],
        lessons: [
          {
            id: 1,
            title: 'Bonjour! French Greetings and Politeness',
            duration: '13:20',
            videoUrl: 'https://www.youtube.com/embed/Ke90Tje7VS0',
            completed: false,
            description: 'Learn how to greet people formally and informally in French.'
          }
        ],
        progress: 0,
        overview: '',
        requirements: []
      }
    ],
    exercises: [
      {
        id: 71,
        title: 'Build Your First English Paragraph',
        type: 'Writing Exercise',
        difficulty: 'Beginner',
        duration: '45 min',
        points: 120,
        completed: false
      }
    ],
    sharedNotes: []
  },
  {
    id: 'chemistry',
    title: 'Chemistry',
    icon: <FlaskConical size={24} />,
    courses: [
      {
        id: 13,
        title: 'Chemistry 101: Atoms, Molecules & Reactions',
        description: 'A clear and engaging introduction to chemistry for high school and college students.',
        thumbnail: 'https://images.unsplash.com/photo-1542678084-4884-84d9d78f3c59?w=400&h=250&fit=crop',
        instructor: 'Dr. Alan Patel',
        rating: 4.8,
        students: 11200,
        duration: '35 hours',
        level: 'Beginner to Intermediate',
        price: 'Free',
        modules: 16,
        certificate: true,
        whatYouLearn: [
          'Atomic structure and the periodic table',
          'Chemical bonding and molecules',
          'Balancing chemical equations',
          'Acids, bases, and pH',
          'Stoichiometry and reactions',
          'Lab safety and experiments'
        ],
        lessons: [
          {
            id: 1,
            title: 'GENERAL CHEMISTRY in 19 Minutes',
            duration: '19:00',
            videoUrl: 'https://www.youtube.com/embed/5iTOphGnCtg',
            completed: false,
            description: 'Quick overview of general chemistry concepts.'
          },
          {
            id: 2,
            title: 'Intro to Chemistry & What is Chemistry?',
            duration: '15:30',
            videoUrl: 'https://www.youtube.com/embed/pdyDmXtye2w',
            completed: false,
            description: 'Fundamental concepts of chemistry for beginners.'
          },
          {
            id: 3,
            title: 'Organic Chemistry – Basic Introduction',
            duration: '45:20',
            videoUrl: 'https://www.youtube.com/embed/B_ketdzJtY8',
            completed: false,
            description: 'Introduction to organic chemistry and its applications.'
          }
        ],
        reviews: [],
        progress: 0,
        overview: '',
        requirements: []
      }
    ],
    exercises: [
      {
        id: 81,
        title: 'Balance Chemical Equations',
        type: 'Practice Quiz',
        difficulty: 'Intermediate',
        duration: '40 min',
        points: 180,
        completed: false
      }
    ],
    sharedNotes: [
      {
        id: 41,
        title: 'Periodic Table Quick Reference',
        author: 'Michael Reed',
        uploadDate: '2024-12-13',
        profilePic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        course: 'Chemistry 101',
        likes: 310,
        downloads: 1500,
        views: 4200,
        fileType: 'PDF',
        size: '1.2 MB',
        preview: 'Color-coded periodic table with trends, groups, and key element info.'
      }
    ]
  }
];

function Courses() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);
  const [activeTab, setActiveTab] = useState<'courses' | 'exercises' | 'sharedNotes'>('courses');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [viewMode, setViewMode] = useState<'catalog' | 'course' | 'lesson'>('catalog');
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizResults, setQuizResults] = useState<{ correct: number; total: number } | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [shareModal, setShareModal] = useState(false);

  const currentSection = SECTIONS.find(sec => sec.id === activeSection);

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const getDifficultyColor = (difficulty: string): string => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return '#28a745';
      case 'intermediate': return '#ffc107';
      case 'advanced': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getLevelColor = (level: string): string => {
    if (level.includes('Beginner')) return '#28a745';
    if (level.includes('Intermediate')) return '#ffc107';
    if (level.includes('Advanced')) return '#dc3545';
    return '#6c757d';
  };

  const handleCourseClick = async (course: Course) => {
    setSelectedCourse(course);
    setViewMode('course');

    if (!auth.currentUser) return;

    const userId = auth.currentUser.uid;
    const courseId = course.id.toString();
    const progressRef = doc(db, 'users', userId, 'progress', courseId);
    const progressSnap = await getDoc(progressRef);

    if (progressSnap.exists()) {
      const data = progressSnap.data();
      const updatedLessons = course.lessons.map(lesson =>
        data.completedLessons.includes(lesson.id)
          ? { ...lesson, completed: true }
          : lesson
      );
      const completedCount = updatedLessons.filter(l => l.completed).length;
      const progress = Math.round((completedCount / updatedLessons.length) * 100);

      setSelectedCourse({
        ...course,
        lessons: updatedLessons,
        progress
      });
    }
  };

  const handleLessonClick = (lesson: Lesson) => {
    setCurrentLesson(lesson);
    setViewMode('lesson');
    setQuizOpen(false);
    setQuizSubmitted(false);
    setQuizResults(null);
    setQuizAnswers(Array(lesson.quiz?.questions.length || 0).fill(-1));
  };

  const handleBackToCourse = () => {
    setCurrentLesson(null);
    setViewMode('course');
  };

  const handleBackToCatalog = () => {
    setSelectedCourse(null);
    setCurrentLesson(null);
    setViewMode('catalog');
  };

  const markLessonComplete = async (lessonId: number) => {
    if (!selectedCourse || !auth.currentUser) return;

    const userId = auth.currentUser.uid;
    const courseId = selectedCourse.id.toString();

    const progressRef = doc(db, 'users', userId, 'progress', courseId);
    const progressSnap = await getDoc(progressRef);
    const data = progressSnap.exists() ? progressSnap.data() : { completedLessons: [] };

    const completedLessons = Array.from(new Set([...data.completedLessons, lessonId]));

    await setDoc(progressRef, {
      completedLessons,
      lastLesson: lessonId,
      updatedAt: new Date()
    }, { merge: true });

    const updatedLessons = selectedCourse.lessons.map(lesson =>
      lesson.id === lessonId ? { ...lesson, completed: true } : lesson
    );
    const completedCount = updatedLessons.filter(l => l.completed).length;
    const progress = Math.round((completedCount / updatedLessons.length) * 100);

    const updatedCourse = {
      ...selectedCourse,
      lessons: updatedLessons,
      progress
    };
    setSelectedCourse(updatedCourse);

    if (progress === 100 && selectedCourse.certificate) {
      setTimeout(() => setShowCertificate(true), 500);
    }
  };

  const openQuiz = () => {
    if (currentLesson?.quiz) {
      setQuizOpen(true);
      setQuizAnswers(Array(currentLesson.quiz.questions.length).fill(-1));
    }
  };

  const submitQuiz = () => {
    if (!currentLesson?.quiz) return;
    const correct = currentLesson.quiz.questions.reduce((acc, q, i) => acc + (quizAnswers[i] === q.correct ? 1 : 0), 0);
    setQuizResults({ correct, total: currentLesson.quiz!.questions.length });
    setQuizSubmitted(true);
    if (correct / currentLesson.quiz.questions.length >= 0.7) {
      markLessonComplete(currentLesson.id);
    }
  };

  const handleShare = () => {
    setShareModal(true);
    setTimeout(() => setShareModal(false), 3000);
  };

  const handleNoteLike = async (noteId: number) => {
    if (!auth.currentUser) return;
    const userId = auth.currentUser.uid;
    const noteRef = doc(db, 'users', userId, 'notes', noteId.toString());
    await updateDoc(noteRef, { liked: true });

    const updatedNotes = currentSection!.sharedNotes.map(note =>
      note.id === noteId ? { ...note, likes: note.likes + 1 } : note
    );
    // تحديث الـ state هنا
  };

  const handleNoteDownload = async (noteId: number) => {
    if (!auth.currentUser) return;
    const userId = auth.currentUser.uid;
    const noteRef = doc(db, 'users', userId, 'notes', noteId.toString());
    await updateDoc(noteRef, { downloaded: true });

    const updatedNotes = currentSection!.sharedNotes.map(note =>
      note.id === noteId ? { ...note, downloads: note.downloads + 1 } : note
    );
    // تحديث الـ state هنا
  };

  const CourseOverview = ({ course }: { course: Course }) => (
    <div className="min-h-screen" style={{
      backgroundColor: '#f8f7f4',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      color: '#333'
    }}>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#fff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={handleBackToCatalog} style={{
            padding: '0.5rem', border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#3a25ff'
          }}>
            <ChevronLeft size={24} />
          </button>
          <div style={{ height: '60px', width: '60px', backgroundColor: '#3a25ff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>EDU</div>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#3a25ff', fontWeight: '500', padding: '0.5rem 1rem', borderRadius: '6px', backgroundColor: '#f8f9ff'
        }}>
          <BookOpen size={20} /> Course Overview
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{
            padding: '0.6rem 1.2rem', borderRadius: '6px', border: '1px solid #3a25ff', backgroundColor: 'transparent', color: '#3a25ff', fontWeight: '500', cursor: 'pointer'
          }}>Log In</button>
          <button style={{
            padding: '0.6rem 1.2rem', borderRadius: '6px', border: '1px solid #3a25ff', backgroundColor: '#3a25ff', color: '#fff', fontWeight: '500', cursor: 'pointer'
          }}>Sign Up</button>
        </div>
      </nav>

      <div style={{
        background: 'linear-gradient(135deg, #3a25ff, #5a4bff)',
        padding: '3rem 2rem',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>{course.title}</h1>
              <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', opacity: 0.9 }}>{course.description}</p>
              <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Star fill="gold" color="gold" size={20} />
                  <span style={{ fontWeight: '600' }}>{course.rating}</span>
                  <span>({formatNumber(course.students)} students)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={20} />
                  <span>{course.duration}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={20} />
                  <span>{course.instructor}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Globe size={20} />
                  <span>{course.level}</span>
                </div>
              </div>
              <button style={{
                padding: '1rem 2rem', background: 'rgba(255, 255, 255, 0.2)', border: '2px solid white', color: 'white', borderRadius: '8px', fontSize: '1.1rem', fontWeight: '600', cursor: 'pointer', backdropFilter: 'blur(10px)'
              }}>Start Learning Now</button>
            </div>
            <div>
              <img src={course.thumbnail} alt={course.title} style={{
                width: '100%', height: '250px', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
              }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem'
      }}>
        <div>
          <div style={{
            backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginBottom: '2rem'
          }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1rem', color: '#2c3e50' }}>Course Overview</h2>
            <p style={{ lineHeight: '1.6', color: '#666', fontSize: '1.1rem' }}>{course.overview}</p>
          </div>

          <div style={{
            backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginBottom: '2rem'
          }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1rem', color: '#2c3e50' }}>What You'll Learn</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
              {course.whatYouLearn.map((item, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0' }}>
                  <CheckCircle size={20} color="#28a745" />
                  <span style={{ color: '#555' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {course.progress !== undefined && (
            <div style={{
              backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginBottom: '2rem'
            }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1rem', color: '#2c3e50' }}>Your Progress</h2>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555' }}>
                  <span>Progress: {course.progress}%</span>
                  <span>{course.lessons.filter(l => l.completed).length}/{course.lessons.length} lessons</span>
                </div>
                <div style={{ height: '12px', backgroundColor: '#e8e9ea', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ width: `${course.progress}%`, height: '100%', background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', transition: 'width 0.4s ease' }}></div>
                </div>
              </div>
              {course.progress === 100 && course.certificate && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', backgroundColor: '#d4edda', borderRadius: '8px', color: '#155724', marginTop: '1rem'
                }}>
                  <Award size={24} color="#28a745" />
                  <span style={{ fontWeight: '600' }}>🎉 Congratulations! You've earned a certificate.</span>
                </div>
              )}
            </div>
          )}

          {course.reviews && course.reviews.length > 0 && (
            <div style={{
              backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginBottom: '2rem'
            }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1rem', color: '#2c3e50' }}>Student Reviews</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {course.reviews.map((review, index) => (
                  <div key={index} style={{
                    display: 'flex', gap: '1rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px'
                  }}>
                    <img src={review.avatar} alt={review.student} style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <strong>{review.student}</strong>
                        <div style={{ display: 'flex' }}>
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} fill={i < review.rating ? "#ffc107" : "#e9ecef"} color="#ffc107" />
                          ))}
                        </div>
                        <span style={{ fontSize: '0.85rem', color: '#7f8c8d' }}>{review.date}</span>
                      </div>
                      <p style={{ color: '#555', lineHeight: '1.5' }}>{review.comment}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{
            backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
          }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1rem', color: '#2c3e50' }}>Course Curriculum ({course.lessons.length} lessons)</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {course.lessons.map((lesson, index) => (
                <div key={lesson.id} style={{
                  border: '1px solid #e8e9ea', borderRadius: '8px', padding: '1rem', cursor: 'pointer', transition: 'all 0.3s ease', backgroundColor: lesson.completed ? '#f8fff8' : '#fff'
                }} onClick={() => handleLessonClick(lesson)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{
                        width: '35px', height: '35px', borderRadius: '50%', background: lesson.completed ? '#28a745' : '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600', color: lesson.completed ? 'white' : '#666'
                      }}>
                        {lesson.completed ? <CheckCircle size={20} /> : index + 1}
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600', color: '#2c3e50' }}>{lesson.title}</h3>
                        <p style={{ margin: '0.25rem 0 0 0', color: '#7f8c8d', fontSize: '0.9rem' }}>{lesson.description}</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#7f8c8d' }}>
                        <FileVideo size={16} />
                        <span>{lesson.duration}</span>
                      </div>
                      <PlayCircle size={24} color="#3a25ff" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div style={{
            backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginBottom: '2rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: '700', color: '#28a745' }}>{course.price}</span>
              {course.originalPrice && <span style={{ fontSize: '1.2rem', color: '#bdc3c7', textDecoration: 'line-through' }}>{course.originalPrice}</span>}
            </div>
            <button style={{
              width: '100%', padding: '1rem', background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: '600', cursor: 'pointer', marginBottom: '1rem'
            }}>Enroll Now</button>
            <button onClick={handleShare} style={{
              width: '100%', padding: '0.75rem', background: '#f8f9fa', color: '#333', border: '1px solid #dee2e6', borderRadius: '8px', fontSize: '1rem', fontWeight: '500', cursor: 'pointer', marginBottom: '1rem'
            }}>Share Course</button>
            {shareModal && (
              <div style={{
                position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', backgroundColor: 'rgba(0,0,0,0.8)', color: 'white', padding: '1rem 2rem', borderRadius: '8px', zIndex: 2000, textAlign: 'center'
              }}>Link copied to clipboard!</div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: '#666' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Duration:</span>
                <span style={{ fontWeight: '600' }}>{course.duration}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Lessons:</span>
                <span style={{ fontWeight: '600' }}>{course.lessons.length}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Level:</span>
                <span style={{ fontWeight: '600' }}>{course.level}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Certificate:</span>
                <span style={{ fontWeight: '600', color: course.certificate ? '#28a745' : '#dc3545' }}>{course.certificate ? 'Yes' : 'No'}</span>
              </div>
            </div>
          </div>

          <div style={{
            backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
          }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '1rem', color: '#2c3e50' }}>Requirements</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {course.requirements.map((req, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#3a25ff' }}></div>
                  <span style={{ color: '#555' }}>{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showCertificate && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000
        }}>
          <div style={{
            backgroundColor: '#fff', padding: '2rem', borderRadius: '16px', maxWidth: '500px', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
          }}>
            <Award size={64} color="#28a745" style={{ marginBottom: '1rem' }} />
            <h2 style={{ color: '#2c3e50', marginBottom: '1rem' }}>🎉 Certificate of Completion</h2>
            <p style={{ color: '#555', marginBottom: '1.5rem' }}>Congratulations! You have successfully completed "{course.title}".</p>
            <button onClick={() => setShowCertificate(false)} style={{
              padding: '0.8rem 2rem', background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer'
            }}>Download Certificate</button>
          </div>
        </div>
      )}
    </div>
  );

  const LessonView = ({ lesson, course }: { lesson: Lesson, course: Course }) => (
    <div className="min-h-screen" style={{
      backgroundColor: '#000',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      color: '#fff'
    }}>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: 'rgba(0,0,0,0.9)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={handleBackToCourse} style={{
            padding: '0.5rem', border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#fff'
          }}>
            <ChevronLeft size={24} />
          </button>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>{course.title}</span>
            <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>{lesson.title}</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={() => markLessonComplete(lesson.id)} style={{
            padding: '0.6rem 1.2rem', background: lesson.completed ? '#28a745' : 'linear-gradient(135deg, #3a25ff, #5a4bff)', color: 'white', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem'
          }}>
            {lesson.completed ? <CheckCircle size={16} /> : <PlayCircle size={16} />}
            {lesson.completed ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </nav>

      <div style={{ width: '100%', height: '70vh', backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <iframe width="100%" height="100%" src={lesson.videoUrl} title={lesson.title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ maxWidth: '1200px' }} />
      </div>

      <div style={{ backgroundColor: '#f8f7f4', color: '#333', padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
          <div>
            <div style={{
              backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginBottom: '2rem'
            }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1rem', color: '#2c3e50' }}>{lesson.title}</h2>
              <p style={{ lineHeight: '1.6', color: '#666', fontSize: '1.1rem', marginBottom: '1.5rem' }}>{lesson.description}</p>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={20} color="#666" />
                  <span>Duration: {lesson.duration}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={20} color="#666" />
                  <span>Instructor: {course.instructor}</span>
                </div>
              </div>

              {lesson.quiz && !quizOpen && (
                <div style={{
                  marginTop: '2rem', padding: '1.5rem', backgroundColor: '#e3f2fd', borderRadius: '12px', border: '1px solid #bbdefb'
                }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1565c0', marginBottom: '1rem' }}>Quiz Available</h3>
                  <p style={{ color: '#555', marginBottom: '1rem' }}>Test your knowledge after watching this lesson.</p>
                  <button onClick={openQuiz} style={{
                    padding: '0.7rem 1.5rem', background: 'linear-gradient(135deg, #1976d2, #42a5f5)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer'
                  }}>Start Quiz</button>
                </div>
              )}

              {quizOpen && lesson.quiz && (
                <div style={{
                  marginTop: '2rem', padding: '2rem', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', border: '1px solid #e8e9ea'
                }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#2c3e50', marginBottom: '1.5rem' }}>Quiz: {lesson.title}</h3>
                  {lesson.quiz.questions.map((q, i) => (
                    <div key={i} style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                      <p style={{ fontWeight: '600', marginBottom: '1rem' }}>{i + 1}. {q.question}</p>
                      {q.options.map((opt, idx) => (
                        <label key={idx} style={{
                          display: 'block', padding: '0.5rem', margin: '0.25rem 0', backgroundColor: quizAnswers[i] === idx ? '#e3f2fd' : 'transparent', borderRadius: '6px', cursor: 'pointer'
                        }}>
                          <input type="radio" name={`q${i}`} value={idx} checked={quizAnswers[i] === idx} onChange={() => {
                            const newAnswers = [...quizAnswers]; newAnswers[i] = idx; setQuizAnswers(newAnswers);
                          }} style={{ marginRight: '0.5rem' }} />
                          {opt}
                        </label>
                      ))}
                    </div>
                  ))}
                  <button onClick={submitQuiz} disabled={quizSubmitted} style={{
                    padding: '0.8rem 2rem', background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer'
                  }}>
                    {quizSubmitted ? 'Submitted' : 'Submit Quiz'}
                  </button>
                  {quizSubmitted && quizResults && (
                    <div style={{
                      marginTop: '1.5rem', padding: '1rem', backgroundColor: quizResults.correct / quizResults.total >= 0.7 ? '#d4edda' : '#f8d7da', color: quizResults.correct / quizResults.total >= 0.7 ? '#155724' : '#721c24', borderRadius: '8px'
                    }}>
                      <strong>Result:</strong> {quizResults.correct}/{quizResults.total} correct.
                      {quizResults.correct / quizResults.total >= 0.7 ? (
                        <span> 🎉 Lesson marked as completed!</span>
                      ) : (
                        <span> ❌ Please review the lesson and try again.</span>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div>
            <div style={{
              backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
            }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '1rem', color: '#2c3e50' }}>Course Lessons</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {course.lessons.map((courseLesson, index) => (
                  <div key={courseLesson.id} style={{
                    padding: '0.75rem', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.3s ease',
                    backgroundColor: courseLesson.id === lesson.id ? '#e3f2fd' : courseLesson.completed ? '#f8fff8' : '#f8f9fa',
                    border: courseLesson.id === lesson.id ? '2px solid #3a25ff' : '1px solid #e8e9ea'
                  }} onClick={() => handleLessonClick(courseLesson)}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                          width: '25px', height: '25px', borderRadius: '50%', background: courseLesson.completed ? '#28a745' : courseLesson.id === lesson.id ? '#3a25ff' : '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: '600', color: 'white'
                        }}>
                          {courseLesson.completed ? <CheckCircle size={12} /> : index + 1}
                        </div>
                        <div>
                          <div style={{
                            fontSize: '0.9rem', fontWeight: courseLesson.id === lesson.id ? '600' : '500', color: courseLesson.id === lesson.id ? '#3a25ff' : '#2c3e50'
                          }}>{courseLesson.title}</div>
                          <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>{courseLesson.duration}</div>
                        </div>
                      </div>
                      {courseLesson.id === lesson.id && <PlayCircle size={20} color="#3a25ff" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (viewMode === 'course' && selectedCourse) {
    return <CourseOverview course={selectedCourse} />;
  }

  if (viewMode === 'lesson' && currentLesson && selectedCourse) {
    return <LessonView lesson={currentLesson} course={selectedCourse} />;
  }

  return (
    <div className="min-h-screen" style={{
      backgroundColor: '#f8f7f4',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      color: '#333'
    }}>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#fff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div>
          <div style={{ height: '60px', width: '60px', backgroundColor: '#3a25ff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>EDU</div>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', listStyle: 'none' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#3a25ff', fontWeight: '500', padding: '0.5rem 1rem', borderRadius: '6px', backgroundColor: '#f8f9ff'
          }}>
            <BookOpen size={20} /> Courses
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#555', fontWeight: '500', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer'
          }}>
            <Briefcase size={20} /> Jobs
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#555', fontWeight: '500', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer'
          }}>
            <MessageSquare size={20} /> Chatbot AI
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{
            padding: '0.6rem 1.2rem', borderRadius: '6px', border: '1px solid #3a25ff', backgroundColor: 'transparent', color: '#3a25ff', fontWeight: '500', cursor: 'pointer'
          }}>Log In</button>
          <button style={{
            padding: '0.6rem 1.2rem', borderRadius: '6px', border: '1px solid #3a25ff', backgroundColor: '#3a25ff', color: '#fff', fontWeight: '500', cursor: 'pointer'
          }}>Sign Up</button>
        </div>
      </nav>

      <main style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '90px', width: '100%', paddingLeft: '50px', minHeight: '70vh'
      }}>
        <div style={{ flex: 1, maxWidth: '500px', paddingRight: '150px' }}>
          <h1 style={{
            fontSize: '3.5rem', fontWeight: '700', lineHeight: '1.2', marginBottom: '20px', background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
            Your Modern Online School
          </h1>
          <p style={{
            fontSize: '1.1rem', color: '#6c757d', marginBottom: '40px', lineHeight: '1.6'
          }}>
            New School is an Aggregator Multimedia education Materials from around the world.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <button style={{
              padding: '15px 35px', borderRadius: '50px', border: 'none', background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', color: 'white', fontWeight: '600', cursor: 'pointer', transition: 'transform 0.3s ease'
            }}>
              Start Today
            </button>
            <button style={{
              padding: '15px 35px', borderRadius: '50px', border: '2px solid #dee2e6', backgroundColor: '#ffffff', color: '#343a40', fontWeight: '600', cursor: 'pointer'
            }}>
              Registration
            </button>
          </div>
        </div>
        <div style={{
          flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '600px'
        }}>
          <div style={{ position: 'absolute', width: '25px', height: '25px', background: 'linear-gradient(135deg, #ff7f50, #ff9a7a)', borderRadius: '50%', top: '20px', left: '50px' }}></div>
          <div style={{ position: 'absolute', width: '20px', height: '20px', background: 'linear-gradient(135deg, yellow, #ffeb3b)', borderRadius: '50%', top: '30px', right: '80px' }}></div>
          <div style={{ position: 'absolute', width: '20px', height: '20px', background: 'linear-gradient(135deg, #dc3545, #ff6b6b)', borderRadius: '50%', bottom: '120px', left: '-20px' }}></div>
          <div style={{ position: 'absolute', width: '50px', height: '50px', background: 'linear-gradient(135deg, #3a25ff, #4dabf7)', borderRadius: '50%', bottom: '50px', right: '50px', opacity: 0.8 }}></div>
          <div style={{ position: 'relative', width: '700px', height: '700px' }}>
            <div style={{ position: 'absolute', borderRadius: '999px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.15)', backgroundColor: 'yellow', width: '230px', height: '350px', top: '100px', left: '90px', zIndex: 2 }}>
              <img src="https://i.pinimg.com/736x/b7/e1/89/b7e1890a31f2565cadb80779c7386c2d.jpg" alt="Student 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', borderRadius: '999px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.15)', backgroundColor: '#e8dff5', width: '230px', height: '350px', top: '400px', left: '250px', zIndex: 3 }}>
              <img src=" https://i.pinimg.com/736x/3e/58/8d/3e588df028341b0e3962727a7e9f196c.jpg" alt="Student 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', borderRadius: '999px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.15)', backgroundColor: '#cce5ff', width: '230px', height: '350px', top: '100px', left: '400px', zIndex: 2 }}>
              <img src="https://i.pinimg.com/736x/e6/31/e0/e631e0915e5a6e48ab5fd5ccaa1ea241.jpg" alt="Student 3" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', borderRadius: '999px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.15)', backgroundColor: '#cce5ff', width: '230px', height: '350px', top: '400px', left: '-70px', zIndex: 2 }}>
              <img src=" https://i.pinimg.com/736x/60/a1/71/60a1719d559469dbb6bfa1b6d0890e5e.jpg" alt="Student 4" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </main>

      <main style={{
        padding: '4rem 2rem', background: 'linear-gradient(135deg, #f8f7f4 0%, #ffffff 100%)'
      }}>
        <h2 style={{
          textAlign: 'center', fontSize: '3rem', marginBottom: '0.5rem', background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
        }}>
          Our Categories
        </h2>
        <p style={{
          textAlign: 'center', color: '#666', marginBottom: '2rem', fontSize: '1.1rem'
        }}>
          Explore our wide range of categories to meet all your needs.
        </p>
        <nav style={{
          display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap'
        }}>
          {SECTIONS.map((sec) => (
            <button key={sec.id} style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', borderRadius: '50px', border: activeSection === sec.id ? '1px solid #3a25ff' : '1px solid #ddd', background: activeSection === sec.id ? 'linear-gradient(135deg, #3a25ff, #5a4bff)' : '#fff', color: activeSection === sec.id ? '#fff' : '#333', cursor: 'pointer', fontWeight: '500', transition: 'all 0.3s ease', boxShadow: activeSection === sec.id ? '0 4px 15px rgba(58, 37, 255, 0.3)' : 'none'
            }} onClick={() => setActiveSection(sec.id)}>
              <span style={{ fontSize: '1.1rem' }}>{sec.icon}</span> {sec.title}
            </button>
          ))}
        </nav>
        <div style={{
          backgroundColor: '#fff', padding: '2rem', borderRadius: '16px', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', border: '1px solid #e8e9ea'
        }}>
          {currentSection && (
            <>
              <div style={{
                display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', backgroundColor: '#f8f9fa', borderRadius: '12px', padding: '0.5rem', flexWrap: 'wrap'
              }}>
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', border: 'none', background: activeTab === 'courses' ? '#fff' : 'transparent', fontSize: '1rem', fontWeight: '600', color: activeTab === 'courses' ? '#3a25ff' : '#666', cursor: 'pointer', borderRadius: '8px', transition: 'all 0.3s ease', boxShadow: activeTab === 'courses' ? '0 2px 8px rgba(0,0,0,0.1)' : 'none'
                }} onClick={() => setActiveTab('courses')}>
                  <BookOpen size={20} /> Courses ({currentSection.courses.length})
                </button>
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', border: 'none', background: activeTab === 'exercises' ? '#fff' : 'transparent', fontSize: '1rem', fontWeight: '600', color: activeTab === 'exercises' ? '#3a25ff' : '#666', cursor: 'pointer', borderRadius: '8px', transition: 'all 0.3s ease', boxShadow: activeTab === 'exercises' ? '0 2px 8px rgba(0,0,0,0.1)' : 'none'
                }} onClick={() => setActiveTab('exercises')}>
                  <Award size={20} /> Exercises ({currentSection.exercises.length})
                </button>
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', border: 'none', background: activeTab === 'sharedNotes' ? '#fff' : 'transparent', fontSize: '1rem', fontWeight: '600', color: activeTab === 'sharedNotes' ? '#3a25ff' : '#666', cursor: 'pointer', borderRadius: '8px', transition: 'all 0.3s ease', boxShadow: activeTab === 'sharedNotes' ? '0 2px 8px rgba(0,0,0,0.1)' : 'none'
                }} onClick={() => setActiveTab('sharedNotes')}>
                  <Users size={20} /> Shared Notes ({currentSection.sharedNotes.length})
                </button>
              </div>
              <div>
                {activeTab === 'courses' && (
                  <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem'
                  }}>
                    {currentSection.courses.length > 0 ? (
                      currentSection.courses.map((course) => (
                        <div key={course.id} style={{
                          backgroundColor: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: 'all 0.4s ease', border: '1px solid #e8e9ea', position: 'relative', cursor: 'pointer'
                        }} className="course-card" onClick={() => handleCourseClick(course)}>
                          <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                            <img src={course.thumbnail} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} />
                            <div style={{
                              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(58, 37, 255, 0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'all 0.3s ease'
                            }} className="course-overlay">
                              <button style={{
                                background: 'rgba(255, 255, 255, 0.95)', border: 'none', borderRadius: '50%', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                              }}>
                                <Play size={24} fill="#3a25ff" color="#3a25ff" />
                              </button>
                            </div>
                            {course.certificate && (
                              <div style={{
                                position: 'absolute', top: '12px', right: '12px', background: 'linear-gradient(135deg, #28a745, #34ce57)', color: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500', boxShadow: '0 2px 8px rgba(40, 167, 69, 0.3)'
                              }}>
                                <Award size={16} /> Certificate
                              </div>
                            )}
                          </div>
                          <div style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '600', flex: 1, color: '#2c3e50', lineHeight: '1.4' }}>{course.title}</h3>
                              <div style={{
                                display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', marginLeft: '15px', backgroundColor: '#fff7e6', padding: '4px 8px', borderRadius: '12px'
                              }}>
                                <Star size={16} fill="#ffc107" color="#ffc107" />
                                <span style={{ fontWeight: '600', color: '#f39c12' }}>{course.rating}</span>
                                <span style={{ color: '#7f8c8d' }}>({formatNumber(course.students)})</span>
                              </div>
                            </div>
                            <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: '1.5' }}>{course.description}</p>
                            <div style={{ marginBottom: '1rem' }}>
                              <span style={{ color: '#95a5a6', fontSize: '0.85rem' }}>Instructor:</span>
                              <span style={{ fontWeight: '600', color: '#2c3e50', marginLeft: '5px' }}>{course.instructor}</span>
                            </div>
                            <div style={{
                              display: 'flex', gap: '18px', marginBottom: '1rem', flexWrap: 'wrap'
                            }}>
                              <div style={{
                                display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#7f8c8d', backgroundColor: '#f8f9fa', padding: '4px 8px', borderRadius: '8px'
                              }}>
                                <Clock size={14} /> <span>{course.duration}</span>
                              </div>
                              <div style={{
                                display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#7f8c8d', backgroundColor: '#f8f9fa', padding: '4px 8px', borderRadius: '8px'
                              }}>
                                <BookOpen size={14} /> <span>{course.lessons.length} lessons</span>
                              </div>
                              <div style={{
                                display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#7f8c8d', backgroundColor: '#f8f9fa', padding: '4px 8px', borderRadius: '8px'
                              }}>
                                <Users size={14} /> <span>{formatNumber(course.students)} students</span>
                              </div>
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                              <span style={{
                                display: 'inline-block', padding: '4px 12px', borderRadius: '15px', fontSize: '0.75rem', fontWeight: '600', color: 'white', backgroundColor: getLevelColor(course.level)
                              }}>
                                {course.level}
                              </span>
                            </div>
                            <div style={{
                              display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #ecf0f1', paddingTop: '1rem'
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '1.4rem', fontWeight: '700', color: '#27ae60' }}>{course.price}</span>
                                {course.originalPrice && <span style={{ fontSize: '1rem', color: '#bdc3c7', textDecoration: 'line-through' }}>{course.originalPrice}</span>}
                              </div>
                              <button style={{
                                padding: '0.7rem 1.5rem', background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease'
                              }}>
                                View Course
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={{
                        textAlign: 'center', padding: '4rem 2rem', color: '#7f8c8d', background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)', borderRadius: '12px', border: '2px dashed #dee2e6', gridColumn: '1 / -1'
                      }}>
                        <BookOpen size={48} color="#ccc" />
                        <h3 style={{ margin: '1.5rem 0 0.75rem 0', color: '#495057', fontSize: '1.3rem' }}>No courses available</h3>
                        <p style={{ marginBottom: '2rem', fontSize: '1rem', lineHeight: '1.5' }}>Check back soon for new courses in this category.</p>
                      </div>
                    )}
                  </div>
                )}
                {activeTab === 'exercises' && (
                  <div style={{
                    display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem'
                  }}>
                    {currentSection.exercises.length > 0 ? (
                      currentSection.exercises.map((exercise) => (
                        <div key={exercise.id} style={{
                          backgroundColor: '#fff', border: '1px solid #e8e9ea', borderLeft: '4px solid #3a25ff', borderRadius: '16px', padding: '1.5rem', transition: 'all 0.3s ease', background: 'linear-gradient(90deg, #fff 0%, #f8f9ff 100%)', display: 'flex', alignItems: 'center', gap: '1.5rem'
                        }} className="exercise-card">
                          <div style={{
                            width: '45px', height: '45px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: exercise.completed ? 'linear-gradient(135deg, #d4edda, #c3e6cb)' : 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
                            boxShadow: exercise.completed ? '0 2px 8px rgba(40, 167, 69, 0.2)' : '0 2px 8px rgba(0, 0, 0, 0.1)'
                          }}>
                            {exercise.completed ? <Award size={20} color="#28a745" /> : <Play size={20} color="#6c757d" />}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600', color: '#2c3e50' }}>{exercise.title}</h3>
                              <span style={{
                                padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600', color: 'white', textTransform: 'uppercase', letterSpacing: '0.5px', backgroundColor: getDifficultyColor(exercise.difficulty)
                              }}>
                                {exercise.difficulty}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ color: '#7f8c8d', fontSize: '0.9rem', fontWeight: '500' }}>{exercise.type}</span>
                              <div style={{ display: 'flex', gap: '20px' }}>
                                <div style={{
                                  display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#7f8c8d', backgroundColor: '#f1f3f4', padding: '4px 8px', borderRadius: '8px'
                                }}>
                                  <Clock size={14} /> {exercise.duration}
                                </div>
                                <div style={{
                                  display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#7f8c8d', backgroundColor: '#f1f3f4', padding: '4px 8px', borderRadius: '8px'
                                }}>
                                  <Award size={14} /> {exercise.points} pts
                                </div>
                              </div>
                            </div>
                          </div>
                          <button style={{
                            padding: '0.6rem 1.2rem', border: exercise.completed ? 'none' : '2px solid #3a25ff', color: exercise.completed ? 'white' : '#3a25ff', background: exercise.completed ? 'linear-gradient(135deg, #28a745, #34ce57)' : 'transparent', borderRadius: '8px', cursor: exercise.completed ? 'default' : 'pointer', fontWeight: '600', transition: 'all 0.3s ease', minWidth: '120px'
                          }}>
                            {exercise.completed ? 'Completed' : 'Start Now'}
                          </button>
                        </div>
                      ))
                    ) : (
                      <div style={{
                        textAlign: 'center', padding: '4rem 2rem', color: '#7f8c8d', background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)', borderRadius: '12px', border: '2px dashed #dee2e6'
                      }}>
                        <Award size={48} color="#ccc" />
                        <h3 style={{ margin: '1.5rem 0 0.75rem 0', color: '#495057', fontSize: '1.3rem' }}>No exercises available</h3>
                        <p style={{ marginBottom: '2rem', fontSize: '1rem', lineHeight: '1.5' }}>Check back soon for new exercises in this category.</p>
                      </div>
                    )}
                  </div>
                )}
                {activeTab === 'sharedNotes' && (
                  <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem'
                  }}>
                    {currentSection.sharedNotes.length > 0 ? (
                      currentSection.sharedNotes.map((note) => (
                        <div key={note.id} style={{
                          border: '1px solid #e8e9ea', borderRadius: '16px', transition: 'all 0.4s ease', background: 'linear-gradient(135deg, #fff 0%, #f8f9ff 100%)', position: 'relative', overflow: 'hidden', padding: '1.5rem'
                        }} className="note-card">
                          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #3a25ff, #5a4bff, #7b6bff)' }}></div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                            <img src={note.profilePic} alt={note.author} style={{ width: '55px', height: '55px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #e8e9ea' }} />
                            <div style={{
                              background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', color: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600', boxShadow: '0 2px 8px rgba(58, 37, 255, 0.2)'
                            }}>
                              <FileText size={16} /> {note.fileType}
                            </div>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: '600', color: '#2c3e50', flex: 1, lineHeight: '1.4' }}>{note.title}</h3>
                            <div style={{
                              display: 'flex', gap: '15px', backgroundColor: '#f8f9fa', padding: '6px 12px', borderRadius: '12px'
                            }}>
                              <div style={{
                                display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#7f8c8d', fontWeight: '500'
                              }}>
                                <ThumbsUp size={14} /> {formatNumber(note.likes)}
                              </div>
                              <div style={{
                                display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#7f8c8d', fontWeight: '500'
                              }}>
                                <Download size={14} /> {formatNumber(note.downloads)}
                              </div>
                              <div style={{
                                display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#7f8c8d', fontWeight: '500'
                              }}>
                                <Eye size={14} /> {formatNumber(note.views)}
                              </div>
                            </div>
                          </div>
                          <p style={{
                            color: '#7f8c8d', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.25rem', backgroundColor: '#f8f9fa', padding: '1rem', borderRadius: '8px', borderLeft: '3px solid #3a25ff'
                          }}>{note.preview}</p>
                          <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #ecf0f1'
                          }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                              <span style={{ fontWeight: '600', color: '#2c3e50', fontSize: '0.9rem' }}>by {note.author}</span>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#7f8c8d' }}>
                                <Calendar size={14} /> {note.uploadDate}
                              </div>
                            </div>
                            <div style={{
                              display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#7f8c8d', backgroundColor: '#f1f3f4', padding: '4px 8px', borderRadius: '8px'
                            }}>
                              <FileText size={14} /> {note.size}
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                            <button style={{
                              padding: '0.6rem 1.2rem', border: '1px solid #3a25ff', background: 'transparent', color: '#3a25ff', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', transition: 'all 0.3s ease'
                            }}>
                              Preview
                            </button>
                            <button onClick={() => handleNoteDownload(note.id)} style={{
                              padding: '0.6rem 1.2rem', background: 'linear-gradient(135deg, #3a25ff, #5a4bff)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.3s ease'
                            }}>
                              Download
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={{
                        textAlign: 'center', padding: '4rem 2rem', color: '#7f8c8d', background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)', borderRadius: '12px', border: '2px dashed #dee2e6', gridColumn: '1 / -1'
                      }}>
                        <Users size={48} color="#ccc" />
                        <h3 style={{ margin: '1.5rem 0 0.75rem 0', color: '#495057', fontSize: '1.3rem' }}>No shared notes available</h3>
                        <p style={{ marginBottom: '2rem', fontSize: '1rem', lineHeight: '1.5' }}>Check back soon for notes shared by the community.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>
      <style>{`
        .course-card:hover { transform: translateY(-8px); box-shadow: 0 12px 28px rgba(0,0,0,0.15) !important; }
        .course-card:hover .course-overlay { opacity: 1 !important; }
        .course-card:hover img { transform: scale(1.05); }
        .exercise-card:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(0,0,0,0.12) !important; }
        .note-card:hover { transform: translateY(-6px); box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important; }
      `}</style>
    </div>
  );
}

export default Courses;