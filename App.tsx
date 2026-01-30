
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import SidebarChat from './components/SidebarChat';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import ModuleContent from './views/ModuleContent';
import { User, Module } from './types';
import { COURSE_MODULES } from './constants';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [modules, setModules] = useState<Module[]>(COURSE_MODULES);

  // Sync state from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const updatedModules = COURSE_MODULES.map((m, idx) => {
      if (idx === 0) return { ...m, isLocked: false };
      
      const prevModuleId = COURSE_MODULES[idx - 1].id;
      const prevPassed = localStorage.getItem(`passed_${prevModuleId}`) === 'true';
      return { ...m, isLocked: !prevPassed };
    });
    setModules(updatedModules);
  }, []);

  const handleLogin = (email: string, name: string) => {
    const newUser = { email, name };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleModuleComplete = (moduleId: string) => {
    localStorage.setItem(`passed_${moduleId}`, 'true');
    
    // Unlock next module
    const currentIdx = modules.findIndex(m => m.id === moduleId);
    if (currentIdx !== -1 && currentIdx < modules.length - 1) {
      const nextId = modules[currentIdx + 1].id;
      setModules(prev => prev.map(m => 
        m.id === nextId ? { ...m, isLocked: false } : m
      ));
    }
    
    // Refresh modules state to show completed status
    setModules(prev => prev.map(m => m));
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard modules={modules} />} />
          <Route 
            path="/module/:id" 
            element={<ModuleContent modules={modules} onModuleComplete={handleModuleComplete} />} 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <SidebarChat />
      </Layout>
    </Router>
  );
};

export default App;
