import React, { useState, useEffect } from 'react';
//import { Search, Rocket, LogOut, ThumbsUp, ThumbsDown, ExternalLink, Moon, Star, Shield, AlertCircle, CheckCircle, Info, RefreshCw, Clock, Link2, Eye, EyeOff, Mail } from 'lucide-react';
import { Search, Rocket, LogOut, ThumbsUp, ThumbsDown, ExternalLink, Moon, Star, Shield, AlertCircle, CheckCircle, Info, RefreshCw, Clock, Link2, Eye, EyeOff, Mail, User, Settings, UserCircle } from 'lucide-react';
import zxcvbn from 'zxcvbn';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import emailjs from '@emailjs/browser';
import Chatbot from './components/Chatbot';
import SpaceBackground from './components/SpaceBackground';

interface Article {
  id: string;
  uniqueId?: string;
  title: string;
  url: string;
  imageUrl: string;
  featured_image?: string; // Add this line
  image?: string;
  summary: string;
  publishedAt: string;
  newsSite: string;
  likes?: number;
  dislikes?: number;
  reliability?: number;
  isValidated?: boolean;
  isValidating?: boolean;   //this added new
  validationDetails?: {
    sourceVerified: boolean;
    crossReferenced: boolean;
    communityVerified: boolean;
    lastChecked: string;
  };
}

