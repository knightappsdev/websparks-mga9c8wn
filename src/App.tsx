import React, { useState, useEffect } from 'react';
import { User, UserPreferences, TestSlot, TestCentre, Notification, SystemStats } from './types';
import { mockUsers, mockTestCentres, mockTestSlots, mockNotifications, mockSystemStats } from './data/mockData';
import LandingPage from './components/landing/LandingPage';
import LoginForm from './components/auth/LoginForm';
import SignupForm from './components/auth/SignupForm';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import EnhancedPreferencesForm from './components/preferences/EnhancedPreferencesForm';
import NotificationHistory from './components/notifications/NotificationHistory';
import AdminDashboard from './components/admin/AdminDashboard';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('landing');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading and check for existing session
    const timer = window.setTimeout(() => {
      const savedUser = localStorage.getItem('dvsa-monitor-user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
        setCurrentPage('dashboard');
      } else {
        setCurrentPage('landing');
      }
      setLoading(false);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, []);

  const handleGetStarted = () => {
    setAuthMode('signup');
    setCurrentPage('auth');
  };

  const handleSignIn = () => {
    setAuthMode('login');
    setCurrentPage('auth');
  };

  const handleLogin = async (email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => window.setTimeout(resolve, 1000));
    
    // Find user in mock data or create default
    let mockUser = mockUsers.find(u => u.email === email);
    
    if (!mockUser) {
      mockUser = {
        id: 'user_' + Date.now(),
        email,
        firstName: email.split('@')[0].split('.')[0] || 'User',
        lastName: email.split('@')[0].split('.')[1] || 'Demo',
        isAdmin: email.includes('admin'),
        createdAt: new Date().toISOString(),
        preferences: {
          testCentres: ['wood-green', 'barking'],
          dateRange: {
            start: new Date().toISOString().split('T')[0],
            end: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          },
          notifications: {
            email: true,
            sms: false,
            push: false
          },
          alertTimes: {
            start: '08:00',
            end: '20:00'
          }
        }
      };
    }

    localStorage.setItem('dvsa-monitor-user', JSON.stringify(mockUser));
    setUser(mockUser);
    setCurrentPage('dashboard');
  };

  const handleSignup = async (userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => {
    // Simulate API call
    await new Promise(resolve => window.setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: 'user_' + Date.now(),
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      isAdmin: false,
      createdAt: new Date().toISOString(),
      preferences: {
        testCentres: [],
        dateRange: {
          start: new Date().toISOString().split('T')[0],
          end: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        },
        notifications: {
          email: true,
          sms: false,
          push: false
        },
        alertTimes: {
          start: '08:00',
          end: '20:00'
        }
      }
    };

    localStorage.setItem('dvsa-monitor-user', JSON.stringify(mockUser));
    setUser(mockUser);
    setCurrentPage('preferences'); // Direct new users to set preferences
  };

  const handleLogout = () => {
    localStorage.removeItem('dvsa-monitor-user');
    setUser(null);
    setCurrentPage('landing');
  };

  const handleSavePreferences = async (preferences: UserPreferences) => {
    // Simulate API call
    await new Promise(resolve => window.setTimeout(resolve, 1000));
    
    if (user) {
      const updatedUser = { ...user, preferences };
      localStorage.setItem('dvsa-monitor-user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  const handleRefresh = async () => {
    // Simulate API call
    await new Promise(resolve => window.setTimeout(resolve, 2000));
  };

  const handleClearNotifications = () => {
    // Simulate clearing notifications
    console.log('Clearing all notifications');
  };

  const handleTriggerScan = async () => {
    // Simulate triggering manual scan
    await new Promise(resolve => window.setTimeout(resolve, 3000));
  };

  const handleUpdateInterval = (interval: number) => {
    console.log('Updating scan interval to:', interval);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <i className="bi bi-car-front text-white text-2xl"></i>
          </div>
          <h2 className="text-xl font-semibold text-neutral-900 mb-2">DVSA Monitor</h2>
          <p className="text-neutral-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Landing page for non-authenticated users
  if (currentPage === 'landing') {
    return (
      <LandingPage
        onGetStarted={handleGetStarted}
        onSignIn={handleSignIn}
      />
    );
  }

  // Authentication pages
  if (currentPage === 'auth') {
    return authMode === 'login' ? (
      <LoginForm
        onLogin={handleLogin}
        onSwitchToSignup={() => setAuthMode('signup')}
      />
    ) : (
      <SignupForm
        onSignup={handleSignup}
        onSwitchToLogin={() => setAuthMode('login')}
      />
    );
  }

  // Authenticated user pages
  if (!user) {
    return (
      <LandingPage
        onGetStarted={handleGetStarted}
        onSignIn={handleSignIn}
      />
    );
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'preferences':
        return (
          <EnhancedPreferencesForm
            preferences={user.preferences}
            testCentres={mockTestCentres}
            onSave={handleSavePreferences}
          />
        );
      case 'notifications':
        return (
          <NotificationHistory
            notifications={mockNotifications}
            onClearAll={handleClearNotifications}
          />
        );
      case 'admin':
        return user.isAdmin ? (
          <AdminDashboard
            systemStats={mockSystemStats}
            onTriggerScan={handleTriggerScan}
            onUpdateInterval={handleUpdateInterval}
          />
        ) : (
          <div className="text-center py-12">
            <div className="bg-danger-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="bi bi-shield-x text-danger-500 text-2xl"></i>
            </div>
            <h2 className="text-xl font-semibold text-neutral-900 mb-2">Access Denied</h2>
            <p className="text-neutral-600">You don't have permission to access the admin dashboard.</p>
          </div>
        );
      default:
        return (
          <Dashboard
            testSlots={mockTestSlots}
            testCentres={mockTestCentres}
            onRefresh={handleRefresh}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header
        user={user}
        onLogout={handleLogout}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderCurrentPage()}
      </main>

      <footer className="bg-white border-t border-neutral-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-1 rounded">
                <i className="bi bi-car-front text-white text-sm"></i>
              </div>
              <span className="text-sm text-neutral-600">DVSA Test Monitor</span>
            </div>
            <div className="mt-4 sm:mt-0 text-sm text-neutral-500">
              <p>Powered by Websparks AI</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
