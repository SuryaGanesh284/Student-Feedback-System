import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { authService } from '../services/authService';
import { LogOut, BookOpen, UserCheck, Building2, MessageSquare } from 'lucide-react';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  useEffect(() => {
    if (!user || user.role !== 'student') {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const feedbackOptions = [
    {
      title: 'Course Feedback',
      description: 'Provide feedback on your courses',
      icon: BookOpen,
      path: '/student/feedback/course',
      color: 'bg-blue-500'
    },
    {
      title: 'Instructor Feedback',
      description: 'Rate and review your instructors',
      icon: UserCheck,
      path: '/student/feedback/instructor',
      color: 'bg-green-500'
    },
    {
      title: 'Institutional Services',
      description: 'Share feedback on campus services',
      icon: Building2,
      path: '/student/feedback/services',
      color: 'bg-purple-500'
    }
  ];

  return (
    <div>
      <header className="header">
        <div>
          <h1 style={{margin:0,fontSize:20,fontWeight:700}}>Student Dashboard</h1>
          <div style={{color:'#64748b',fontSize:13}}>Welcome back, {user?.name}</div>
        </div>
        <div>
          <button className="btn-outline" onClick={handleLogout}><LogOut style={{width:16,height:16,marginRight:8}}/> Logout</button>
        </div>
      </header>

      <div className="container">
        {/* Welcome Card */}
        <div className="card" style={{background:'linear-gradient(90deg,#6366f1,#7c3aed)',color:'white'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'start'}}>
            <div>
              <div style={{fontSize:18,fontWeight:700}}>Your Voice Matters</div>
              <div style={{opacity:0.9,marginTop:6}}>Help improve your educational experience by sharing your feedback</div>
            </div>
            <MessageSquare style={{width:32,height:32,opacity:0.85}} />
          </div>

          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginTop:14}}>
            <div style={{background:'rgba(255,255,255,0.12)',padding:12,borderRadius:10}}>
              <div style={{fontSize:20,fontWeight:700}}>5</div>
              <div style={{fontSize:13,opacity:0.9}}>Courses</div>
            </div>
            <div style={{background:'rgba(255,255,255,0.12)',padding:12,borderRadius:10}}>
              <div style={{fontSize:20,fontWeight:700}}>3</div>
              <div style={{fontSize:13,opacity:0.9}}>Feedbacks Given</div>
            </div>
            <div style={{background:'rgba(255,255,255,0.12)',padding:12,borderRadius:10}}>
              <div style={{fontSize:20,fontWeight:700}}>ODD SEM 2026</div>
              <div style={{fontSize:13,opacity:0.9}}>Current Semester</div>
            </div>
          </div>
        </div>

        {/* Feedback Options */}
        <div style={{marginTop:20}}>
          <h2 style={{margin:0,fontSize:16,fontWeight:600}}>Submit Feedback</h2>
          <div className="grid" style={{gridTemplateColumns:'repeat(3,1fr)',gap:18,marginTop:12}}>
            {feedbackOptions.map((option) => (
              <div key={option.title} className="card" style={{cursor:'pointer'}} onClick={() => navigate(option.path)}>
                <div style={{display:'flex',flexDirection:'column',gap:10}}>
                  <div style={{width:48,height:48,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',background: option.color==='bg-blue-500'? '#2563eb': option.color==='bg-green-500' ? '#10b981' : '#7c3aed'}}>
                    <option.icon style={{width:20,height:20,color:'white'}} />
                  </div>
                  <div style={{fontWeight:700}}>{option.title}</div>
                  <div style={{color:'#64748b',fontSize:13}}>{option.description}</div>
                  <div>
                    <button className="btn-outline" style={{width:'100%',marginTop:8}}>Start Feedback</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="card" style={{marginTop:20}}>
          <div style={{fontWeight:700,marginBottom:8}}>Why Your Feedback Matters</div>
          <ul style={{margin:0,paddingLeft:16,color:'#64748b'}}>
            <li style={{marginBottom:8}}>Help instructors improve their teaching methods and course content</li>
            <li style={{marginBottom:8}}>Contribute to enhancing campus services and facilities</li>
            <li style={{marginBottom:8}}>Shape the future educational experience for yourself and others</li>
            <li style={{marginBottom:8}}>All feedback is anonymous and confidential</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
