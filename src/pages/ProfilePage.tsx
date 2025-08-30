
// tab3n al code da bardo msh clean l2n ana 7ta css m3ah  f awel kont 7tah .css f katbtw hena 3lshan tab2i t8ery design bra7tkk
import { useState, useEffect } from 'react';
import {
  User, Briefcase, GraduationCap, Camera, Edit3, Download, Share2, Plus,
  CheckCircle, Clock, X, Target, Award, Users, Calendar, ExternalLink,
  Mail, MapPin, Phone, TrendingUp, Star, BookOpen, Save, AlertCircle,
  Eye, Heart, MessageCircle, Settings, Shield, Bell, Filter, Search,
  Grid, List, BarChart3, PieChart, FileText, Upload, Link2, Copy
} from 'lucide-react';
import { auth, db } from '../firebase/firebaseConfig';
import { collection, doc, getDoc, getDocs, query, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';



// Interfaces
interface UserData {
  skills: string[];
  uid: string;
  displayName: string;
  email: string;
  phone?: string;
  location?: string;
  photoURL?: string | null;
  bio?: string;
  company?: string;
  appliedJobs?: number;
  connections?: number;
  coursesEnrolled?: number;
  cvUploaded?: boolean;
  createdAt?: any;
}

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  tech: string;
  type: string;
  remote: string;
  timestamp: any;
}

interface Application {
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  coverLetter: string;
  cvFileBase64: string;
  cvFileName: string;
  appliedAt: any;
}


const formatDate = (date: any) => {
  if (!date) return '';
  const d = date.toDate ? date.toDate() : new Date(date);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};


const LoadingSpinner = () => (
  <div style={styles.loadingContainer}>
    <div style={styles.spinnerWrapper}>
      <div style={styles.spinner}></div>
      <div style={styles.spinnerInner}></div>
    </div>
    <p style={styles.loadingText}>Loading your profile...</p>
  </div>
);


