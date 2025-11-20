<div align="center">

# Space News Aggregator
### AI-Powered Verification for Trusted Space Journalism

**Developed by Mansi Tyagi**

---

*Your Gateway to Verified, Intelligent, and Interactive Space Exploration News*

---

**Technology Stack:** React 18.3 • TypeScript 5.8 • Vite 5.4 • TailwindCSS 3.4 • Google Gemini AI

**License:** MIT | **Repository:** [github.com/mansityagi01/Space-news-aggreagtor](https://github.com/mansityagi01/Space-news-aggreagtor)

</div>

<div style="page-break-after: always;"></div>

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Project Vision & Innovation](#project-vision--innovation)
3. [Core Features](#core-features)
4. [Technology Architecture](#technology-architecture)
5. [Installation & Setup](#installation--setup)
6. [Security & Best Practices](#security--best-practices)
7. [Future Roadmap](#future-roadmap)
8. [Author & Contact](#author--contact)

<div style="page-break-after: always;"></div>

---

## Executive Summary

**Space News Aggregator** is a next-generation web platform designed to combat misinformation in space journalism through AI-powered verification, real-time news aggregation, and intelligent user interaction.

### Key Differentiators

Unlike traditional space news websites that simply display articles, this platform provides:

| Feature | Description | Technology |
|---------|-------------|------------|
| **AI-Powered Verification** | Every article is cross-referenced and validated using multiple trusted sources | Google Gemini 2.5 |
| **Cosmic AI Assistant** | Multi-modal chatbot capable of analyzing images, PDFs, and answering space questions | Google Gemini API |
| **Secure Authentication** | Enterprise-grade OAuth & OTP-based email verification | Google OAuth 2.0 & EmailJS |
| **Immersive 3D Experience** | Real-time animated space background with 5000+ particle effects | Three.js |
| **Community-Driven Reliability** | Transparent metrics showing source credibility and cross-verification status | Custom Algorithm |
| **Voice Interaction** | Hands-free queries with speech recognition and text-to-speech | Web Speech API |
| **Multi-Session Chat** | Persistent chat histories with file upload support | React State Management |
| **Real-Time News** | Live data from authoritative space agencies | NASA & Spaceflight APIs |

<div style="page-break-after: always;"></div>

---

## Project Vision & Innovation

### The Problem

In today's digital landscape, misinformation spreads rapidly. Space enthusiasts and researchers require accurate, verified information from trusted sources. Traditional news aggregators lack verification mechanisms, making it difficult to distinguish authentic news from clickbait or fake articles.

### The Solution

Space News Aggregator addresses this challenge by implementing a three-pronged approach:

**1. Source Verification**
- Automated credibility scoring based on publisher reputation
- Priority ranking for verified sources (NASA, ESA, SpaceX)
- Real-time source authentication

**2. Cross-Reference Validation**
- Multi-source comparison algorithms
- Duplicate detection across independent news outlets
- Correlation analysis for fact-checking

**3. Community-Driven Intelligence**
- User-triggered validation requests
- Transparent scoring breakdown
- Collective verification metrics

### Impact

This platform empowers users with **verified, reliable, and interactive** news consumption. It doesn't just aggregate information—it **validates, educates, and engages**.

<div style="page-break-after: always;"></div>

---

## Core Features

### 1. Authentication & Security Infrastructure

The platform implements enterprise-grade security measures to protect user data and ensure secure access:

#### Authentication Methods
- **Google OAuth 2.0 Integration**
  - One-click sign-in with Google accounts
  - Eliminates password management overhead
  - Leverages Google's security infrastructure
  
- **Email Registration with OTP Verification**
  - EmailJS-powered verification system
  - 6-digit OTP codes sent via SMTP
  - Time-limited verification tokens
  
- **Password Reset Flow**
  - Secure OTP-based password recovery
  - Email verification before reset
  - Real-time password strength validation

#### Security Features
- **Password Strength Analysis** — Real-time strength checker using zxcvbn library
- **Session Management** — localStorage-based persistent sessions
- **Environment Variable Protection** — All API keys secured via .env files
- **HTTPS Enforcement** — Secure data transmission protocols

---

### 2. News Aggregation & AI Verification System

The platform's core innovation lies in its intelligent news verification architecture:

#### Data Sources
- **Spaceflight News API** — Primary source for global space industry news
- **NASA Official Feed** — Direct updates from NASA's press releases
- **Multi-source aggregation** — Consolidated view from multiple authoritative outlets

#### Reliability Scoring Algorithm

Each article receives a comprehensive reliability score (0-100%) calculated through:

**A. Source Verification (40% weight)**
```
NASA, ESA, SpaceX → 95-100% credibility
Major News Outlets → 70-85% credibility
Independent Blogs → 40-60% credibility
```

**B. Cross-Reference Validation (35% weight)**
- Identifies matching stories across independent sources
- Analyzes headline similarity and content correlation
- Increases score when multiple outlets report same news

**C. Community Verification (25% weight)**
- User-triggered manual validation
- Community engagement metrics (likes/dislikes)
- Validation timestamp freshness

#### User Features
- **Real-Time Validation** — Manual re-validation triggers instant score updates
- **Validation Details Panel** — Transparent breakdown showing calculation factors
- **Topic Filtering** — Categories: Mars Missions, Satellite Launches, Space Technology, Astronomy
- **Advanced Search** — Debounced search with instant results
- **Smart Image Fallbacks** — Unsplash integration for missing images

---

### 3. Cosmic AI Chatbot (Google Gemini 2.5 Powered)

An intelligent, multi-modal conversational AI assistant designed for space enthusiasts:

#### Multi-Modal Capabilities

**A. Text Intelligence**
- Natural language understanding for space-related queries
- Context-aware responses with source citations
- Continuous conversation memory

**B. Image Analysis**
- Upload celestial images (galaxies, nebulae, planets)
- AI-powered object identification
- Detailed astronomical analysis and explanations

**C. Document Processing**
- **PDF Analysis** — Extracts and summarizes research papers
- **PowerPoint Analysis** — Processes presentation content
- Supports files up to 50MB

**D. Voice Interaction**
- **Speech Recognition** — Web Speech API integration for hands-free queries
- **Text-to-Speech** — Natural voice synthesis for AI responses
- Real-time transcription and audio playback

#### Chat Management System
- **Multi-Session Support** — Create unlimited chat sessions
- **Session Switching** — Seamlessly switch between conversation histories
- **Session Management** — Full CRUD operations (Create, Read, Update, Delete)
- **Persistent Storage** — All chat histories saved locally

#### User Interface
- **Full-Screen Immersive Mode** — Animated space background during conversations
- **Cosmic Theme** — Gradient interfaces with purple/indigo color schemes
- **Responsive Chat Bubbles** — User and AI messages clearly distinguished
- **File Preview** — Visual indicators for uploaded files

---

### 4. UI/UX Design Excellence

#### Visual Experience
- **3D Space Background**
  - Three.js rendering engine
  - 5000+ animated particle stars
  - Real-time z-axis movement simulation
  - GPU-accelerated rendering
  
- **Responsive Design**
  - Mobile-first approach
  - Adaptive layouts for tablets and desktops
  - Touch-optimized interactions
  
- **Dark Mode Default**
  - Eye-friendly dark theme
  - Reduced blue light exposure
  - Perfect for extended reading sessions

#### Animation & Interaction
- **Tailwind CSS Animations** — Smooth transitions and micro-interactions
- **Loading States** — Visual feedback during data fetches
- **Skeleton Screens** — Content placeholders during loading
- **Hover Effects** — Interactive button and card responses

#### Accessibility Standards
- **ARIA Labels** — Screen reader compatibility
- **Keyboard Navigation** — Full site navigation without mouse
- **Focus Management** — Clear focus indicators
- **Color Contrast** — WCAG AA compliant

---

### 5. Article Engagement Features

Each news article provides comprehensive interaction options:

| Feature | Description | User Benefit |
|---------|-------------|--------------|
| **Like/Dislike System** | Community sentiment tracking | Gauge article reception |
| **Validation Details** | Transparent scoring breakdown | Understand credibility |
| **External Navigation** | Direct links to source articles | Verify original content |
| **Publication Timestamp** | Real-time date display | Assess content freshness |
| **Source Attribution** | Clear publisher labeling | Identify news origin |
| **Share Options** | Social media integration (future) | Spread verified news |

<div style="page-break-after: always;"></div>

---

## Technology Architecture

### Technology Stack Overview

The platform leverages modern web technologies to deliver a performant, scalable, and maintainable application.

---

### Frontend Layer

#### Core Framework
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **React** | 18.3.1 | UI Library | Component-based architecture, virtual DOM, large ecosystem |
| **TypeScript** | 5.8.2 | Programming Language | Type safety, better IDE support, reduced runtime errors |
| **Vite** | 5.4.15 | Build Tool | Lightning-fast HMR, optimized production builds, ES modules |

#### Styling & UI
| Technology | Version | Purpose | Key Features |
|------------|---------|---------|--------------|
| **Tailwind CSS** | 3.4.17 | CSS Framework | Utility-first approach, rapid prototyping, small bundle size |
| **Three.js** | 0.175.0 | 3D Graphics | WebGL rendering, particle systems, GPU acceleration |
| **Lucide React** | 0.344.0 | Icon Library | Modern icons, tree-shakeable, consistent design |

#### Routing & State
| Technology | Version | Purpose |
|------------|---------|---------|
| **React Router DOM** | 7.5.0 | Client-side routing |
| **React Hooks** | Built-in | State management |

---

### AI & External Services Layer

#### Artificial Intelligence
| Service | Model | Capabilities |
|---------|-------|--------------|
| **Google Gemini AI** | Gemini 2.5 Pro | Multi-modal analysis (text, images, PDFs), natural language understanding, file processing |

#### Authentication & Communication
| Service | Purpose | Integration Method |
|---------|---------|-------------------|
| **Google OAuth 2.0** | User authentication | @react-oauth/google (v0.12.1) |
| **EmailJS** | OTP email delivery | @emailjs/browser (v4.4.1) |

#### Data Sources
| API | Provider | Data Type | Update Frequency |
|-----|----------|-----------|------------------|
| **Spaceflight News API** | Public API | Space industry news | Real-time |
| **NASA API** | NASA | Official press releases | Daily |

---

### Supporting Libraries Layer

#### Document Processing
| Library | Version | Purpose | Use Case |
|---------|---------|---------|----------|
| **pdfjs-dist** | 2.16.105 | PDF parsing | Extract text from uploaded research papers |

#### Security & Validation
| Library | Version | Purpose |
|---------|---------|---------|
| **zxcvbn** | 4.4.2 | Password strength estimation |
| **jwt-decode** | 4.0.0 | JWT token parsing |

#### Browser APIs
| API | Purpose | Implementation |
|-----|---------|----------------|
| **Web Speech API** | Voice recognition & synthesis | webkitSpeechRecognition |
| **localStorage API** | Session & data persistence | Native browser storage |

---

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    User Interface Layer                  │
│  React 18 + TypeScript + Tailwind CSS + Three.js       │
└────────────────┬────────────────────────────────────────┘
                 │
┌────────────────┴────────────────────────────────────────┐
│              Application Logic Layer                     │
│  • Authentication (OAuth + OTP)                         │
│  • News Aggregation & Verification                      │
│  • AI Chatbot Management                                │
│  • State Management (React Hooks)                       │
└────────────────┬────────────────────────────────────────┘
                 │
┌────────────────┴────────────────────────────────────────┐
│              External Services Layer                     │
│  • Google Gemini API (AI Processing)                    │
│  • Spaceflight News API (News Data)                     │
│  • NASA API (Official Updates)                          │
│  • Google OAuth (Authentication)                        │
│  • EmailJS (Email Delivery)                             │
└─────────────────────────────────────────────────────────┘
```

---

### Performance Optimization

#### Build Optimization
- **Code Splitting** — Dynamic imports for chatbot and heavy components
- **Tree Shaking** — Unused code elimination via Vite
- **Asset Optimization** — Image compression and lazy loading
- **Minification** — Production bundle size reduction

#### Runtime Performance
- **Virtual DOM** — React's efficient rendering
- **Debounced Search** — Reduced API calls during user typing
- **Memoization** — React.memo for expensive components
- **GPU Acceleration** — Three.js leverages WebGL

#### Caching Strategy
- **localStorage** — User sessions and chat histories
- **API Response Caching** — Reduced redundant network requests
- **Asset Caching** — Service worker for static resources (future)

<div style="page-break-after: always;"></div>

---

## Installation & Setup

### System Requirements

| Requirement | Minimum Version | Recommended |
|-------------|----------------|-------------|
| **Node.js** | 18.0.0 | 20.x LTS |
| **npm** | 8.0.0 | 10.x |
| **Git** | 2.0 | Latest |
| **Browser** | Chrome 90+ | Chrome/Edge Latest |

---

### Installation Steps

#### Step 1: Clone Repository

```bash
git clone https://github.com/mansityagi01/Space-news-aggreagtor.git
cd Space-news-aggreagtor/project
```

#### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`, including:
- React, TypeScript, and Vite
- Tailwind CSS and Three.js
- Google Gemini SDK
- Authentication libraries
- PDF processing tools

#### Step 3: Environment Configuration

**A. Create Environment File**
```bash
cp .env.example .env
```

**B. Configure API Keys**

Open `.env` and add your credentials:

```env
# Google OAuth Client ID (from Google Cloud Console)
VITE_GOOGLE_CLIENT_ID="your-client-id.apps.googleusercontent.com"

# EmailJS Configuration (from EmailJS dashboard)
VITE_EMAILJS_SERVICE_ID="service_xxxxxxx"
VITE_EMAILJS_TEMPLATE_ID="template_xxxxxxx"
VITE_EMAILJS_PUBLIC_KEY="xxxxxxxxxxxx"

# Google Gemini API Key (from Google AI Studio)
VITE_GEMINI_API_KEY="AIzaSyXXXXXXXXXXXXXXXXXXXXXXXX"
```

---

### API Key Setup Guides

#### 1. Google OAuth Configuration

**Obtain Client ID:**

1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Navigate to: **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth 2.0 Client ID**
5. Select **Web application**
6. Add **Authorized JavaScript origins**:
   - `http://localhost:3000`
   - `http://localhost:5173`
   - Your production domain (when deploying)
7. Add **Authorized redirect URIs** (same as origins)
8. Click **Create** and copy the **Client ID**

**Security Note:** Keep Client Secret confidential; only use Client ID in frontend.

---

#### 2. EmailJS Configuration

**Setup Email Service:**

1. Visit [EmailJS](https://www.emailjs.com/)
2. Sign up for free account (500 emails/month free tier)
3. Navigate to **Email Services** → **Add New Service**
4. Choose provider (Gmail recommended)
5. Connect your email account
6. Note the **Service ID**

**Create Email Template:**

1. Go to **Email Templates** → **Create New Template**
2. Set up template with variables:
   ```
   Hello {{to_name}},
   
   Your OTP code is: {{otp}}
   
   This code expires in 10 minutes.
   
   Regards,
   {{from_name}}
   ```
3. Save and note the **Template ID**
4. Copy **Public Key** from Account settings

---

#### 3. Google Gemini AI Setup

**Obtain API Key:**

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with Google account
3. Click **Get API Key** → **Create API key**
4. Select your Google Cloud project
5. Copy the generated API key

**Rate Limits (Free Tier):**
- 60 requests per minute
- 1500 requests per day
- Suitable for development and testing

**Production Recommendation:**
- Implement backend proxy for API calls
- Never expose API keys in client-side code
- Use environment-specific keys

---

### Running the Application

#### Development Mode

```bash
npm run dev
```

**Expected Output:**
```
VITE v5.4.15  ready in 321 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h + enter to show help
```

Access the application at: `http://localhost:3000`

#### Production Build

```bash
npm run build
```

Optimized files will be generated in `dist/` folder.

#### Preview Production Build

```bash
npm run preview
```

Test production build locally before deployment.

---

### Deployment Guide

#### Netlify Deployment

1. Connect GitHub repository to Netlify
2. Configure build settings:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
   - **Node Version:** `18`
3. Add environment variables in Netlify dashboard
4. Deploy

#### Vercel Deployment

1. Import project from GitHub
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variables
6. Deploy

#### Environment Variables in Production

Ensure all five environment variables are added to hosting platform:
- `VITE_GOOGLE_CLIENT_ID`
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
- `VITE_GEMINI_API_KEY`

---

### Project Structure

```
Space-news-aggreagtor/
├── project/                          # Main application directory
│   ├── src/                          # Source code
│   │   ├── components/               # React components
│   │   │   ├── Chatbot.tsx          # AI chatbot (800+ lines)
│   │   │   └── SpaceBackground.tsx  # 3D particle system
│   │   ├── App.tsx                   # Main component (1300+ lines)
│   │   ├── main.tsx                  # Application entry point
│   │   ├── index.css                 # Global styles & Tailwind
│   │   └── vite-env.d.ts            # TypeScript declarations
│   │
│   ├── public/                       # Static assets
│   │   └── images/                   # Image resources
│   │
│   ├── .env                          # Environment variables (gitignored)
│   ├── .env.example                  # Template for .env
│   ├── .gitignore                    # Git ignore rules
│   ├── package.json                  # Dependencies & scripts
│   ├── vite.config.ts                # Vite configuration
│   ├── tsconfig.json                 # TypeScript config
│   ├── tsconfig.app.json             # App-specific TS config
│   ├── tsconfig.node.json            # Node-specific TS config
│   ├── tailwind.config.js            # Tailwind customization
│   ├── postcss.config.js             # PostCSS configuration
│   └── eslint.config.js              # ESLint rules
│
├── README.md                         # This documentation
└── package.json                      # Root workspace config
```

**Key Files:**
- **App.tsx:** Main application logic, authentication, news feed
- **Chatbot.tsx:** AI assistant with multi-modal capabilities
- **SpaceBackground.tsx:** Three.js 3D rendering component

<div style="page-break-after: always;"></div>

---

## Security & Best Practices

### Security Architecture

The platform implements multiple layers of security to protect user data and prevent unauthorized access.

---

### 1. Environment Variable Security

**Current Implementation:**
- All API keys stored in `.env` file (excluded from version control)
- Vite's `import.meta.env` for compile-time environment variable injection
- `.env.example` template for developers without exposing secrets

**Best Practices:**

| Practice | Implementation | Rationale |
|----------|----------------|-----------|
| **Never Commit `.env`** | Added to `.gitignore` | Prevents accidental key exposure |
| **Use Placeholders** | `.env.example` with dummy values | Guides setup without revealing secrets |
| **Rotate Keys Regularly** | Quarterly key rotation policy | Limits damage from potential breaches |
| **Environment-Specific Keys** | Separate keys for dev/staging/prod | Isolates environments |

**Production Recommendation:**
```
Current: Client-side API keys
Recommended: Backend proxy server
          ↓
    [Frontend] → [Backend API] → [External Services]
                    ↑
                Validates requests
                Implements rate limiting
                Secures API keys
```

---

### 2. Authentication Security

**OAuth 2.0 Implementation:**
- Google OAuth with PKCE (Proof Key for Code Exchange)
- No password storage on client side
- Leverages Google's security infrastructure
- Automatic token refresh handling

**OTP Verification System:**
- 6-digit randomly generated codes
- Time-limited validity (10 minutes)
- Single-use tokens
- Email delivery via encrypted SMTP

**Session Management:**
```typescript
// Current: localStorage (suitable for demo)
localStorage.setItem('user', JSON.stringify(userData));

// Production Recommendation: HTTP-only cookies
// Prevents XSS attacks, more secure
Set-Cookie: sessionId=...; HttpOnly; Secure; SameSite=Strict
```

---

### 3. Password Security

**Strength Validation:**
- **zxcvbn library** — Industry-standard password strength estimator
- Real-time feedback during registration
- Minimum requirements enforced
- Dictionary attack prevention

**Current Storage:** localStorage (demo purposes)
**Production Recommendation:** Server-side with bcrypt/argon2 hashing

```javascript
// Production implementation example
const bcrypt = require('bcrypt');
const saltRounds = 12;
const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
```

---

### 4. Data Protection

**Client-Side Protection:**
- Input sanitization for all user inputs
- XSS prevention through React's built-in escaping
- HTTPS-only cookies (production)
- Content Security Policy headers (recommended)

**API Security:**
- CORS configured for specific origins
- Rate limiting on API endpoints (future)
- Request validation middleware (future)

---

### 5. Production Deployment Checklist

**Before Going Live:**

- [ ] **HTTPS Enforcement**
  - Obtain SSL/TLS certificate (Let's Encrypt)
  - Force HTTPS redirects
  - Enable HSTS headers

- [ ] **Backend Implementation**
  - Create Node.js/Express proxy server
  - Move API keys to server environment
  - Implement authentication middleware

- [ ] **Rate Limiting**
  - Limit API requests per user
  - Implement exponential backoff
  - Add CAPTCHA for registration

- [ ] **Database Integration**
  - Replace localStorage with PostgreSQL/MongoDB
  - Implement proper user sessions
  - Add data encryption at rest

- [ ] **Monitoring & Logging**
  - Set up error tracking (Sentry)
  - Implement audit logs
  - Monitor API usage

- [ ] **Code Security**
  - Run `npm audit` regularly
  - Update dependencies
  - Enable Dependabot alerts

---

### 6. Vulnerability Prevention

**Common Attack Vectors:**

| Attack Type | Current Protection | Future Enhancement |
|-------------|-------------------|-------------------|
| **XSS** | React's auto-escaping | Content Security Policy |
| **CSRF** | SameSite cookies | CSRF tokens |
| **SQL Injection** | N/A (no SQL database) | Parameterized queries |
| **API Key Exposure** | .gitignore, .env | Backend proxy |
| **Brute Force** | OAuth rate limits | Account lockout |
| **Man-in-the-Middle** | HTTPS (production) | Certificate pinning |

---

### 7. Compliance Considerations

**GDPR Compliance (if serving EU users):**
- User consent for data collection
- Right to data deletion
- Data portability
- Privacy policy disclosure

**CCPA Compliance (California users):**
- Transparent data usage
- Opt-out mechanisms
- Do Not Sell My Data options

<div style="page-break-after: always;"></div>

---

## Troubleshooting Guide

### Common Issues & Solutions

#### Issue 1: Google OAuth Authentication Failure

**Symptoms:**
- "OAuth error" message on login
- Redirect loop after Google sign-in
- Console error: `OAuth2 redirect URI mismatch`

**Solutions:**

| Step | Action | Verification |
|------|--------|--------------|
| 1 | Verify Client ID in `.env` matches Google Cloud Console | Check first 20 characters |
| 2 | Confirm authorized JavaScript origins include your URL | `http://localhost:3000` |
| 3 | Clear browser cache and cookies | Use Ctrl+Shift+Delete |
| 4 | Try incognito/private browsing mode | Eliminates extension conflicts |
| 5 | Check browser console for detailed error | Note error code |

---

#### Issue 2: OTP Emails Not Delivering

**Symptoms:**
- "Email sent" message but no email received
- EmailJS errors in console
- Registration stuck on OTP screen

**Solutions:**

| Problem | Diagnosis | Fix |
|---------|-----------|-----|
| Wrong credentials | Check EmailJS dashboard | Verify Service ID, Template ID, Public Key |
| Template variables missing | Review email template | Add `{{to_name}}`, `{{otp}}`, `{{from_name}}` |
| Spam folder | Check user's spam/junk | Whitelist sender email |
| Rate limit exceeded | EmailJS free tier: 500/month | Upgrade plan or wait |
| Email service disconnected | EmailJS dashboard shows warning | Reconnect email account |

---

#### Issue 3: AI Chatbot Not Responding

**Symptoms:**
- "Cosmic signals are weak" error message
- Loading animation never completes
- Console error: `404` or `API key invalid`

**Solutions:**

```javascript
// Debug steps:
1. Check Gemini API key in .env
   → Should start with "AIzaSy"
   
2. Verify API key in Google AI Studio
   → API Keys section → Check status
   
3. Check rate limits (Free tier):
   → 60 requests/minute
   → 1500 requests/day
   
4. Browser console error codes:
   → 401: Invalid API key
   → 404: Model not found
   → 429: Rate limit exceeded
   → 500: Server error (try again)
```

**Model Configuration:**
- Ensure using `gemini-1.5-pro-latest` model
- Older models (`gemini-pro`, `gemini-pro-vision`) are deprecated

---

#### Issue 4: Build/Deployment Errors

**Symptoms:**
- `npm run build` fails
- TypeScript compilation errors
- Missing module errors

**Solutions:**

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Check Node version
node --version  # Should be >= 18.0.0

# Run TypeScript check
npm run lint

# Check for outdated dependencies
npm outdated

# Build with verbose logging
npm run build -- --verbose
```

---

#### Issue 5: 3D Background Not Rendering

**Symptoms:**
- Black screen instead of star field
- Console error: `THREE is not defined`
- Performance issues/lag

**Solutions:**

| Issue | Cause | Resolution |
|-------|-------|------------|
| WebGL not supported | Old browser | Update to Chrome 90+ |
| GPU limitations | Integrated graphics | Reduce particle count |
| Three.js not loaded | Import error | Check network tab |
| Performance lag | Too many particles | Optimize render loop |

---

### Debug Mode

Enable verbose logging for troubleshooting:

```javascript
// Add to .env
VITE_DEBUG_MODE=true

// Or in browser console:
localStorage.setItem('debug', 'true');
```

---

## Future Roadmap

### Short-Term Goals (3-6 months)

#### 1. Blockchain Integration for News Verification
**Objective:** Implement immutable news validation records

**Technical Approach:**
- **Blockchain Platform:** Ethereum or Polygon (lower gas fees)
- **Smart Contract:** Solidity contract for storing verification hashes
- **IPFS Integration:** Decentralized storage for article content
- **Verification Flow:**
  ```
  Article Published → AI Verification → Hash Generated 
  → Stored on Blockchain → Immutable Record
  ```

**Benefits:**
- Tamper-proof verification history
- Transparent audit trail
- Decentralized trust mechanism
- Permanent credibility tracking

---

#### 2. Backend API Development
**Components:**
- Node.js/Express server
- PostgreSQL database
- Redis caching layer
- JWT authentication

**Features:**
- Secure API key management
- User account persistence
- Advanced analytics
- Rate limiting middleware

---

### Mid-Term Goals (6-12 months)

#### 3. Enhanced Features

| Feature | Description | Technology |
|---------|-------------|------------|
| **User Profiles** | Customizable dashboards, saved preferences | React + PostgreSQL |
| **Bookmark System** | Save and organize favorite articles | IndexedDB + Backend |
| **Notifications** | Real-time alerts for breaking news | Firebase Cloud Messaging |
| **Social Sharing** | Share verified articles to social media | Web Share API |
| **Advanced Filtering** | Date ranges, source types, topics | Elasticsearch |

---

#### 4. Mobile Application
**Platform:** React Native
**Features:**
- Native push notifications
- Offline reading mode
- Optimized mobile chatbot UI
- Biometric authentication

---

### Long-Term Vision (12+ months)

#### 5. Collaborative Features
- User comments and discussions
- Expert verification contributions
- Community moderation system
- Reputation scoring for contributors

#### 6. AI Enhancements
- Multi-language support (50+ languages)
- Voice assistant (Alexa/Google Home integration)
- Automated fact-checking against historical data
- Predictive news trending

#### 7. Premium Features
- Ad-free experience
- Advanced analytics dashboard
- API access for developers
- White-label solutions for institutions

---

## Contributing Guidelines

### How to Contribute

We welcome contributions from the community! Here's how you can help:

#### 1. Code Contributions

```bash
# Fork repository
git clone https://github.com/your-username/Space-news-aggreagtor.git

# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git commit -m "feat: add amazing feature"

# Push to your fork
git push origin feature/your-feature-name

# Open Pull Request on GitHub
```

#### 2. Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: bug fix
docs: documentation changes
style: formatting, missing semicolons
refactor: code restructuring
test: adding tests
chore: maintenance tasks
```

#### 3. Code Standards

- **TypeScript:** Use strict mode, avoid `any` types
- **React:** Functional components, hooks over classes
- **Styling:** Tailwind utility classes, avoid inline styles
- **Testing:** Write unit tests for new features
- **Documentation:** Add JSDoc comments for complex functions

---

## License & Legal

### MIT License

```
Copyright (c) 2024 Mansi Tyagi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Author & Contact

<div align="center">

### Mansi Tyagi
**Full-Stack Developer | AI Enthusiast | Space Technology Advocate**

---

**GitHub:** [@mansityagi01](https://github.com/mansityagi01)  
**Project Repository:** [Space-news-aggreagtor](https://github.com/mansityagi01/Space-news-aggreagtor)  
**LinkedIn:** [Connect with me](https://linkedin.com/in/mansityagi01)  

---

### Project Links

🔗 **Live Demo:** [Coming Soon]  
📖 **Documentation:** [GitHub Wiki](https://github.com/mansityagi01/Space-news-aggreagtor/wiki)  
🐛 **Report Issues:** [GitHub Issues](https://github.com/mansityagi01/Space-news-aggreagtor/issues)  
💡 **Feature Requests:** [GitHub Discussions](https://github.com/mansityagi01/Space-news-aggreagtor/discussions)  

---

### Support

If you find this project helpful, please consider:
- ⭐ **Starring the repository**
- 🐛 **Reporting bugs**
- 💡 **Suggesting features**
- 📝 **Contributing code**
- 📢 **Sharing with others**

</div>

---

## Acknowledgments

### Technology Partners

| Organization | Contribution | Gratitude |
|--------------|--------------|-----------|
| **Google** | Gemini AI, OAuth, Cloud Services | AI capabilities, secure authentication |
| **NASA** | Official news feeds, API access | Authoritative space data |
| **Spaceflight News API** | Global space industry coverage | Comprehensive news aggregation |
| **EmailJS** | Email delivery infrastructure | Reliable OTP system |
| **Three.js Team** | 3D graphics library | Immersive visual experience |
| **Unsplash** | High-quality space imagery | Beautiful fallback images |
| **React Community** | Open-source tools & libraries | Robust frontend framework |
| **Tailwind Labs** | CSS framework | Rapid UI development |
| **Vite Team** | Build tooling | Lightning-fast development |

---

### Inspiration

This project was inspired by the need for trustworthy information in an age of digital misinformation. Special thanks to:

- Space journalism pioneers who risk their careers for truth
- Open-source contributors who make projects like this possible
- Space agencies (NASA, ESA, JAXA) for making data publicly accessible
- The global space enthusiast community

---

<div align="center">

### Made with ❤️ and a passion for space exploration

---

**"Truth is the foundation of all knowledge and the cement of all societies."**  
*— John Dryden*

---

© 2024 Mansi Tyagi. All Rights Reserved.

<div style="page-break-after: always;"></div>

**END OF DOCUMENT**

</div>