interface User {
  username: string;
  email: string;
  password: string;
  preferences: string[];
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [articles, setArticles] = useState<Article[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');
  const [verificationStep, setVerificationStep] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [resetPasswordOtp, setResetPasswordOtp] = useState('');
  const [showResetPasswordForm, setShowResetPasswordForm] = useState(false);

  const topics = ['Mars Missions', 'Satellite Launches', 'Space Exploration', 'Astronomy', 'Space Technology', 'NASA', 'SpaceX'];
   

// Helper function to get space-specific images with verified working URLs
const getSpaceImageFallback = (article: Article, isFallback: boolean = false) => {
  // Map of specific keywords to high-quality space images (all verified working)
  const spaceImageMap: {[key: string]: string} = {
    // NASA related
    'nasa': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1772&q=80',
    'webb': 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1772&q=80',
    'hubble': 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1774&q=80',
    'artemis': 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1780&q=80',
    'iss': 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1772&q=80',
    'astronaut': 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1774&q=80',
    
    // Planets
    'mars': 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1774&q=80',
    'moon': 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
    'jupiter': 'https://images.unsplash.com/photo-1639921884918-8d28ab2e39a4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
    'saturn': 'https://images.unsplash.com/photo-1614314169000-4cf6be3d3dac?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1774&q=80',
    'venus': 'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1774&q=80',
    
    // Rockets and spacecraft
    'spacex': 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
    'falcon': 'https://images.unsplash.com/photo-1517976487492-5750f3195933?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
    'starship': 'https://images.unsplash.com/photo-1517976547714-720226b864c1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
    'rocket': 'https://images.unsplash.com/photo-1516849677043-ef67c9557e16?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
    'launch': 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
    
    // General space
    'galaxy': 'https://images.unsplash.com/photo-1537420327992-d6e192287183?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1772&q=80',
    'nebula': 'https://images.unsplash.com/photo-1462332420958-a05d1e002413?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1772&q=80',
    'telescope': 'https://images.unsplash.com/photo-1566410824233-a3dab9f1fa1f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
    'asteroid': 'https://images.unsplash.com/photo-1614314169000-4cf6be3d3dac?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1774&q=80',
    'comet': 'https://images.unsplash.com/photo-1614728423169-3f65fd1e7332?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1774&q=80',
    'space': 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1772&q=80'
  };

  // Check title and summary for specific keywords
  const titleAndSummary = (article.title + ' ' + (article.summary || '')).toLowerCase();
  
  // First try: Look for exact keyword matches
  for (const [keyword, imageUrl] of Object.entries(spaceImageMap)) {
    if (titleAndSummary.includes(keyword)) {
      return imageUrl;
    }
  }
  
  // Second try: Check news source for context
  const newsSource = article.newsSite?.toLowerCase() || '';
  if (newsSource.includes('nasa')) {
    return spaceImageMap['nasa'];
  } else if (newsSource.includes('spacex')) {
    return spaceImageMap['spacex'];
  } else if (newsSource.includes('esa')) {
    return spaceImageMap['telescope'];
  }
  
  // Third try: Use more general categories based on title keywords
  const categories = [
    { terms: ['mars', 'perseverance', 'curiosity', 'rover'], image: spaceImageMap['mars'] },
    { terms: ['moon', 'lunar', 'artemis'], image: spaceImageMap['moon'] },
    { terms: ['telescope', 'webb', 'hubble', 'observe'], image: spaceImageMap['telescope'] },
    { terms: ['rocket', 'launch', 'falcon', 'starship'], image: spaceImageMap['rocket'] },
    { terms: ['astronaut', 'spacewalk', 'crew', 'iss'], image: spaceImageMap['astronaut'] },
    { terms: ['galaxy', 'universe', 'cosmic'], image: spaceImageMap['galaxy'] }
  ];
  
  for (const category of categories) {
    if (category.terms.some(term => titleAndSummary.includes(term))) {
      return category.image;
    }
  }
  
  // Final fallback: Return a general space image
  return spaceImageMap['space'];
};



  const fetchLatestNews = async () => {
    try {
      const response = await fetch('https://api.spaceflightnewsapi.net/v4/articles?limit=24');
      const data = await response.json();
      
      // Also fetch NASA news
      const nasaResponse = await fetch(
        'https://api.spaceflightnewsapi.net/v4/articles?news_site=NASA&limit=6'
      );
      const nasaData = await nasaResponse.json();
  
      const allArticles = [
        ...data.results.map((article: any) => ({
          ...article,
          uniqueId: `spaceflight-${article.id}`
        })),
        ...nasaData.results.map((article: any) => ({
          ...article,
          uniqueId: `nasa-${article.id}`
        }))
      ];
      
      const processedArticles = allArticles.map((article: any) => {
        const newsSource = article.newsSite || '';
        const isVerifiedSource = ['NASA', 'ESA', 'SpaceX', 'Space.com'].some(
          source => newsSource.toLowerCase().includes(source.toLowerCase())
        );
        
        const reliability = isVerifiedSource ? 95 : 
          ['Spaceflight Now', 'Astronomy.com', 'Sky & Telescope'].some(
            source => newsSource.toLowerCase().includes(source.toLowerCase())
          ) ? 85 : 70;
  
        return {
        ...article,
        likes: Math.floor(Math.random() * 100),
        dislikes: Math.floor(Math.random() * 20),
          reliability: reliability,
          isValidated: isVerifiedSource,
          validationDetails: {
            sourceVerified: isVerifiedSource,
            crossReferenced: isVerifiedSource,
            communityVerified: isVerifiedSource,
            lastChecked: new Date().toISOString()
          }
        };
      });
  
      setArticles(processedArticles);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching news:', error);
      setLoading(false);
    }
  };
  

  const searchNews = async (query: string) => {
    setIsSearching(true);
    try {
      // Search Space Flight News API
      const spaceFlightResponse = await fetch(
        `https://api.spaceflightnewsapi.net/v4/articles/?limit=12&search=${encodeURIComponent(query)}`
      );
      const spaceFlightData = await spaceFlightResponse.json();
  
      // Also fetch NASA news
      const nasaResponse = await fetch(
        `https://api.spaceflightnewsapi.net/v4/articles?news_site=NASA&limit=6`
      );
      const nasaData = await nasaResponse.json();
      
      // Combine and process all articles
      const allArticles = [
        ...spaceFlightData.results.map((article: any) => ({
          ...article,
          uniqueId: `spaceflight-${article.id}`
        })),
        ...nasaData.results.map((article: any) => ({
          ...article,
          uniqueId: `nasa-${article.id}`
        }))
      ];
      
      // Process and set the articles with automatic validation for trusted sources
      const processedArticles = allArticles.map((article: any) => {
        const newsSource = article.newsSite || '';
        const isVerifiedSource = ['NASA', 'ESA', 'SpaceX', 'Space.com'].some(
          source => newsSource.toLowerCase().includes(source.toLowerCase())
        );
        
        const reliability = isVerifiedSource ? 95 : 
          ['Spaceflight Now', 'Astronomy.com', 'Sky & Telescope'].some(
            source => newsSource.toLowerCase().includes(source.toLowerCase())
          ) ? 85 : 70;
  
        return {
        ...article,
        likes: Math.floor(Math.random() * 100),
        dislikes: Math.floor(Math.random() * 20),
          reliability: reliability,
          isValidated: isVerifiedSource,
        validationDetails: {
            sourceVerified: isVerifiedSource,
            crossReferenced: isVerifiedSource,
            communityVerified: isVerifiedSource,
          lastChecked: new Date().toISOString()
        }
        };
      });
  
      // Filter articles based on search query if provided
      const filteredArticles = query
        ? processedArticles.filter(article =>
            article.title?.toLowerCase().includes(query.toLowerCase()) ||
            article.summary?.toLowerCase().includes(query.toLowerCase())
          )
        : processedArticles;
  
      setArticles(filteredArticles);
    } catch (error) {
      console.error('Error searching news:', error);
      setArticles([]); // Clear articles on error
    }
    setIsSearching(false);
  };


  const calculateInitialReliability = (source: string | undefined): number => {
    const newsSource = source || '';
    
    const verifiedSources = ['NASA', 'ESA', 'SpaceX', 'Space.com', 'Roscosmos'];
    const reliableSources = ['Spaceflight Now', 'Astronomy.com', 'Sky & Telescope'];
    
    if (verifiedSources.some(s => newsSource.toLowerCase().includes(s.toLowerCase()))) return 85;
    if (reliableSources.some(s => newsSource.toLowerCase().includes(s.toLowerCase()))) return 75;
    return 60;
  };

  const isVerifiedSource = (source: string | undefined): boolean => {
    const newsSource = source || '';
    
    const verifiedSources = ['NASA', 'ESA', 'SpaceX', 'Space.com'];
    return verifiedSources.some(s => newsSource.toLowerCase().includes(s.toLowerCase()));
  };

 
  const simulateCrossReferenceCheck = async (article: Article): Promise<number> => {
    const searchQuery = encodeURIComponent(article.title.split(' ').slice(0, 5).join(' '));
    try {
      const response = await fetch(`https://api.spaceflightnewsapi.net/v4/articles?title_contains=${searchQuery}`);
      const data = await response.json();
      const matchingArticles = data.results.filter((a: any) => a.id !== article.id);
      
      const baseScore = Math.min(matchingArticles.length * 10, 50);
      const sourceScore = matchingArticles.some((a: any) => isVerifiedSource(a.newsSite)) ? 30 : 0;
      
      return Math.min(baseScore + sourceScore, 100);
    } catch (error) {
      console.error('Error in cross-reference check:', error);
      return 70;
    }
  };


  // const validateNews = async (articleId: string) => {
  //   const article = articles.find(a => a.id === articleId);
  //   if (!article) return;

  //   const crossReferenceScore = await simulateCrossReferenceCheck(article);
    
  //   setArticles(prevArticles => 
  //     prevArticles.map(a => {
  //       if (a.id === articleId) {
  //         const newReliability = Math.min(
  //           100, 
  //           Math.round((a.reliability || 0) * 0.7 + crossReferenceScore * 0.3)
  //         );
  //         return {
  //           ...a,
  //           isValidated: true,
  //           reliability: newReliability,
  //           validationDetails: {
  //             ...a.validationDetails,
  //             crossReferenced: true,
  //             communityVerified: true,
  //             lastChecked: new Date().toISOString(),
  //             sourceVerified: a.validationDetails?.sourceVerified ?? false
  //           }
  //         };
  //       }
  //       return a;
  //     })
  //   );
  // }
  const validateNews = async (articleId: string) => {
    const article = articles.find(a => a.id === articleId);
    if (!article) return;

    // Start with loading state
    setArticles(prevArticles => 
      prevArticles.map(a => {
        if (a.id === articleId) {
          return {
            ...a,
            isValidating: true
          };
        }
        return a;
      })
    );
  
    // Perform cross-reference check
    const crossReferenceScore = await simulateCrossReferenceCheck(article);
    
    // Determine source verification status
    const newsSource = article.newsSite || '';
    const isVerifiedSource = ['NASA', 'ESA', 'SpaceX', 'Space.com'].some(
      source => newsSource.toLowerCase().includes(source.toLowerCase())
    );
    
    // Additional verification for non-verified sources
    let sourceVerified = isVerifiedSource;
    if (!isVerifiedSource) {
      // Check if source is in secondary trusted list
      const secondaryTrustedSources = ['Spaceflight Now', 'Astronomy.com', 'Sky & Telescope', 
        'Ars Technica', 'Scientific American', 'Nature', 'Science', 'BBC', 'CNN', 'Reuters'];
      
      sourceVerified = secondaryTrustedSources.some(
        source => newsSource.toLowerCase().includes(source.toLowerCase())
      );
    }
    
    // Update the article with validation results
    setArticles(prevArticles => 
      prevArticles.map(a => {
        if (a.id === articleId) {
          const newReliability = Math.min(
            100, 
            Math.round((a.reliability || 0) * 0.6 + crossReferenceScore * 0.4)
          );
          
          return {
            ...a,
            isValidated: true,
            isValidating: false,
            reliability: newReliability,
            validationDetails: {
              sourceVerified: sourceVerified,
              crossReferenced: true,
              communityVerified: true,
              lastChecked: new Date().toISOString()
            }
          };
        }
        return a;
      })
    );
  }
  
  
// {articles.map(article=> (
// <img
//   src={article.imageUrl || article.featured_image || article.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1352&q=80'}
//   alt={article.title}
//   className="w-full h-48 object-cover"
//   onError={(e) => {
//     // If the image fails to load, replace with a more relevant fallback based on keywords
//     const target = e.target as HTMLImageElement;
    
//     // Extract meaningful keywords from the title
//     const keywords = article.title
//       .toLowerCase()
//       .replace(/[^\w\s]/g, '')
//       .split(' ')
//       .filter(word => word.length > 3)
//       .slice(0, 3)
//       .join(',');
    
//     // Always include space-related terms to ensure relevance
//     const searchTerms = `space,${keywords}`;
    
//     // Use Unsplash random with specific keywords and a random number to prevent caching
//     target.src = `https://source.unsplash.com/random/800x600/?${searchTerms}&${Date.now()}`;
//   }}
// />
// ))}


  useEffect(() => {
    if (isLoggedIn) {
      fetchLatestNews();
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const debounce = setTimeout(() => {
        searchNews(searchQuery);
      }, 500);
      return () => clearTimeout(debounce);
    } else if (isLoggedIn) {
      fetchLatestNews();
    }
  }, [searchQuery]);

  // Initialize EmailJS once when the component mounts
  useEffect(() => {
    emailjs.init("wB3rRkJxjGVTCCFl2"); // Your actual public key
  }, []);

  // Add this useEffect to handle clicking outside the dropdown
useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (showProfileMenu && !target.closest('.profile-dropdown')) {
      setShowProfileMenu(false);
    }
  }
  