const StatCard = ({ icon, title, value, change, color }: any) => (
  <div style={{ ...styles.statCard, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)' }}>
    <div style={styles.statContent}>
      <h3 style={styles.statTitle}>{title}</h3>
      <p style={styles.statValue}>{value.toLocaleString()}</p>
      {change && (
        <div style={styles.change}>
          <TrendingUp size={14} style={{ color: '#10b981' }} />
          <span style={styles.changeText}>+{change}%</span>
        </div>
      )}
    </div>
    <div style={{ ...styles.iconBox, background: color || '#3b82f6' }}>
      {icon}
    </div>
  </div>
);


const SkillTag = ({ skill, level, onRemove, isEditing }: any) => (
  <div style={styles.skillTagWrapper}>
    <span style={{
      ...styles.skillTag,
      background: level === 'Expert' ? 'linear-gradient(90deg, #f59e0b, #d97706)' :
                  level === 'Advanced' ? 'linear-gradient(90deg, #10b981, #059669)' :
                  level === 'Intermediate' ? 'linear-gradient(90deg, #3b82f6, #2563eb)' :
                  'linear-gradient(90deg, #6b7280, #4b5563)'
    }}>
      {skill}
      <span style={styles.skillLevel}>{level}</span>
      {isEditing && onRemove && (
        <button onClick={(e) => { e.stopPropagation(); onRemove(); }} style={styles.removeBtn}>
          <X size={12} />
        </button>
      )}
    </span>
  </div>
);


const Modal = ({ isOpen, onClose, title, children, size = 'md' }: any) => {
  if (!isOpen) return null;
  return (
    <div style={styles.modalOverlay}>
      <div style={{
        ...styles.modal,
        width: size === 'lg' ? '90%' : size === 'sm' ? '60%' : '75%',
        maxWidth: size === 'lg' ? 800 : size === 'sm' ? 400 : 600
      }}>
        <div style={styles.modalHeader}>
          <h3 style={styles.modalTitle}>{title}</h3>
          <button onClick={onClose} style={styles.closeBtn}>
            <X size={24} />
          </button>
        </div>
        <div style={styles.modalBody}>
          {children}
        </div>
      </div>
    </div>
  );
};


const ProfileStrengthIndicator = ({ strength }: { strength: number }) => (
  <div style={styles.strengthContainer}>
    <div style={styles.strengthHeader}>
      <span style={styles.strengthLabel}>Profile Strength</span>
      <span style={styles.strengthValue}>{strength}%</span>
    </div>
    <div style={styles.strengthBar}>
      <div 
        style={{
          ...styles.strengthFill,
          width: `${strength}%`,
          background: strength >= 80 ? '#10b981' : strength >= 60 ? '#f59e0b' : '#ef4444'
        }}
      ></div>
    </div>
    <p style={styles.strengthTip}>
      {strength < 60 ? 'Add more skills and experience to improve your profile' :
       strength < 80 ? 'Great! Add certifications to reach 100%' :
       'Excellent profile! You\'re all set'}
    </p>
  </div>
);


function ProfilePage() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<UserData>>({});
  const [showAddSkillModal, setShowAddSkillModal] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [skillLevel, setSkillLevel] = useState('Beginner');

 
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userRef = doc(db, 'users', user.uid);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            setUserData({ ...userSnap.data(), uid: user.uid } as UserData);
            setEditData({ ...userSnap.data() });
          } else {
            setError("User not found");
          }
        } catch (err) {
          setError("Failed to load profile");
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

 
  const handleSave = async () => {
    if (!userData || !editData) return;
    try {
      const userRef = doc(db, 'users', userData.uid);
      await updateDoc(userRef, editData as any);
      setUserData({ ...userData, ...editData });
      setIsEditing(false);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to save changes');
    }
  };


  const handleImageUpload = async (file: File) => {
   
    const reader = new FileReader();
    reader.onload = () => {
      setUserData(prev => prev ? { ...prev, photoURL: reader.result as string } : null);
      setShowUploadModal(false);
      setSuccess('Profile picture updated!');
      setTimeout(() => setSuccess(null), 3000);
    };
    reader.readAsDataURL(file);
  };

 
  const handleAddSkill = () => {
    if (!userData || !newSkill.trim()) return;
    const updatedSkills = [...(userData.skills || []), newSkill.trim()];
    setUserData({ ...userData, skills: updatedSkills });
    setNewSkill('');
    setShowAddSkillModal(false);
    setSuccess('Skill added successfully!');
    setTimeout(() => setSuccess(null), 3000);
  };

  
  const handleRemoveSkill = (skill: string) => {
    const updatedSkills = userData?.skills?.filter(s => s !== skill) || [];
    setUserData({ ...userData!, skills: updatedSkills });
    setSuccess('Skill removed!');
    setTimeout(() => setSuccess(null), 3000);
  };

  
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setSuccess('Profile link copied to clipboard!');
    setTimeout(() => setSuccess(null), 3000);
    setShowShareModal(false);
  };

  
  const [appliedJobsList, setAppliedJobsList] = useState<Job[]>([]);
  useEffect(() => {
    if (!userData) return;
    const fetchJobs = async () => {
      const q = query(collection(db, 'jobs'));
      const snapshot = await getDocs(q);
      const jobs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Job[];
      setAppliedJobsList(jobs);
    };
    fetchJobs();
  }, [userData]);

  if (loading) return <LoadingSpinner />;
  if (!userData) return <div style={styles.center}>Please log in to view profile</div>;

  return (
    <div style={styles.container}>
      
      {success && (
        <div style={{ ...styles.alert, background: '#10b981' }}>
          <CheckCircle size={16} /> {success}
        </div>
      )}
      {error && (
        <div style={{ ...styles.alert, background: '#ef4444' }}>
          <AlertCircle size={16} /> {error}
        </div>
      )}

      
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.profileHeader}>
            <div style={styles.profileImageWrapper}>
              <img
                src={userData.photoURL || 'https://via.placeholder.com/150'}
                alt="Profile"
                style={styles.profileImage}
              />
              <button onClick={() => setShowUploadModal(true)} style={styles.cameraBtn}>
                <Camera size={16} />
              </button>
            </div>
            <div style={styles.profileInfo}>
              <div style={styles.nameSection}>
                <h1 style={styles.name}>{userData.displayName}</h1>
                <p style={styles.title}>{userData.company}</p>
                <div style={styles.stats}>
                  <span><MapPin size={14} /> {userData.location}</span>
                  <span><Users size={14} /> {userData.connections} connections</span>
                  <span><Eye size={14} /> {userData.appliedJobs} applications</span>
                </div>
                <ProfileStrengthIndicator strength={userData.appliedJobs ? Math.min(100, userData.appliedJobs * 5) : 0} />
              </div>
            </div>
            <div style={styles.actions}>
              <div style={styles.primaryActions}>
                {isEditing ? (
                  <>
                    <button onClick={handleSave} style={styles.saveBtn}>
                      <Save size={16} /> Save Changes
                    </button>
                    <button onClick={() => setIsEditing(false)} style={styles.cancelBtn}>
                      <X size={16} /> Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => setIsEditing(true)} style={styles.editBtn}>
                      <Edit3 size={16} /> Edit Profile
                    </button>
                    <button onClick={() => setShowShareModal(true)} style={styles.shareBtn}>
                      <Share2 size={16} /> Share
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

     
      <div style={styles.main}>
        {/* Stats */}
        <div style={styles.statsGrid}>
          <StatCard
            icon={<Briefcase size={32} color="white" />}
            title="Applications"
            value={userData.appliedJobs || 0}
            change="25"
            color="linear-gradient(135deg, #3b82f6, #1e40af)"
          />
          <StatCard
            icon={<GraduationCap size={32} color="white" />}
            title="Courses Enrolled"
            value={userData.coursesEnrolled || 0}
            change="12"
            color="linear-gradient(135deg, #10b981, #047857)"
          />
          <StatCard
            icon={<CheckCircle size={32} color="white" />}
            title="CV Uploaded"
            value={userData.cvUploaded ? 1 : 0}
            change="100"
            color="linear-gradient(135deg, #8b5cf6, #7c3aed)"
          />
        </div>

        
        <div style={styles.tabsContainer}>
          <div style={styles.tabs}>
            {[
              { key: 'overview', label: 'Overview', icon: <User size={16} /> },
              { key: 'jobs', label: 'Jobs', icon: <Briefcase size={16} /> },
              { key: 'skills', label: 'Skills', icon: <Award size={16} /> },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  ...styles.tab,
                  background: activeTab === tab.key ? 'linear-gradient(135deg, #3b82f6, #1e40af)' : 'white',
                  color: activeTab === tab.key ? 'white' : '#475569',
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        
        <div style={styles.tabContent}>
          {activeTab === 'overview' && (
            <div style={styles.overviewGrid}>
              <div style={styles.overviewLeft}>
                <div style={styles.contactSection}>
                  <h2 style={styles.sectionTitle}>Contact Information</h2>
                  <div style={styles.contactGrid}>
                    <div style={styles.contactItem}>
                      <Mail size={20} style={{ color: '#3b82f6' }} />
                      <div>
                        <span style={styles.contactLabel}>Email</span>
                        <span style={styles.contactValue}>{userData.email}</span>
                      </div>
                    </div>
                    <div style={styles.contactItem}>
                      <Phone size={20} style={{ color: '#10b981' }} />
                      <div>
                        <span style={styles.contactLabel}>Phone</span>
                        <span style={styles.contactValue}>{userData.phone || 'Not available'}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={styles.bioSection}>
                  <h3 style={styles.sectionTitle}>About Me</h3>
                  {isEditing ? (
                    <textarea
                      value={editData.bio || ''}
                      onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                      style={styles.textarea}
                      placeholder="Tell us about yourself..."
                    />
                  ) : (
                    <p style={styles.bioText}>{userData.bio || 'No bio added yet.'}</p>
                  )}
                </div>
              </div>
              <div style={styles.overviewRight}>
                <div style={styles.quickStats}>
                  <h3 style={styles.sectionTitle}>Quick Stats</h3>
                  <div style={styles.quickStatsGrid}>
                    <div style={styles.quickStat}>
                      <BarChart3 size={24} color="#3b82f6" />
                      <div>
                        <p style={styles.quickStatValue}>{userData.appliedJobs || 0}</p>
                        <p style={styles.quickStatLabel}>Applications</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'jobs' && (
            <div>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Job Applications</h2>
                <p style={styles.sectionSubtitle}>Track your career opportunities</p>
              </div>
              {appliedJobsList.length > 0 ? (
                <div style={styles.jobsGrid}>
                  {appliedJobsList.map((job, i) => (
                    <div key={i} style={styles.jobCard}>
                      <div style={styles.jobHeader}>
                        <div style={styles.jobInfo}>
                          <h3 style={styles.jobTitle}>{job.title}</h3>
                          <p style={styles.jobCompany}>{job.company}</p>
                          <p style={styles.jobLocation}>
                            <MapPin size={14} /> {job.location}
                          </p>
                        </div>
                        <div style={styles.jobMeta}>
                          <span style={styles.jobSalary}>{job.salary}</span>
                          <span style={styles.jobType}>{job.type}</span>
                        </div>
                      </div>
                      <div style={styles.jobFooter}>
                        <span style={styles.jobStatus}>Applied</span>
                        <span style={styles.jobDate}>Applied {formatDate(job.timestamp)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={styles.emptyState}>
                  <Briefcase size={48} color="#d1d5db" />
                  <h3 style={styles.emptyTitle}>No jobs found</h3>
                </div>
              )}
            </div>
          )}

          {activeTab === 'skills' && (
            <div>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Skills & Expertise</h2>
                <p style={styles.sectionSubtitle}>Showcase your technical abilities</p>
                <button
                  onClick={() => setShowAddSkillModal(true)}
                  style={styles.addBtn}
                >
                  <Plus size={16} /> Add Skill
                </button>
              </div>
              <div style={styles.skillsGrid}>
                <div style={styles.skillsContainer}>
                  {userData.skills?.map((skill, i) => (
                    <SkillTag
                      key={i}
                      skill={skill}
                      level={['Beginner', 'Intermediate', 'Advanced', 'Expert'][Math.floor(Math.random() * 4)]}
                      onRemove={() => handleRemoveSkill(skill)}
                      isEditing={isEditing}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      
      <Modal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title="Update Profile Picture"
      >
        <div style={styles.uploadArea}>
          <div style={styles.uploadIcon}>
            <Upload size={48} color="#3b82f6" />
          </div>
          <p style={styles.uploadText}>Choose a new profile picture</p>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImageUpload(file);
            }}
            style={styles.fileInput}
          />
        </div>
      </Modal>

      <Modal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        title="Share Profile"
      >
        <div style={styles.shareContent}>
          <p style={styles.shareText}>Share your profile with others</p>
          <div style={styles.shareUrl}>
            <input
              type="text"
              value={window.location.href}
              readOnly
              style={styles.shareInput}
            />
            <button onClick={handleShare} style={styles.copyBtn}>
              <Copy size={16} /> Copy
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={showAddSkillModal}
        onClose={() => setShowAddSkillModal(false)}
        title="Add New Skill"
      >
        <div style={styles.addSkillForm}>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>Skill Name</label>
            <input
              type="text"
              placeholder="e.g., React, Python"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              style={styles.formInput}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>Proficiency Level</label>
            <select 
              value={skillLevel} 
              onChange={(e) => setSkillLevel(e.target.value)}
              style={styles.formSelect}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
          <div style={styles.modalActions}>
            <button onClick={() => setShowAddSkillModal(false)} style={styles.cancelBtn}>
              Cancel
            </button>
            <button onClick={handleAddSkill} style={styles.saveBtn}>
              <Plus size={16} /> Add Skill
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default ProfilePage;

// Styles
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    fontFamily: "'Inter', sans-serif",
    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 30%, #bae6fd 70%, #7dd3fc 100%)',
    minHeight: '100vh',
    position: 'relative'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)'
  },
  spinnerWrapper: {
    position: 'relative',
    width: 60,
    height: 60
  },
  spinner: {
    width: 60,
    height: 60,
    border: '4px solid #e5e7eb',
    borderTop: '4px solid #3b82f6',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    position: 'absolute'
  },
  spinnerInner: {
    width: 40,
    height: 40,
    border: '3px solid transparent',
    borderTop: '3px solid #10b981',
    borderRadius: '50%',
    animation: 'spin 1.5s linear infinite reverse',
    position: 'absolute',
    top: 10,
    left: 10
  },
  loadingText: {
    marginTop: 80,
    color: '#4b5563',
    fontWeight: 600,
    fontSize: 18
  },
  center: {
    textAlign: 'center',
    padding: 60,
    color: '#6b7280',
    fontSize: 18,
    fontWeight: 500
  },
  alert: {
    position: 'fixed',
    top: 20,
    right: 20,
    padding: '16px 24px',
    color: 'white',
    borderRadius: 12,
    zIndex: 1000,
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.25)',
  },
  hero: {
    background: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 30%, #172554 70%, #0f172a 100%)',
    color: 'white',
    padding: '60px 20px',
    borderRadius: '0 0 40px 40px',
    position: 'relative',
    overflow: 'hidden'
  },
  heroContent: {
    maxWidth: 1400,
    margin: '0 auto',
    position: 'relative',
    zIndex: 2
  },
  profileHeader: {
    display: 'flex',
    gap: 40,
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  },
  profileImageWrapper: {
    position: 'relative',
    flexShrink: 0
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '5px solid white',
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
    transition: 'transform 0.3s ease'
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
    color: 'white',
    width: 40,
    height: 40,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '3px solid white',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
  },
  profileInfo: {
    flex: 1,
    minWidth: 300
  },
  nameSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8
  },
  name: {
    fontSize: 36,
    fontWeight: 800,
    margin: 0,
    background: 'linear-gradient(135deg, #ffffff, #e2e8f0)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent'
  },
  title: {
    fontSize: 20,
    opacity: 0.95,
    margin: '8px 0',
    fontWeight: 600
  },
  stats: {
    display: 'flex',
    gap: 24,
    marginBottom: 20,
    fontSize: 14,
    flexWrap: 'wrap'
  },
  strengthContainer: {
    background: 'rgba(255,255,255,0.1)',
    padding: 16,
    borderRadius: 12,
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)'
  },
  strengthHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  strengthLabel: {
    fontSize: 14,
    opacity: 0.9
  },
  strengthValue: {
    fontSize: 18,
    fontWeight: 700
  },
  strengthBar: {
    height: 8,
    background: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8
  },
  strengthFill: {
    height: '100%',
    borderRadius: 4,
    transition: 'width 0.5s ease'
  },
  strengthTip: {
    fontSize: 12,
    opacity: 0.8,
    margin: 0
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    alignItems: 'flex-end'
  },
  primaryActions: {
    display: 'flex',
    gap: 12
  },
  editBtn: {
    padding: '12px 24px',
    background: 'white',
    color: '#1e40af',
    border: 'none',
    borderRadius: 12,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 14,
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
  },
  shareBtn: {
    padding: '12px 24px',
    background: 'rgba(255,255,255,0.1)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: 12,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 14,
    backdropFilter: 'blur(10px)',
    transition: 'all 0.2s ease'
  },
  saveBtn: {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #10b981, #059669)',
    color: 'white',
    border: 'none',
    borderRadius: 12,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 14,
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
  },
  cancelBtn: {
    padding: '12px 24px',
    background: '#6b7280',
    color: 'white',
    border: 'none',
    borderRadius: 12,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 14,
    transition: 'all 0.2s ease'
  },
  main: {
    maxWidth: 1400,
    margin: '0 auto',
    padding: '60px 20px'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 24,
    marginBottom: 60
  },
  statCard: {
    background: 'white',
    borderRadius: 20,
    padding: 28,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    border: '1px solid #f1f5f9'
  },
  statContent: {
    flex: 1
  },
  statHeader: {
    marginBottom: 12
  },
  statTitle: {
    fontSize: 13,
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    margin: 0,
    fontWeight: 600
  },
  statValue: {
    fontSize: 32,
    fontWeight: 800,
    color: '#0f172a',
    margin: '0 0 8px 0',
    lineHeight: 1
  },
  change: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 13
  },
  changeText: {
    color: '#10b981',
    fontWeight: 600
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
    boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)'
  },
  tabsContainer: {
    marginBottom: 32
  },
  tabs: {
    display: 'flex',
    gap: 8,
    marginBottom: 20,
    flexWrap: 'wrap',
    borderBottom: '2px solid #f1f5f9',
    paddingBottom: 20
  },
  tab: {
    padding: '12px 24px',
    background: 'white',
    color: '#475569',
    border: 'none',
    borderRadius: '12px 12px 0 0',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  tabContent: {
    marginTop: 20
  },
  overviewGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 40
  },
  overviewLeft: {
    flex: 1
  },
  contactSection: {
    marginBottom: 32
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: 20
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12
  },
  contactLabel: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: 500
  },
  contactValue: {
    fontSize: 16,
    color: '#0f172a',
    fontWeight: 600
  },
  bioSection: {
    marginBottom: 32
  },
  textarea: {
    width: '100%',
    padding: 16,
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    fontSize: 16,
    resize: 'vertical',
    minHeight: 100
  },
  bioText: {
    fontSize: 16,
    lineHeight: 1.6
  },
  overviewRight: {
    flex: 1
  },
  quickStats: {
    marginBottom: 32
  },
  quickStatsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 20
  },
  quickStat: {
    display: 'flex',
    alignItems: 'center',
    gap: 12
  },
  quickStatValue: {
    fontSize: 24,
    fontWeight: 700,
    color: '#0f172a'
  },
  quickStatLabel: {
    fontSize: 14,
    color: '#64748b'
  },
  recentActivity: {
    marginBottom: 32
  },
  activityList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  activityItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 50,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f1f5f9'
  },
  activityText: {
    fontSize: 14,
    fontWeight: 600,
    color: '#0f172a'
  },
  activityTime: {
    fontSize: 12,
    color: '#64748b'
  },
  sectionHeader: {
    marginBottom: 32
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 700,
    margin: 0,
    color: '#0f172a'
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#64748b',
    margin: '8px 0 0 0'
  },
  addBtn: {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
    color: 'white',
    border: 'none',
    borderRadius: 12,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 14,
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
  },
  jobsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 20
  },
  jobCard: {
    background: 'white',
    borderRadius: 12,
    padding: 20,
    border: '1px solid #f1f5f9',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  jobHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  jobInfo: {
    flex: 1
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: 700,
    margin: 0,
    color: '#0f172a'
  },
  jobCompany: {
    fontSize: 14,
    color: '#64748b',
    margin: '4px 0 0 0'
  },
  jobLocation: {
    fontSize: 12,
    color: '#64748b',
    display: 'flex',
    alignItems: 'center',
    gap: 4
  },
  jobMeta: {
    display: 'flex',
    gap: 12,
    fontSize: 12,
    color: '#64748b'
  },
  jobSalary: {
    background: '#dbeafe',
    padding: '4px 8px',
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 600
  },
  jobType: {
    background: '#f1f5f9',
    padding: '4px 8px',
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 600
  },
  jobFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: 12,
    color: '#64748b'
  },
  jobStatus: {
    background: '#dcfce7',
    color: '#166534',
    padding: '4px 8px',
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 600
  },
  jobDate: {
    fontWeight: 500
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 60,
    textAlign: 'center',
    color: '#6b7280'
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 600,
    margin: '0 0 12px 0'
  },
  emptyDescription: {
    fontSize: 14
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: 32
  },
  skillsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 12
  },
  skillTagWrapper: {
    display: 'inline-block'
  },
  skillTag: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 16px',
    borderRadius: 20,
    color: 'white',
    fontSize: 14,
    fontWeight: 600,
    transition: 'transform 0.2s ease'
  },
  skillLevel: {
    fontSize: 10,
    fontWeight: 400,
    background: 'rgba(255,255,255,0.2)',
    padding: '2px 6px',
    borderRadius: 4,
    marginLeft: 8
  },
  removeBtn: {
    background: 'transparent',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    padding: 4,
    transition: 'transform 0.2s ease'
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modal: {
    background: 'white',
    borderRadius: 16,
    padding: 20,
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 700,
    margin: 0
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    color: '#6b7280',
    cursor: 'pointer',
    fontSize: 24
  },
  modalBody: {
    padding: 20
  },
  uploadArea: {
    textAlign: 'center',
    padding: 40
  },
  uploadIcon: {
    marginBottom: 20
  },
  uploadText: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 20
  },
  fileInput: {
    display: 'block',
    margin: '0 auto',
    padding: 12,
    background: '#f1f5f9',
    border: '2px dashed #3b82f6',
    borderRadius: 12,
    cursor: 'pointer',
    width: '100%'
  },
  shareContent: {
    textAlign: 'center'
  },
  shareText: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 20
  },
  shareUrl: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 20
  },
  shareInput: {
    flex: 1,
    padding: 12,
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    fontSize: 14
  },
  copyBtn: {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
    color: 'white',
    border: 'none',
    borderRadius: 12,
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 8
  },
  socialShare: {
    textAlign: 'center'
  },
  socialButtons: {
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    marginTop: 16
  },
  socialBtn: {
    padding: '8px 16px',
    background: '#f1f5f9',
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  addSkillForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  },
  formLabel: {
    fontSize: 14,
    fontWeight: 600,
    color: '#64748b'
  },
  formInput: {
    padding: 12,
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    fontSize: 14
  },
  formSelect: {
    padding: 12,
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    fontSize: 14
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 20
  }
};