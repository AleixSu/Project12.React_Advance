import './AboutUs.css'
import React from 'react'

const AboutUs = () => {
  return (
    <div className='about-us'>
      <div className='about-container'>
        <section className='about-section'>
          <h2>Project Description</h2>
          <p>
            This project is a modern implementation of the classic Tic Tac Toe
            game, built with React and focused on demonstrating advanced React
            concepts, custom hooks, state management, and performance
            optimization.
          </p>
        </section>

        <section className='about-section'>
          <h2>Key Features</h2>
          <div className='features-grid'>
            <div className='feature-card'>
              <span className='feature-icon'></span>
              <h3>Interactive Gameplay</h3>
              <p>
                Classic 3x3 Tic Tac Toe with smooth animations and visual
                feedback
              </p>
            </div>
            <div className='feature-card'>
              <span className='feature-icon'></span>
              <h3>Game Timer</h3>
              <p>Track your game duration with a real-time timer</p>
            </div>

            <div className='feature-card'>
              <span className='feature-icon'></span>
              <h3>Modern UI/UX</h3>
              <p>Design with smooth transitions and responsive layout</p>
            </div>
          </div>
        </section>

        <section className='about-section'>
          <h2>Technologies Used</h2>
          <div className='tech-stack'>
            <div className='tech-item'>
              <span className='tech-badge'>React 18</span>
              <p>Core framework with hooks</p>
            </div>
            <div className='tech-item'>
              <span className='tech-badge'>React Router</span>
              <p>Client-side routing</p>
            </div>
            <div className='tech-item'>
              <span className='tech-badge'>CSS3</span>
              <p>Modern styling with animations</p>
            </div>
          </div>
        </section>

        <section className='about-section'>
          <h2>Project Requirements Met</h2>
          <div className='requirements-list'>
            <div className='requirement-item completed'>
              <span className='check-icon'>✓</span>
              <div>
                <strong>Fully Responsive Design</strong>
                <p>Works seamlessly on desktop, tablet, and mobile devices</p>
              </div>
            </div>
            <div className='requirement-item completed'>
              <span className='check-icon'>✓</span>
              <div>
                <strong>Clean CSS Architecture</strong>
                <p>
                  Organized styles with proper HTML semantics and modern CSS
                  techniques
                </p>
              </div>
            </div>
            <div className='requirement-item completed'>
              <span className='check-icon'>✓</span>
              <div>
                <strong>React Router DOM</strong>
                <p>Multiple routes: Game, Dashboard, About Us, and 404 page</p>
              </div>
            </div>
            <div className='requirement-item completed'>
              <span className='check-icon'>✓</span>
              <div>
                <strong>Custom Hooks</strong>
                <p>useTimer</p>
              </div>
            </div>
            <div className='requirement-item completed'>
              <span className='check-icon'>✓</span>
              <div>
                <strong>useReducer Implementation</strong>
                <p>Game state management with reducer pattern</p>
              </div>
            </div>
            <div className='requirement-item completed'>
              <span className='check-icon'>✓</span>
              <div>
                <strong>Performance Optimized</strong>
                <p>No unnecessary re-renders, optimized component structure</p>
              </div>
            </div>
            <div className='requirement-item completed'>
              <span className='check-icon'>✓</span>
              <div>
                <strong>Component Architecture</strong>
                <p>Well-structured, reusable, and maintainable components</p>
              </div>
            </div>
          </div>
        </section>

        <section className='about-section'>
          <h2>Custom Hooks</h2>
          <div className='hooks-list'>
            <div className='hook-card'>
              <h3>useTimer</h3>
              <p>
                Manages game timer with start/stop functionality and millisecond
                precision
              </p>
              <code>
                const {'{ formatTime, elapsedTime }'} = useTimer(isRunning)
              </code>
            </div>
          </div>
        </section>

        <section className='about-section'>
          <h2>Learning Outcomes</h2>
          <ul className='learning-list'>
            <li>Advanced React hooks (useReducer, useRef, useMemo)</li>
            <li>Custom hooks creation and reusability</li>
            <li>State management patterns with reducers</li>
            <li>Performance optimization techniques</li>
            <li>React Router for SPA navigation</li>
            <li>Component composition and architecture</li>
            <li>CSS animations and modern styling</li>
          </ul>
        </section>

        <section className='about-section'>
          <h2>Developer</h2>
          <div className='developer-info'>
            <div className='developer-card'>
              <div className='avatar'>L31x5U</div>
              <h3>L31x5U</h3>
              <p>Full Stack Developer</p>
              <div className='social-links'>
                <a
                  href='https://github.com/AleixSu'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AboutUs
