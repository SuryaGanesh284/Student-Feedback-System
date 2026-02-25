import { useState } from 'react';
import { useNavigate } from 'react-router';
import { authService } from '../services/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const user = authService.login(email, password);
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/student');
      }
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:24}}>
      <div className="card" style={{maxWidth:420,width:'100%'}}>
        <div style={{textAlign:'center',paddingBottom:8}}>
          <div className="logo" style={{margin:'0 auto'}}>FS</div>
          <h2 style={{marginTop:12,fontSize:20}}>Student Feedback System</h2>
          <p style={{color:'#64748b'}}>Sign in to submit feedback or view analytics</p>
        </div>

        <div style={{paddingTop:8}}>
          <form onSubmit={handleLogin} style={{display:'grid',gap:12}}>
            <input
              className="form-input"
              id="email"
              type="email"
              placeholder="email@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              className="form-input"
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p style={{color:'#ef4444',fontSize:13}}>{error}</p>
            )}

            <button type="submit" className="btn" style={{width:'100%'}}>
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
