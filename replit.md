# Rakhi Compatibility Test

## Overview

The Rakhi Compatibility Test is a festive single-page web application celebrating Raksha Bandhan (the Hindu festival honoring sibling bonds). It's an interactive quiz game where users answer 8-10 multiple choice questions about their sibling to receive a playful "compatibility score" with humorous results and personalized sibling titles. The app features vibrant Raksha Bandhan-themed colors, smooth animations, and cultural elements like rakhi decorations, sweets, and threads.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single-Page Application (SPA)** - Pure client-side implementation using vanilla HTML, CSS, and JavaScript
- **Section-Based Navigation** - Three main sections (landing, quiz, results) managed through CSS class toggles and JavaScript state management
- **Progressive Enhancement** - Core functionality works without JavaScript, enhanced features require JS
- **Mobile-First Responsive Design** - CSS media queries ensure optimal experience across devices

### State Management
- **Dynamic Question Generation** - Template-based system generates unique question sets for each quiz session
- **Question Categories** - 5 categories (food, entertainment, personality, dreams, habits) with multiple question variants
- **Answer Randomization** - Both question selection and answer order are randomized for maximum variety
- **LocalStorage Integration** - Persistent storage for quiz results to maintain state across page refreshes
- **Score Calculation Logic** - Percentage-based scoring with predefined thresholds for result categories

### User Interface Design
- **Enhanced Animation System** - Complex keyframe animations including sparkles, magical particles, floating hearts, and rainbow effects
- **Interactive Decorations** - Clickable background elements with bounce, shake, and glow effects on hover/click
- **Dynamic Visual Effects** - Magical particles, floating hearts, confetti, and shimmer effects throughout user interactions
- **Progress Tracking** - Animated progress bars with shine effects and visual progress indicators
- **Enhanced Button Effects** - Rainbow gradients, sliding highlights, scale transforms, and particle effects on interaction
- **Accessibility Features** - Semantic HTML structure, tooltips, and keyboard navigation support

### Media Integration
- **Background Music System** - Optional festive audio with user-controlled toggle functionality
- **Visual Effects** - Confetti animations and floating decorative elements
- **Font Integration** - Google Fonts (Baloo 2) for festive typography
- **Icon System** - Font Awesome icons combined with emoji decorations
- **Social Sharing** - Native web share API with deployed URL inclusion for result sharing

### Performance Optimizations
- **CSS-Only Animations** - Hardware-accelerated transitions and effects
- **Minimal JavaScript Footprint** - Vanilla JS implementation without frameworks
- **Resource Preloading** - Font and external resource preconnection
- **Efficient DOM Manipulation** - Event delegation and minimal reflows

## External Dependencies

### Font Services
- **Google Fonts** - Baloo 2 font family for festive typography
- **Font Awesome** - Icon library (v6.0.0) for UI elements like music toggle

### Audio Features
- **Web Audio API** - For background music playback and controls
- **Navigator Share API** - For native sharing functionality on supported devices

### Browser APIs
- **LocalStorage API** - For persistent result storage
- **CSS Animation API** - For hardware-accelerated visual effects
- **Viewport Meta API** - For responsive mobile optimization

### Development Tools
- **CSS Custom Properties** - For theme consistency and maintainability
- **ES6+ JavaScript** - Modern JavaScript features for cleaner code
- **Semantic HTML5** - For accessibility and SEO optimization