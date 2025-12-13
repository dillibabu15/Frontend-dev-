# Quiz Application - Frontend Development

## 👨‍💻 Author Information
**Name:** D Dilli Babu  
**Registration Number:** RA2211003040032

---

## 📝 Project Overview
An interactive quiz application built with React, TypeScript, and Vite. The application features a modern UI with gradient designs, smooth animations, and an engaging user experience for testing knowledge through multiple-choice questions.

---

## ✨ Features
- **Interactive Quiz Flow**: Multi-question quiz with progress tracking
- **Modern UI Design**: 
  - Custom gradient backgrounds and text effects
  - Glassmorphism card design with backdrop blur
  - Smooth transitions and animations
  - Responsive layout
- **Progress Tracking**: Visual progress bar showing current question
- **Real-time Feedback**: 
  - Green border for selected options
  - Score calculation and percentage display
- **Custom Typography**: DM Serif Display font for elegant headings
- **Decorative Elements**: SVG mascot images (Best of Luck message and paw)
- **Navigation**: Forward/backward navigation between questions
- **Result Screen**: Final score display with gradient text styling
- **Restart Functionality**: Option to restart the quiz

---

## 🛠️ Tech Stack
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **PostCSS** - CSS processing tool
- **Autoprefixer** - CSS vendor prefixing

---

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps
1. Clone the repository:
```bash
git clone <repository-url>
cd "Frontend-dev-"
```

2. Navigate to the quiz-ui directory:
```bash
cd quiz-ui
```

3. Install dependencies:
```bash
npm install
```

4. Install Tailwind CSS and dependencies:
```bash
npm install -D tailwindcss@3.4.17 postcss autoprefixer
```

5. Start the development server:
```bash
npm run dev
```

6. Open your browser and navigate to the local development URL (usually `http://localhost:5173`)

---

## 🎯 Usage

### Running the Application
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Structure
```
Frontend-dev-/
├── quiz-ui/
│   ├── src/
│   │   ├── components/
│   │   │   ├── QuizCard.tsx        # Main quiz component
│   │   │   └── ScoreScreen.tsx     # Score display component
│   │   ├── assets/
│   │   │   ├── Group.svg           # Best of Luck message SVG
│   │   │   └── zcXoe8rni 1.svg    # Paw image SVG
│   │   ├── App.tsx                 # Root component
│   │   ├── main.tsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── README.md
└── README.md
```

---

## 🎨 Design Specifications

### Color Palette
- **Background Gradient**: `linear-gradient(107.96deg, #BECFEE 0%, #71C6E2 50%, #D9F4FA 75%, #BECFEE 100%)`
- **Text Gradient**: `linear-gradient(90deg, #15313D 0%, #3CABDA 100%)`
- **Selected Option**: `#10B981` (Green)
- **Primary Text**: `#15313D`

### Typography
- **Heading Font**: DM Serif Display (90px, italic, -4px letter spacing)
- **Font Sizes**: 
  - Title: 90px
  - Score: text-9xl
  - Questions: text-xl

### Component Dimensions
- **Main Card**: 1542px × 856px (42px border radius)
- **Question/Answer Cards**: 896px × 78px (10px border radius)

---

## 🚀 Key Features Implemented

### QuizCard Component
- State management for quiz flow
- Question navigation (forward/backward)
- Option selection with visual feedback
- Score calculation
- Conditional rendering for quiz and result screens

### Styling Features
- Gradient text effects using CSS
- Glassmorphism effects with backdrop blur
- Custom shadow effects
- Responsive padding and spacing
- SVG asset integration

### User Experience
- Disabled navigation when no option is selected
- Previous button disabled on first question
- Submit button on last question
- Smooth transitions between states
- Visual feedback for user actions

---

## 📊 Quiz Data Structure
```typescript
interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}
```

---

## 🔧 Configuration Files

### Tailwind Config
Custom configuration for project-specific styling needs.

### TypeScript Config
Strict type checking enabled for better code quality.

### Vite Config
Optimized build configuration with React plugin.

---

## 🐛 Known Issues & Solutions
- **SVG Images Not Visible**: Ensure `overflow-visible` is set on parent container
- **Background Not Changing**: Background control moved to App.tsx for proper state management
- **Gradient Text**: Use `-webkit-background-clip: text` for proper gradient text rendering

---

## 📈 Future Enhancements
- [ ] Add timer for each question
- [ ] Implement question categories
- [ ] Add difficulty levels
- [ ] Store quiz history using local storage
- [ ] Add sound effects for correct/incorrect answers
- [ ] Implement leaderboard functionality
- [ ] Add more question types (true/false, multiple correct answers)
- [ ] Mobile responsiveness improvements

---

## 🤝 Contributing
This is a personal project for educational purposes. Feedback and suggestions are welcome.

---

## 📄 License
This project is created as part of academic coursework.

---

## 📞 Contact
**Name:** D Dilli Babu  
**Registration Number:** RA2211003040032

---

## 🙏 Acknowledgments
- Design inspiration from modern quiz applications
- Tailwind CSS for rapid UI development
- React community for excellent documentation
- Vite for blazing fast development experience

---

**Last Updated:** December 13, 2025