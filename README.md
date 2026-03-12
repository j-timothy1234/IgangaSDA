# Iganga SDA Primary School - Official Website

![Iganga SDA Primary School](assets/images/favicon.ico.jpg)

A modern, responsive web application for Iganga SDA Primary School featuring an intelligent AI-powered chatbot, comprehensive school information, and interactive student engagement tools.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Usage](#usage)
- [Features in Detail](#features-in-detail)
- [Directory Structure](#directory-structure)
- [Development](#development)
- [Browser Support](#browser-support)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

Iganga SDA Primary School's official website serves as a comprehensive digital platform providing information about the school's academic programs, facilities, staff, and student activities. The website features an advanced AI-powered chatbot that intelligently responds to visitor inquiries about admissions, academics, school life, and other pertinent information.

**School Name:** Iganga SDA Primary School  
**Website URL:** Available on local XAMPP server  
**Last Updated:** March 2026

## ✨ Features

### Core Website Features
- **Responsive Design** - Mobile-first approach ensuring optimal viewing across all devices
- **Modern UI/UX** - Clean, professional interface using Bootstrap 5 framework
- **Fast Navigation** - Intuitive navigation bar with quick access to all sections
- **Image Gallery** - Showcase of school facilities, events, and student projects
- **Contact Form** - Direct communication channel for inquiries
- **Staff Directory** - Complete listing of school personnel
- **Admission Information** - Comprehensive admissions process details

### AI-Powered Chatbot
The website includes an advanced conversational AI assistant with:
- **Natural Language Processing (NLP)** - Understands user queries without keyword dependencies
- **Semantic Understanding** - TF-IDF based similarity matching
- **Word Embeddings** - Cosine similarity for contextual comprehension
- **Intent Detection** - Identifies user intentions from natural language
- **Entity Extraction** - Recognizes specific information (dates, names, departments)
- **Knowledge Base** - Comprehensive school information database
- **Context Awareness** - Maintains conversation history for coherent responses
- **Confidence Scoring** - Provides reliability metrics for answers
- **Multi-language Support Ready** - Extensible architecture for additional languages

## 🛠️ Technology Stack

| Category | Technology |
|----------|-----------|
| **Frontend Framework** | HTML5, CSS3, JavaScript (ES6+) |
| **UI Framework** | Bootstrap 5.3.0 |
| **Icons** | Font Awesome 6.4.0 |
| **Typography** | Google Fonts (Inter) |
| **AI/ML** | Advanced NLP Engine (Custom) |
| **Server** | XAMPP (Apache, PHP) |
| **Version Control** | Git |
| **Development Tools** | VS Code |

## 📁 Project Structure

```
IgangaSDA/
├── index.html                          # Main entry point with redirect
├── README.md                           # This file
├── .git/                               # Git version control
├── .github/                            # GitHub configuration
├── .vscode/                            # VS Code settings
├── assets/                             # Static assets
│   ├── administration/                 # Admin photos
│   ├── best-students/                  # Student achievements
│   ├── facilities/                     # School facilities images
│   ├── gallery/                        # General gallery images
│   ├── images/                         # Main image directory
│   ├── school-activities/              # Activity photos
│   ├── student-projects/               # Student project showcases
│   ├── css/
│   │   └── global.css                  # Global stylesheet
│   └── js/
│       └── global.js                   # Global JavaScript utilities
├── home/                               # Homepage
│   ├── index.html
│   ├── index.css
│   ├── index.js
│   └── images/                         # Homepage-specific images
├── aboutus/                            # About Us page
│   ├── aboutus.html
│   ├── aboutus.css
│   └── aboutus.js
├── academics/                          # Academics section
│   ├── academics.html
│   ├── academics.css
│   └── academics.js
├── admissions/                         # Admissions information
│   ├── admissions.html
│   ├── admissions.css
│   └── admissions.js
├── activities/                         # School activities
│   ├── activities.html
│   ├── activities.css
│   └── activities.js
├── staff/                              # Staff directory
│   ├── staff.html
│   ├── staff.css
│   └── staff.js
├── gallery-page/                       # Photo gallery
│   ├── gallery.html
│   ├── gallery.css
│   ├── gallery.js
│   └── images/
│       ├── classes/
│       ├── events/
│       └── school-compund/
├── contact/                            # Contact page
│   ├── contact.html
│   ├── contact.css
│   └── contact.js
├── downloads/                          # Downloadable resources
├── includes/                           # Shared components
│   ├── nav.html                        # Navigation component
│   ├── nav.css
│   ├── nav.js
│   ├── footer.html                     # Footer component
│   ├── footer.css
│   └── footer.js
└── chatbot/                            # AI Chatbot system
    ├── chatbot.html                    # Chatbot UI
    ├── chatbot.css                     # Chatbot styling
    ├── chatbot.js                      # Main chatbot controller
    ├── nlp-engine.js                   # NLP engine (core AI)
    ├── advanced-knowledge-base.js      # Knowledge base data
    ├── chatbot-data.js                 # Chatbot configuration
    ├── chatbot-enhanced-integration.js # Integration layer
    ├── page-data-extractor.js          # Extract page content for context
    ├── semantic-query-analyzer.js      # Query analysis
    ├── semantic-entity-extractor.js    # Entity recognition
    ├── unified-response-engine.js      # Response generation
    ├── DIAGNOSTIC_DEBUG.js             # Debugging utilities
    └── test files/                     # Testing and diagnostics
```

## 🚀 Getting Started

### Prerequisites

- XAMPP (Apache, PHP) - For local server
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Git - For version control
- Text editor or IDE (VS Code recommended)

### Installation

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd IgangaSDA
   ```

2. **Deploy to XAMPP**
   - Copy the `IgangaSDA` folder to `C:\xampp\htdocs\`
   - Ensure Apache is running in XAMPP Control Panel

3. **Access the Website**
   ```
   http://localhost/IgangaSDA/
   ```

4. **Development Setup** (Optional)
   - Open the project in VS Code
   - Install recommended extensions from `.vscode/` settings
   - Use Git for version control

## 📖 Usage

### Navigating the Website

1. **Home** - Landing page with school overview and highlights
2. **About Us** - School history, mission, and vision
3. **Academics** - Course offerings and academic programs
4. **Admissions** - Application process and requirements
5. **Activities** - Extracurricular programs and events
6. **Staff** - Faculty and administration directory
7. **Gallery** - Photo gallery of school facilities and events
8. **Contact** - Communication form and contact information
9. **Downloads** - Downloadable resources and documents

### Using the AI Chatbot

The chatbot appears as a floating widget and can be accessed from any page:

1. **Click** the chatbot icon to open the conversation panel
2. **Type** your question in natural language
3. **Receive** AI-powered responses about:
   - Admissions and enrollment
   - Academic programs
   - School facilities and location
   - Staff directory
   - Calendar and events
   - General school information

### Chatbot Capabilities

- Understands natural questions without keyword dependencies
- Provides contextual responses based on conversation history
- Extracts specific information (dates, names, departments)
- Detects user intent and routes to relevant information
- Offers confidence scores for response reliability

## 🧠 Features in Detail

### AI-Powered Chatbot Engine

The chatbot system comprises six main components:

#### 1. **Natural Language Processing Engine** (`nlp-engine.js`)
- **TF-IDF Similarity**: Compares user queries with knowledge base
- **Word Embeddings**: Uses pre-computed semantic representations
- **Cosine Similarity**: Measures semantic closeness between texts
- **Intent Detection**: Identifies user goals without keywords
- **Entity Extraction**: Recognizes specific information types
- **Context Awareness**: Maintains conversation history for coherent exchanges

#### 2. **Knowledge Base** (`advanced-knowledge-base.js`)
- Comprehensive school information database
- FAQs about admissions, academics, and facilities
- Staff information and contact details
- Calendar and event information
- Program descriptions
- Location and accessibility information

#### 3. **Query Analyzer** (`semantic-query-analyzer.js`)
- Normalizes user input
- Detects query intent
- Identifies entities
- Assigns confidence scores

#### 4. **Entity Extractor** (`semantic-entity-extractor.js`)
- Recognizes dates and times
- Identifies names and roles
- Extracts department information
- Detects location references

#### 5. **Response Engine** (`unified-response-engine.js`)
- Selects best matching responses
- Generates contextual replies
- Formats responses for readability
- Provides follow-up suggestions

#### 6. **Integration Layer** (`chatbot-enhanced-integration.js`)
- Integrates with page content
- Handles user interactions
- Manages chat history
- Stores context and preferences

### Responsive Design

The website uses Bootstrap 5 framework for:
- Mobile-first responsive layouts
- Touch-friendly interface
- Accessible components
- Cross-browser compatibility

### Global Styling System

CSS custom properties (variables) ensure consistent theming:
- Primary blue: `#1E3A8A`
- Secondary blue: `#3B82F6`
- Light blue backgrounds: `#EFF6FF`
- Professional typography with Inter font

## 📂 Directory Structure Details

### Assets Directory
- **CSS**: Global styles and reusable components
- **JavaScript**: Global utilities and helper functions
- **Images**: 
  - Institution photos (administration, facilities)
  - Student achievements (best-students)
  - Event coverage (school-activities)
  - Student projects showcase
  - General gallery assets

### Page Directories
Each section follows a consistent pattern:
```
section/
├── section.html         # HTML markup
├── section.css          # Page-specific styles
└── section.js           # Interactive functionality
```

### Includes
Shared components loaded across all pages:
- **Navigation**: Responsive navbar with logo
- **Footer**: Site footer with links and information

## 🔧 Development

### Adding New Pages

1. Create a new folder: `new-section/`
2. Create files: `new-section.html`, `new-section.css`, `new-section.js`
3. Link in navigation (`includes/nav.html`)
4. Use Bootstrap grid system for responsive layout
5. Include global CSS and scripts

### Updating Chatbot Knowledge Base

1. Edit `chatbot/advanced-knowledge-base.js`
2. Add new FAQ or information entry
3. Ensure proper formatting and JSON structure
4. Test responses via chatbot interface

### Styling Guidelines

- Use CSS custom properties from `global.css`
- Follow BEM naming conventions for classes
- Ensure mobile responsiveness
- Test on multiple screen sizes
- Maintain accessibility standards (WCAG 2.1)

### Code Standards

- **JavaScript**: ES6+ standards
- **HTML**: Semantic HTML5
- **CSS**: Mobile-first approach
- **Comments**: Document complex logic clearly
- **Accessibility**: ARIA labels where appropriate

## 🌐 Browser Support

- **Chrome**: Latest 2 versions
- **Firefox**: Latest 2 versions
- **Safari**: Latest 2 versions
- **Edge**: Latest 2 versions
- **Mobile Browsers**: iOS Safari, Chrome Mobile

## 📱 Responsive Breakpoints

- **Extra Small**: < 576px
- **Small**: ≥ 576px
- **Medium**: ≥ 768px
- **Large**: ≥ 992px
- **Extra Large**: ≥ 1200px

## 🤝 Contributing

### Development Workflow

1. Create a feature branch
   ```bash
   git checkout -b feature/feature-name
   ```

2. Make changes and test thoroughly
   ```bash
   git add .
   git commit -m "Add: Description of changes"
   ```

3. Push to repository
   ```bash
   git push origin feature/feature-name
   ```

4. Create Pull Request with detailed description

### Commit Message Guidelines

- **Add**: New features or files
- **Fix**: Bug fixes
- **Update**: Modifications to existing code
- **Remove**: Deletion of features or files
- **Docs**: Documentation updates
- **Style**: Code style changes
- **Refactor**: Code restructuring

## 🐛 Debugging

### Chatbot Debugging

The chatbot includes diagnostic tools:
- `DIAGNOSTIC_DEBUG.js` - Debugging utilities
- `DEBUG_PANEL_SNIPPET.html` - Debug interface
- `INITIALIZATION_TEST.html` - Initialization testing
- Browser console for error tracking

Enable debugging to trace:
- Query processing steps
- Intent detection results
- Entity extraction details
- Response selection logic

### Browser DevTools

Use Chrome/Firefox DevTools to:
- Debug JavaScript errors
- Inspect responsive layout
- Monitor network requests
- Analyze performance

## 🔒 Security Considerations

- Validate all form inputs before processing
- Implement CSRF protection for forms
- Use HTTPS in production
- Regularly update dependencies
- Store sensitive information securely
- Follow OWASP guidelines

## 📊 Performance Optimization

- Lazy load images
- Minimize CSS and JavaScript
- Use CDN for external libraries
- Implement caching strategies
- Optimize chatbot knowledge base queries

## 📝 License

This project is the property of Iganga SDA Primary School. All rights reserved.

## 📞 Support and Contact

For technical issues, feature requests, or inquiries:

- **Email**: [School contact information]
- **Website**: Available on local server
- **Phone**: [School phone number]

## 📚 Additional Resources

- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.0/)
- [Font Awesome Icons](https://fontawesome.com/)
- [Google Fonts](https://fonts.google.com/)
- [Web Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)

## ✅ Maintenance Checklist

- [ ] Test all links monthly
- [ ] Update event information regularly
- [ ] Verify chatbot responses accuracy
- [ ] Check browser compatibility
- [ ] Monitor website performance
- [ ] Backup database regularly
- [ ] Update security patches
- [ ] Optimize images and media

## 🎓 Credits

**Developed for**: Iganga SDA Primary School  
**Last Updated**: March 2026  
**Technology Stack**: HTML5, CSS3, JavaScript, Bootstrap 5

---

**Note**: This is a comprehensive school website with advanced AI integration. For local development, ensure XAMPP is properly configured with Apache running on port 80.
