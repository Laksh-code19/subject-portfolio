import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { BookOpen, Brain, Languages, Calculator, Home, Sparkles } from 'lucide-react';
import SubjectSpotlight from './components/SubjectSpotlight';
import BookReviewCollection from './components/BookReviewCollection';
import LanguageLearningJournal from './components/LanguageLearningJournal';
import MathChallengeLog from './components/MathChallengeLog';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <MainContent />
      </div>
    </Router>
  );
}

function Navigation() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/subject-spotlight', label: 'Subjects', icon: BookOpen },
    { path: '/book-reviews', label: 'Books', icon: BookOpen },
    { path: '/language-journal', label: 'Language', icon: Languages },
    { path: '/math-challenges', label: 'Math', icon: Calculator },
  ];

  return (
    <nav className="glass-effect sticky top-0 z-50 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-gradient">Learning Portfolio</span>
              <div className="text-xs text-gray-500">Track your educational journey</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="md:hidden">
            <MobileMenu navItems={navItems} currentPath={location.pathname} />
          </div>
        </div>
      </div>
    </nav>
  );
}

function MobileMenu({ navItems, currentPath }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 glass-effect rounded-xl shadow-xl border border-white/20 overflow-hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors ${
                  isActive 
                    ? 'text-indigo-600 bg-indigo-50' 
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MainContent() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/subject-spotlight" element={<SubjectSpotlight />} />
        <Route path="/book-reviews" element={<BookReviewCollection />} />
        <Route path="/language-journal" element={<LanguageLearningJournal />} />
        <Route path="/math-challenges" element={<MathChallengeLog />} />
      </Routes>
    </main>
  );
}

function HomePage() {
  const features = [
    {
      icon: BookOpen,
      title: 'Subject Spotlight',
      description: 'Deep dive into your favorite subjects with projects and discoveries',
      color: 'from-blue-500 to-indigo-600',
      path: '/subject-spotlight'
    },
    {
      icon: BookOpen,
      title: 'Book Reviews',
      description: 'Rate and review every book you read',
      color: 'from-green-500 to-emerald-600',
      path: '/book-reviews'
    },
    {
      icon: Languages,
      title: 'Language Learning',
      description: 'Document your language learning progress',
      color: 'from-purple-500 to-pink-600',
      path: '/language-journal'
    },
    {
      icon: Calculator,
      title: 'Math Challenges',
      description: 'Track puzzles solved and concepts mastered',
      color: 'from-orange-500 to-red-600',
      path: '/math-challenges'
    }
  ];

  return (
    <div className="space-y-12 fade-in">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-2xl">
            <Brain className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-5xl font-bold text-gradient mb-6">
          Learning & Academic Portfolio
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Track your educational journey with subject spotlights, book reviews, 
          language learning progress, and math challenges.
        </p>
        <div className="flex justify-center mt-8">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Sparkles className="w-4 h-4" />
            <span>Organize • Track • Improve</span>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.title}
              to={feature.path}
              className="group"
            >
              <div className={`card card-hover p-6 h-full bg-gradient-to-br ${feature.color} bg-opacity-10`}>
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gradient transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-indigo-600 group-hover:text-indigo-700">
                  <span>Get Started</span>
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Stats Section */}
      <div className="glass-effect rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-center mb-8 text-gradient">Start Your Learning Journey Today</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">∞</div>
            <div className="text-sm text-gray-600">Unlimited Subjects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">⭐</div>
            <div className="text-sm text-gray-600">5-Star Ratings</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">🌍</div>
            <div className="text-sm text-gray-600">12+ Languages</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">📊</div>
            <div className="text-sm text-gray-600">Progress Tracking</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