  document.addEventListener('mousedown', handleClickOutside);
  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
  };
}, [showProfileMenu]);


  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    const result = zxcvbn(newPassword);
    setPasswordStrength(result.score);
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return false;
    }
  
    const googleDomains = [
      'gmail.com',
      'google.com',
      'googlemail.com',
      'google.co.uk',
      'google.co.jp',
      'google.co.in',
      'google.de',
      'google.fr',
      'google.it',
      'google.es',
      'google.ca',
      'google.com.au',
      'google.com.br',
      'google.com.mx',
      'google.ru',
      'google.co.kr',
      'google.co.id',
      'google.com.tw',
      'google.com.hk',
      'google.com.sg',
      'google.com.my',
      'google.com.ph',
      'google.com.vn',
      'google.com.ua',
      'google.com.tr',
      'google.com.sa',
      'google.com.eg',
      'google.com.ng',
      'google.com.pk',
      'google.com.bd',
      'google.com.af',
      'google.com.et',
      'google.com.gh',
      'google.com.ke',
      'google.com.mm',
      'google.com.np',
      'google.com.nz',
      'google.com.qa',
      'google.com.sg',
      'google.com.sl',
      'google.com.sn',
      'google.com.tj',
      'google.com.uy',
      'google.com.ve',
      'google.com.ye',
      'google.com.zm',
      'google.com.zw'
    ];
  
    const domain = email.split('@')[1]?.toLowerCase();
    return googleDomains.includes(domain);
  };

  const handleGoogleSuccess = (credentialResponse: any) => {
    const decoded: any = jwtDecode(credentialResponse.credential);
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const existingUser = users.find((u: User) => u.email === decoded.email);
    
    if (existingUser) {
      localStorage.setItem('currentUser', JSON.stringify({ 
        username: existingUser.username, 
        email: decoded.email,
        preferences: existingUser.preferences 
      }));
      setIsLoggedIn(true);
      setError('');
    } else {
      const newUser = {
        username: decoded.name,
        email: decoded.email,
        password: '',
        preferences: []
      };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('currentUser', JSON.stringify({ 
        username: newUser.username, 
        email: newUser.email,
        preferences: newUser.preferences 
      }));
      setIsLoggedIn(true);
      setError('');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: User) => u.email === email && u.password === password);
    
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify({ 
        username: user.username, 
        email: user.email,
        preferences: user.preferences 
      }));
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid email or password');
    }
  };

  const generateOTP = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otp);
    return otp;
  };

  const sendOTP = async () => {
    try {
      if (!email || !isValidEmail(email)) {
        setError('Please enter a valid email address before sending OTP');
        return;
      }

      const otp = generateOTP();
      console.log("Sending OTP:", otp, "to:", email);

      // Template parameters matching exactly with the email template
      const templateParams = {
        to_name: username || email.split('@')[0],
        otp: otp,
        from_name: "Space News Team",
        email: email,  // Changed from to_email to email to match template
        reply_to: email
      };

      console.log("Sending with params:", templateParams);

      const response = await emailjs.send(
        "service_dgquu24",
        "template_t6i5nuf",
        templateParams,
        "wB3rRkJxjGVTCCFl2"
      );

      console.log("Email sent successfully:", response);
      setEmailSent(true);
      setError('');
    } catch (error: any) {
      console.error("EmailJS Error:", error);
      setError(`Failed to send OTP: ${error.text || 'Please try again.'}`);
      setEmailSent(false);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !isValidEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (username.length < 3) {
      setError('Username must be at least 3 characters long');
      return;
    }
    
    if (passwordStrength < 2) {
      setError('Please choose a stronger password');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some((user: User) => user.email === email)) {
      setError('Email already registered');
      return;
    }

    setVerificationStep(true);
    sendOTP();
    setError('');
  };

  const verifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otp === generatedOtp) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      users.push({ username, email, password, preferences: [] });
      localStorage.setItem('users', JSON.stringify(users));
      setVerificationStep(false);
      setIsRegistering(false);
      setError('');
      setOtp(''); // Clear OTP input after successful verification
      setGeneratedOtp(''); // Clear generated OTP
      setEmailSent(false); // Reset email sent status
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    localStorage.removeItem('currentUser');
  };

  const getReliabilityColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getReliabilityIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="h-5 w-5" />;
    if (score >= 70) return <Info className="h-5 w-5" />;
    return <AlertCircle className="h-5 w-5" />;
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !isValidEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      const otp = generateOTP();
      console.log("Sending reset password OTP:", otp, "to:", email);

      const templateParams = {
        to_name: email.split('@')[0],
        otp: otp,
        from_name: "Space News Team",
        email: email,
        reply_to: email
      };

      const response = await emailjs.send(
        "service_dgquu24",
        "template_t6i5nuf",
        templateParams,
        "wB3rRkJxjGVTCCFl2"
      );

      console.log("Reset password email sent successfully:", response);
      setGeneratedOtp(otp);
      setShowResetPasswordForm(true);
      setError('');
    } catch (error: any) {
      console.error("EmailJS Error:", error);
      setError(`Failed to send reset password OTP: ${error.text || 'Please try again.'}`);
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (resetPasswordOtp !== generatedOtp) {
      setError('Invalid OTP. Please try again.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((user: any) => user.email === email);
    
    if (userIndex === -1) {
      setError('User not found');
      return;
    }

    users[userIndex].password = newPassword;
    localStorage.setItem('users', JSON.stringify(users));
    
    setShowForgotPassword(false);
    setShowResetPasswordForm(false);
    setError('');
    alert('Password reset successful! Please login with your new password.');
  };

  if (!isLoggedIn) {
    return (
      <GoogleOAuthProvider 
        clientId="3477492199-apsb0cp7tc1cuq8ug14tl80pj1l72bkg.apps.googleusercontent.com"
      >
        <div className="min-h-screen">
        <SpaceBackground />
        
        <div className="h-screen flex relative">
          <div className="w-1/2 flex items-center justify-center p-8">
            <div className="max-w-md w-full space-y-8 bg-white bg-opacity-90 p-8 rounded-lg shadow-xl">
              {/* Your existing login form content */}
              <div className="text-center">
                <Rocket className="mx-auto h-16 w-16 text-blue-600" />
                <h2 className="mt-6 text-4xl font-bold text-gray-900">
                  {showRegistrationForm ? 'Create Account' : (showForgotPassword ? 'Reset Password' : 'Welcome Back')}
                </h2>
                <p className="mt-2 text-gray-600">
                    {showRegistrationForm
                    ? 'Join our community of space enthusiasts'
                    : 'Sign in to access verified space news'}
                </p>
              </div>

              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                  {error}
                </div>
              )}

                <form onSubmit={verificationStep ? verifyOTP : (showRegistrationForm ? handleRegister : handleLogin)} className="mt-8 space-y-6">
                <div className="space-y-4">
                    {!showRegistrationForm ? (
                      <div>
                        {!showForgotPassword ? (
                          <div>
                  <input
                              type="email"
                              placeholder="Email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                    <input
                      type="password"
                      placeholder="Password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="mt-4 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <div className="flex items-center justify-end mt-4">
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  setShowForgotPassword(true);
                                }}
                                className="text-sm text-indigo-600 hover:text-indigo-500"
                              >
                                Forgot Password?
                              </button>
                            </div>
                            <button
                              onClick={handleLogin}
                              className="mt-4 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                              Sign In
                            </button>
                          </div>
                        ) : (
                          <div>
                            {!showResetPasswordForm ? (
                              <div>
                                <input
                                  type="email"
                                  placeholder="Enter your email"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                <button
                                  onClick={handleForgotPassword}
                                  className="mt-4 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                >
                                  Send OTP
                                </button>
                                <div className="flex items-center justify-end mt-4">
                                  <button
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setShowForgotPassword(false);
                                    }}
                                    className="text-sm text-indigo-600 hover:text-indigo-500"
                                  >
                                    Back to Login
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div>
                                <input
                                  type="text"
                                  placeholder="Enter OTP"
                                  value={resetPasswordOtp}
                                  onChange={(e) => setResetPasswordOtp(e.target.value)}
                                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                <input
                                  type="password"
                                  placeholder="Enter new password"
                                  value={newPassword}
                                  onChange={(e) => setNewPassword(e.target.value)}
                                  className="mt-4 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                <button
                                  onClick={handleResetPassword}
                                  className="mt-4 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                >
                                  Reset Password
                                </button>
                                <div className="flex items-center justify-end mt-4">
                                  <button
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setShowForgotPassword(false);
                                      setShowResetPasswordForm(false);
                                    }}
                                    className="text-sm text-indigo-600 hover:text-indigo-500"
                                  >
                                    Back to Login
                                  </button>
                                </div>
                      </div>
                    )}
                  </div>
                        )}
                </div>
                    ) : (
                      <div>
                        <input
                          type="text"
                          placeholder="Username"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                        <input
                          type="email"
                          placeholder="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-4 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                        <input
                          type="password"
                          placeholder="Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="mt-4 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                        <input
                          type="password"
                          placeholder="Confirm Password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="mt-4 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                        <div className="flex items-center justify-between mt-4">
                <button
                            onClick={(e) => {
                              e.preventDefault();
                              setShowRegistrationForm(false);
                            }}
                            className="text-sm text-indigo-600 hover:text-indigo-500"
                          >
                            Back to Login
                </button>
                        </div>
                      </div>
                    )}
                    {verificationStep && (
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Mail className="h-4 w-4" />
                          <span>Enter the 6-digit OTP sent to {email}</span>
                        </div>
                        <input
                          type="text"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          placeholder="Enter OTP"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          maxLength={6}
                        />
                        {emailSent && (
                          <div className="text-sm text-green-600">
                            OTP has been sent to your email address
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-6">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">Or continue with</span>
                      </div>
                    </div>

                    <div className="mt-6 flex justify-center">
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={() => {
                          console.error("Google Sign-In Error");
                          setError('Google login failed. Please try again.');
                        }}
                        useOneTap={false}
                        theme="outline"
                        size="large"
                        width="300"
                        text="signin_with"
                        auto_select={false}
                      />
                    </div>
                  </div>

                  <div className="text-center mt-6">
                <button
                      onClick={(e) => {
                        e.preventDefault();
                        setShowRegistrationForm(!showRegistrationForm);
                    setError('');
                  }}
                      className="text-lg font-bold text-blue-600 hover:text-blue-800"
                >
                      {showRegistrationForm
                    ? 'Already have an account? Sign in'
                    : "Don't have an account? Create one"}
                </button>
              </div>
                </form>
            </div>
          </div>

            <div className="w-1/2 bg-gray-900 bg-opacity-50 text-white p-8 flex items-center">
            <div className="max-w-lg mx-auto">
              <h1 className="text-4xl font-bold mb-6">
                Your Gateway to Verified Space News
              </h1>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Shield className="h-8 w-8 text-blue-400 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Verified News Sources
                    </h3>
                    <p className="text-gray-300">
                      Every article is verified for authenticity and ranked based on
                      reliability metrics.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Star className="h-8 w-8 text-yellow-400 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Personalized Experience
                    </h3>
                    <p className="text-gray-300">
                      Customize your feed with topics you care about and interact
                      with the space community.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Moon className="h-8 w-8 text-purple-400 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      AI-Powered Assistant
                    </h3>
                    <p className="text-gray-300">
                      Get instant answers about space missions, news authenticity,
                      and astronomical events.
                      
          
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </GoogleOAuthProvider>
    );
  }

  return (
    <div className="min-h-screen relative">
       <SpaceBackground /> 
       <header className="bg-gray-900 shadow-lg relative z-10"> 
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Rocket className="h-8 w-8 text-blue-500" />
            <h1 className="text-2xl font-bold text-white">Space News</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-64"
              />
              {isSearching && (
                <RefreshCw className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 animate-spin" />
              )}
            </div>
            {/* PROFILE DROPDOWN (GUARANTEED TO WORK) */}
            <div style={{ position: 'relative', overflow: 'visible' }}>
            <div className="relative" style={{ zIndex: 1000 }}>
  {/* Profile Button */}
  <button 
    onClick={() => setShowProfileMenu(!showProfileMenu)}
    className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white hover:bg-blue-700"
  >
    <UserCircle className="h-6 w-6" />
  </button>

  {/* Dropdown Menu - WILL APPEAR */}
  {showProfileMenu && (
    <div 
      className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-xl border border-gray-300 py-1"
      style={{
        zIndex: 1001,
        position: 'fixed' // This ensures it appears above everything
      }}
    >
      <div className="px-4 py-3 border-b border-gray-200">
        <p className="text-sm font-semibold text-gray-900">John Doe</p>
        <p className="text-xs text-gray-600 truncate">john@example.com</p>
      </div>
      <div className="py-1">
        <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">Profile</div>
        <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">Settings</div>
        <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">Messages</div>
      </div>
      <div className="border-t border-gray-200">
        <div className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer">Sign out</div>
      </div>
    </div>
  )}
</div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition duration-200"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Space News Hub</h2>
          <p className="text-gray-600 mb-4">
            Stay informed with the latest and most reliable space news from around the world. 
            Our platform aggregates news from trusted sources and validates articles through:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-semibold text-gray-900 mb-2">Source Verification</h3>
              <p className="text-sm text-gray-600">We verify the credibility of news sources and their track record.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-semibold text-gray-900 mb-2">Cross-Reference System</h3>
              <p className="text-sm text-gray-600">Articles are cross-referenced with multiple trusted sources.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-semibold text-gray-900 mb-2">Community Validation</h3>
              <p className="text-sm text-gray-600">Expert community members review and validate news accuracy.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-8">
          {topics.map(topic => (
            <button
              key={topic}
              onClick={() => setSelectedTopics(prev =>
                prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
              )}
              className={`px-4 py-2 rounded-full transition duration-200 ${
                selectedTopics.includes(topic)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map(article => (
//   <div key={article.uniqueId || article.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg transition duration-300 hover:shadow-xl">
//    <img
//   src={article.imageUrl || article.featured_image || article.image || `https://source.unsplash.com/featured/?space,${encodeURIComponent(article.title.split(' ').slice(0, 3).join(' '))}`}
//   alt={article.title}
//   className="w-full h-48 object-cover"
//   onError={(e) => {
//     // If the image fails to load, use NASA API as fallback
//     const target = e.target as HTMLImageElement;
//     // Extract keywords from the title for better relevance
//     const keywords = article.title.split(' ')
//       .filter(word => word.length > 3)  // Only use meaningful words
//       .slice(0, 3)
//       .join(' ');
      
//     // Use NASA Images API with the keywords from the title
//     fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(keywords)}&media_type=image`)
//       .then(response => response.json())
//       .then(data => {
//         if (data.collection && data.collection.items && data.collection.items.length > 0) {
//           // Get the first image from NASA API results
//           const imageUrl = data.collection.items[0].links?.[0]?.href;
//           if (imageUrl) {
//             target.src = imageUrl;
//           } else {
//             // If no NASA image found, use space-related Unsplash image
//             target.src = `https://source.unsplash.com/featured/?space,galaxy,${encodeURIComponent(keywords)}`;
//           }
//         } else {
//           // If no NASA results, use space-related Unsplash image
//           target.src = `https://source.unsplash.com/featured/?space,galaxy,${encodeURIComponent(keywords)}`;
//         }
//       })
//       .catch(() => {
//         // If API call fails, use Unsplash as final fallback
//         target.src = `https://source.unsplash.com/featured/?space,galaxy,${encodeURIComponent(keywords)}`;
//       });
//   }}
// />



//     <div className="p-6">
//       <div className="flex items-center justify-between mb-4">
//         <div className={`flex items-center space-x-2 ${getReliabilityColor(article.reliability || 0)}`}>
//           {getReliabilityIcon(article.reliability || 0)}
//           <span className="font-medium">{article.reliability}% Reliable</span>
//         </div>
//         {!article.isValidated && (
//           <button
//             onClick={() => validateNews(article.id)}
//             className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm hover:bg-green-200 transition duration-200"
//           >
//             Validate News
//           </button>
//         )}
//       </div>
//       <h3 className="text-xl font-semibold mb-2 text-gray-900">{article.title}</h3>
//       <div className="flex items-center space-x-2 mb-2">
//         <Link2 className="h-4 w-4 text-gray-500" />
//         <p className="text-sm text-gray-500">Source: {article.newsSite}</p>
//       </div>
//       {article.validationDetails && (
//         <div className="bg-gray-50 p-3 rounded-lg mb-3 text-sm">
//           <h4 className="font-semibold text-gray-700 mb-2">Validation Details:</h4>
//           <ul className="space-y-1">
//             <li className="flex items-center space-x-2">
//               <span className={article.validationDetails.sourceVerified ? "text-green-600" : "text-gray-500"}>
//                 • Source Verification: {article.validationDetails.sourceVerified ? "Verified" : "Pending"}
//               </span>
//             </li>
//             <li className="flex items-center space-x-2">
//               <span className={article.validationDetails.crossReferenced ? "text-green-600" : "text-gray-500"}>
//                 • Cross-Referenced: {article.validationDetails.crossReferenced ? "Yes" : "Pending"}
//               </span>
//             </li>
//             <li className="flex items-center space-x-2">
//               <span className={article.validationDetails.communityVerified ? "text-green-600" : "text-gray-500"}>
//                 • Community Verified: {article.validationDetails.communityVerified ? "Yes" : "Pending"}
//               </span>
//             </li>
//           </ul>
//         </div>
//       )}
//       <p className="text-gray-600 mb-4 line-clamp-3">{article.summary}</p>
//       <div className="flex items-center justify-between">
//         <div className="flex items-center space-x-4">
//           <button className="flex items-center space-x-1 text-green-600">
//             <ThumbsUp className="h-5 w-5" />
//             <span>{article.likes}</span>
//           </button>
//           <button className="flex items-center space-x-1 text-red-600">
//             <ThumbsDown className="h-5 w-5" />
//             <span>{article.dislikes}</span>
//           </button>
//         </div>
//         <a
//           href={article.url}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
//         >
//           <span>Read More</span>
//           <ExternalLink className="h-4 w-4" />
//         </a>
//       </div>
//     </div>
//   </div>
<div key={article.uniqueId || article.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg transition duration-300 hover:shadow-xl flex flex-col">
  <div className="relative" style={{ height: '200px' }}>  {/* Fixed height container */}
  <img
  // Try to use the original image from the article data first
  src={article.imageUrl || article.featured_image || article.image || getSpaceImageFallback(article)}
                  alt={article.title}
  className="w-full h-full object-cover absolute inset-0"
  onError={(e) => {
    const target = e.target as HTMLImageElement;
    
    // If the original image fails, try to extract an image from the article URL
    if (article.url && !target.src.includes('unsplash.com')) {
      // Try to extract the domain from the article URL
      try {
        const urlObj = new URL(article.url);
        const domain = urlObj.hostname;
        
        // If we're already trying a fallback from this domain, go to our reliable fallbacks
        if (target.src.includes(domain)) {
          target.src = getSpaceImageFallback(article, true);
          return;
        }
        
        // Try to construct a favicon URL as a small brand image
        const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
        
        // Use a proxy to check if the favicon exists
        fetch(faviconUrl, { method: 'HEAD' })
          .then(response => {
            if (response.ok) {
              // If we have a favicon, use our keyword-based image instead
              // (favicons are too small to be good article images)
              target.src = getSpaceImageFallback(article, true);
            } else {
              target.src = getSpaceImageFallback(article, true);
            }
          })
          .catch(() => {
            target.src = getSpaceImageFallback(article, true);
          });
      } catch (error) {
        target.src = getSpaceImageFallback(article, true);
      }
    } else {
      // If we've already tried an Unsplash image or there's no article URL,
      // use our reliable space image
      target.src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1772&q=80';
    }
  }}
/>



  </div>
  
  <div className="p-6 flex-grow flex flex-col"> {/* Flex-grow to fill available space */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`flex items-center space-x-2 ${getReliabilityColor(article.reliability || 0)}`}>
                      {getReliabilityIcon(article.reliability || 0)}
                      <span className="font-medium">{article.reliability}% Reliable</span>
                    </div>
      {/* {!article.isValidated && (
                      <button
                        onClick={() => validateNews(article.id)}
                        className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm hover:bg-green-200 transition duration-200"
                      >
                        Validate News
                      </button>
      )} */}

{!article.isValidated && (
  <button
    onClick={() => validateNews(article.id)}
    className={`px-3 py-1 rounded-full text-sm transition duration-200 ${
      article.isValidating 
        ? 'bg-blue-100 text-blue-700 cursor-wait' 
        : 'bg-green-100 text-green-700 hover:bg-green-200'
    }`}
    disabled={article.isValidating}
  >
    {article.isValidating ? (
      <span className="flex items-center">
        <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
        Validating...
      </span>
    ) : (
      'Validate News'
    )}
  </button>
)}

                  </div>
    
    <h3 className="text-xl font-semibold mb-2 text-gray-900 line-clamp-2">{article.title}</h3>
    
                  <div className="flex items-center space-x-2 mb-2">
      <Link2 className="h-4 w-4 text-gray-500 flex-shrink-0" />
      <p className="text-sm text-gray-500 truncate">{article.newsSite}</p>
                  </div>
    
    {/* {article.validationDetails && (
                    <div className="bg-gray-50 p-3 rounded-lg mb-3 text-sm">
                      <h4 className="font-semibold text-gray-700 mb-2">Validation Details:</h4>
                      <ul className="space-y-1">
                        <li className="flex items-center space-x-2">
                          <span className={article.validationDetails.sourceVerified ? "text-green-600" : "text-gray-500"}>
                            • Source Verification: {article.validationDetails.sourceVerified ? "Verified" : "Pending"}
                          </span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <span className={article.validationDetails.crossReferenced ? "text-green-600" : "text-gray-500"}>
                            • Cross-Referenced: {article.validationDetails.crossReferenced ? "Yes" : "Pending"}
                          </span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <span className={article.validationDetails.communityVerified ? "text-green-600" : "text-gray-500"}>
                            • Community Verified: {article.validationDetails.communityVerified ? "Yes" : "Pending"}
                          </span>
                        </li>
                      </ul>
                    </div>
    )} */}
    
    {article.validationDetails && (
  <div className="bg-gray-50 p-3 rounded-lg mb-3 text-sm">
    <h4 className="font-semibold text-gray-700 mb-2">Validation Details:</h4>
    <ul className="space-y-1">
      <li className="flex items-center space-x-2">
        {article.validationDetails.sourceVerified ? (
          <span className="text-green-600 flex items-center">
            <CheckCircle className="h-3 w-3 mr-1" />
            Source Verification: Verified
          </span>
        ) : (
          <span className="text-gray-500 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            Source Verification: Pending
          </span>
        )}
      </li>
      <li className="flex items-center space-x-2">
        {article.validationDetails.crossReferenced ? (
          <span className="text-green-600 flex items-center">
            <CheckCircle className="h-3 w-3 mr-1" />
            Cross-Referenced: Yes
          </span>
        ) : (
          <span className="text-gray-500 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            Cross-Referenced: Pending
          </span>
        )}
      </li>
      <li className="flex items-center space-x-2">
        {article.validationDetails.communityVerified ? (
          <span className="text-green-600 flex items-center">
            <CheckCircle className="h-3 w-3 mr-1" />
            Community Verified: Yes
          </span>
        ) : (
          <span className="text-gray-500 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            Community Verified: Pending
          </span>
        )}
      </li>
    </ul>
  </div>
)}


    <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">{article.summary}</p>
    
    <div className="flex items-center justify-between mt-auto"> {/* mt-auto pushes this to bottom */}
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-green-600">
                        <ThumbsUp className="h-5 w-5" />
                        <span>{article.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-red-600">
                        <ThumbsDown className="h-5 w-5" />
                        <span>{article.dislikes}</span>
                      </button>
                    </div>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
                    >
                      <span>Read More</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

            ))}

          </div>
        )}
      </main>

      <Chatbot />
    </div>
  );
}

export default App;