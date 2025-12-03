import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Link as LinkIcon, Copy, Check, BarChart3, Zap, Shield } from 'lucide-react';
import { linksAPI } from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';

const LandingPage = () => {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8080';

  const handleShortenClick = async (e) => {
    e.preventDefault();
    
    if (!url) {
      toast.error('Please enter a URL');
      return;
    }

    setLoading(true);
    try {
      const payload = { destination: url };

      const response = await linksAPI.create(payload);
      setShortUrl(response.data.data.short_url);
      toast.success('Short link created!');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create short link';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <LinkIcon className="w-7 h-7 text-blue-600" />
              <span className="text-xl font-semibold text-gray-900">
                Koda Shortlink
              </span>
            </div>
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <button
                  onClick={() => navigate('/dashboard')}
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Dashboard
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => navigate('/login')}
                    className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => navigate('/register')}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
            Shorten Your Links,
            <br />
            <span className="text-blue-600">Amplify Your Reach</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create short, memorable links in seconds. Track clicks, manage campaigns,
            <br />
            and optimize your digital presence.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-20">
          <form onSubmit={handleShortenClick} className="space-y-4 mb-6">
            <div className="flex items-center gap-3">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter your long URL here..."
                className="flex-1 px-6 py-4 text-base border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                Shorten
              </button>
            </div>
          </form>

          {shortUrl && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4 animate-slide-up">
              <div className="text-center text-sm text-gray-600 pb-3 border-b">
                Your shortened URL:
              </div>
              
              <div className="flex items-center justify-between gap-4 bg-gray-50 rounded-lg px-5 py-4">
                <div className="flex-1 min-w-0">
                  <a
                    href={shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-medium text-lg truncate block"
                  >
                    {shortUrl}
                  </a>
                </div>
                <button
                  onClick={handleCopy}
                  className="px-6 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors whitespace-nowrap flex items-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="text-center pt-2">
                {!isAuthenticated && (
                  <p className="text-sm text-gray-500">
                    Sign in to track analytics and manage your links
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 rounded-xl mb-4">
              <Zap className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Lightning Fast</h3>
            <p className="text-gray-600 leading-relaxed">
              Generate short links instantly and share them across all your platforms in seconds.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-purple-50 rounded-xl mb-4">
              <BarChart3 className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Advanced Analytics</h3>
            <p className="text-gray-600 leading-relaxed">
              Track every click with detailed analytics and insights to optimize your campaigns.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-green-50 rounded-xl mb-4">
              <Shield className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Secure & Reliable</h3>
            <p className="text-gray-600 leading-relaxed">
              Your links are protected with enterprise-grade security and 99.9% uptime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;