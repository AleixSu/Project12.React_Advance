# Tic Tac Toe - Advanced React Project

A modern, fully optimized implementation of the classic Tic Tac Toe game built with React 18, featuring advanced hooks, state management, and performance optimization techniques.

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript)
![CSS3](https://img.shields.io/badge/CSS3-Modern-1572B6?style=for-the-badge&logo=css3)

## Table of Contents

- [Demo](#-demo)
- [Features](#-features)
- [Technologies](#-technologies)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [Custom Hooks](#-custom-hooks)
- [Performance Optimizations](#-performance-optimizations)
- [Project Requirements](#-project-requirements)
- [Screenshots](#-screenshots)
- [Author](#-author)
- [License](#-license)

## Features

- **Classic Tic Tac Toe Gameplay** - Traditional 3x3 grid with X and O players
- **Real-Time Timer** - Track game duration with millisecond precision
- **Modern UI/UX** - Glassmorphism design with smooth animations
- **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- **Game Reset** - Quick restart functionality
- **Multi-Page Navigation** - React Router integration with 404 page
- **Visual Feedback** - Hover effects, transitions, and animations

## Technologies

### Core

- **React 18.3** - UI library with latest hooks
- **React Router DOM 6** - Client-side routing
- **JavaScript ES6+** - Modern JavaScript features

### State Management

- **useReducer** - Complex game state management
- **useContext** - Global state sharing
- **Custom Hooks** - Reusable logic encapsulation

### Styling

- **CSS3** - Modern styling with animations
- **Flexbox & Grid** - Responsive layouts
- **CSS Variables** - Theming support

## Project Structure

```
src/
├── components/
│   ├── BoardGame/
│   │   ├── BoardGame.jsx       # Main game board component
│   │   └── BoardGame.css
│   ├── Header/
│   │   ├── Header.jsx          # Navigation header
│   │   └── Header.css
│   ├── Timer/
│   │   ├── Timer.jsx           # Game timer display
│   │   └── Timer.css
│   └── SetUpGame/
│       └── SetUpGame.jsx       # Game setup wrapper
├── context/
│   └── GameContext.jsx         # Game state context provider
├── customHooks/
│   ├── useTimer.js             # Timer logic hook
│   └── useGameContext.js       # Context consumer hook
├── pages/
│   ├── Game/
│   │   ├── Game.jsx            # Main game page
│   │   └── Game.css
│   ├── AboutUs/
│   │   ├── AboutUs.jsx         # Project documentation
│   │   └── AboutUs.css
│   └── RouteNotFound/
│       ├── RouteNotFound.jsx   # 404 page
│       └── RouteNotFound.css
├── utils/
│   ├── reducer/
│   │   └── gameReducer.js      # Game state reducer
│   └── combinationChecker/
│       └── combinationChecker.js # Win logic utility
├── App.jsx                      # Root component
├── App.css                      # Global styles
└── main.jsx                     # Entry point
```

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone the repository**

```bash
git clone https://github.com/AleixSu/tic-tac-toe-react.git
cd tic-tac-toe-react
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Run development server**

```bash
npm run dev
# or
yarn dev
```

4. **Open in browser**

```
http://localhost:5173
```

## Usage

### Navigation

- **Game** - Main gameplay page
- **About Us** - Project documentation and technical details

## Custom Hooks

### `useTimer(isTimeRunning)`

Manages game timer with start/stop functionality.

```javascript
const { formatTime, elapsedTime } = useTimer(!state.gameOver)
```

**Features:**

- Real-time updates (10ms intervals)
- Auto-start/stop based on game state
- Formatted output (MM:SS:MS)
- Millisecond precision

**Features:**

- Checks all 8 winning patterns
- Memoized for performance
- Returns 'X', 'O', or null

### `useGameContext()`

Provides access to game state and actions.

```javascript
const { state, dispatch, finalTime, setFinalTime } = useGameContext()
```

**Features:**

- Centralized state management
- Typed actions via reducer
- Global state sharing

## Performance Optimizations

This project implements advanced React optimization techniques to eliminate unnecessary re-renders:

### Re-render Behavior

| Component     | Re-renders When                    |
| ------------- | ---------------------------------- |
| **Timer**     | Every 10ms (necessary for display) |
| **BoardGame** | Only on game state changes         |
| **SetUpGame** | Never (fully memoized)             |

## 🚀 Future Enhancements

- [ ] AI opponent with difficulty levels
- [ ] Theme customization (light/dark mode)
- [ ] Sound effects
- [ ] Game history persistence with localStorage
- [ ] Online multiplayer mode
- [ ] Achievement system
- [ ] Leaderboard
- [ ] Progressive Web App (PWA)

## 👨‍💻 Author

**L31x5U**

- GitHub: [@L31x5U](https://github.com/AleixSu)

**Built using React | © 2025 L31x5U**
