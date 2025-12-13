# Quiz Application - Test Your Knowledge

An interactive quiz application built with React, TypeScript, and Vite. Features a beautiful UI design with gradient effects, smooth animations, and responsive layout.

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd quiz-ui
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Build for production
```bash
npm run build
```

5. Preview production build
```bash
npm run preview
```

The application will be available at `http://localhost:5173`

## 🛠️ Tech Stack Used

- **React 18** - UI library for building component-based interfaces
- **TypeScript** - Type-safe JavaScript for better developer experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS 3.4.17** - Utility-first CSS framework for styling
- **PostCSS & Autoprefixer** - CSS processing and vendor prefixing

## ✨ Key Features Implemented

### Core Functionality
- ✅ **Interactive Quiz Flow** - Multi-question quiz with navigation
- ✅ **Question Navigation** - Previous/Next buttons with proper state management
- ✅ **Answer Selection** - Click to select answers with visual feedback
- ✅ **Progress Tracking** - Visual progress bar showing current question
- ✅ **Score Calculation** - Final score display with percentage
- ✅ **Restart Capability** - Ability to restart the quiz

### UI/UX Features
- ✅ **Gradient Text Effect** - Custom gradient on title using CSS clipping
- ✅ **Glassmorphism Design** - Frosted glass effect on main card
- ✅ **Smooth Transitions** - Animated state changes and hover effects
- ✅ **Responsive Layout** - Works on different screen sizes
- ✅ **Custom Border Styling** - Bordered title box matching design specs
- ✅ **Color-Coded Feedback** - Green border for selected options
- ✅ **Mascot Integration** - "Best of Luck" paw mascot positioned outside card

### Design Implementation
- ✅ **Custom Typography** - DM Serif Display font (italic, 90px)
- ✅ **Precise Dimensions** - 1542px × 856px container with 42px border radius
- ✅ **Custom Padding** - 80px vertical, 120px horizontal
- ✅ **Custom Background** - Linear gradient (107.96deg) with specific colors
- ✅ **SVG/PNG Assets** - Integrated mascot images from assets folder

### Code Quality
- ✅ **TypeScript Interfaces** - Proper type definitions for all data structures
- ✅ **Component Organization** - Separated sub-components (ProgressBar, OptionButton)
- ✅ **Clean Code Structure** - Well-commented and organized code
- ✅ **State Management** - Proper React hooks usage (useState)

## 📋 Assumptions Made

1. **Quiz Data Structure** - Assumed a simple array of questions with predefined options and correct answers
2. **Linear Flow** - Quiz follows a linear path (question 1 → 2 → 3 → 4 → results)
3. **Single Answer** - Each question has only one correct answer
4. **No Persistence** - Quiz state is not saved to localStorage (resets on page refresh)
5. **Static Questions** - Questions are hardcoded in the component (not fetched from API)
6. **Desktop-First Design** - Primary focus on desktop experience with basic mobile responsiveness
7. **Font Availability** - Assumed DM Serif Display font is loaded via Google Fonts or similar
8. **Browser Support** - Targeted modern browsers with CSS clip-path and backdrop-filter support

## ⏱️ Time Spent on Assignment

**Total Time: ~6-8 hours**

- **Setup & Configuration** (1 hour)
  - Vite + React + TypeScript setup
  - Tailwind CSS configuration
  - Project structure organization

- **Component Development** (2-3 hours)
  - QuizCard main component
  - ProgressBar sub-component
  - OptionButton sub-component
  - State management implementation

- **Styling & Design** (2-3 hours)
  - Custom gradient text effect
  - Glassmorphism card design
  - Border styling and layout
  - Button states and transitions
  - Responsive adjustments

- **Image Integration & Final Polish** (1 hour)
  - SVG/PNG asset integration
  - Mascot positioning
  - Fine-tuning spacing and alignment
  - Cross-browser testing

- **Documentation** (30 minutes)
  - README updates
  - Code comments
  - Final review

## 📁 Project Structure

```
quiz-ui/
├── src/
│   ├── assets/           # Images (Group.png, zcXoe8rni 1.svg)
│   ├── components/       # React components
│   │   └── QuizCard.tsx  # Main quiz component
│   ├── App.tsx           # Root component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── tailwind.config.js    # Tailwind configuration
├── vite.config.ts        # Vite configuration
└── README.md            # This file
```

## 🎨 Design Decisions

1. **Component-Based Architecture** - Separated concerns into reusable components
2. **Type Safety** - Used TypeScript interfaces for better code reliability
3. **Utility-First Styling** - Leveraged Tailwind CSS for rapid styling
4. **Inline Critical Styles** - Used inline styles for complex gradient effects
5. **Semantic HTML** - Used appropriate HTML elements for accessibility

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📝 Notes

- The quiz data is currently hardcoded but can easily be replaced with API calls
- Progress is not persisted; refreshing the page resets the quiz
- The design is optimized for modern browsers supporting CSS backdrop-filter

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
