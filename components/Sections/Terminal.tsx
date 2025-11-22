'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Command {
  input: string;
  output: string;
  timestamp: Date;
}

const Terminal = () => {
  const [input, setInput] = useState('');
  const [commands, setCommands] = useState<Command[]>([
    {
      input: '',
      output: 'Welcome to Chinmay\'s Terminal! Type "help" to see available commands.',
      timestamp: new Date(),
    },
  ]);
  const [gameActive, setGameActive] = useState(false);
  const [gameNumber, setGameNumber] = useState<number | null>(null);
  const [gameAttempts, setGameAttempts] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commands]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    let output = '';

    if (gameActive && trimmedCmd !== 'exit') {
      // Game is active, treat input as guess
      const guess = parseInt(trimmedCmd);
      if (isNaN(guess)) {
        output = 'Please enter a valid number!';
      } else {
        setGameAttempts(gameAttempts + 1);
        if (guess === gameNumber) {
          output = `🎉 Congratulations! You guessed it in ${gameAttempts + 1} attempts! Type "exit" to return to normal mode.`;
          setGameActive(false);
          setGameNumber(null);
          setGameAttempts(0);
        } else if (guess < gameNumber!) {
          output = 'Too low! Try again.';
        } else {
          output = 'Too high! Try again.';
        }
      }
    } else {
      // Normal command mode
      switch (trimmedCmd) {
        case 'help':
          output = `Available commands:
  help          - Show this help message
  about         - About Chinmay
  skills        - Display technical skills
  projects      - List featured projects
  clear         - Clear terminal
  game          - Start number guessing game (1-100)
  exit          - Exit current game
  contact       - Contact information
  ls            - List available commands
  whoami        - Who is Chinmay?
  date          - Current date and time
  echo [text]   - Echo back your text`;
          break;

        case 'about':
          output = `Chinmay Gambhirrao
Full Stack Developer & Engineer
Based in Mumbai, India

Passionate about building modern web applications
using React, Node.js, and cutting-edge technologies.`;
          break;

        case 'skills':
          output = `Technical Skills:
  • Frontend: React, Next.js, JavaScript, TypeScript, HTML5, CSS3
  • Backend: Node.js, Express, MongoDB
  • CMS: WordPress, Shopify
  • Tools: Git, Tailwind CSS, Framer Motion
  • Design: Responsive UI/UX, GSAP Animations`;
          break;

        case 'projects':
          output = `Featured Projects:
  1. Villa Finder - Full-Stack Web Application
  2. ResizeIt - Image Optimization Tool
  3. Cirocco Website - WordPress with GSAP animations`;
          break;

        case 'clear':
          setCommands([]);
          return;

        case 'game':
          const randomNumber = Math.floor(Math.random() * 100) + 1;
          setGameNumber(randomNumber);
          setGameActive(true);
          setGameAttempts(0);
          output = `🎮 Number Guessing Game Started!
I'm thinking of a number between 1 and 100.
Can you guess it? Type your guess below.
Type "exit" to quit the game.`;
          break;

        case 'exit':
          if (gameActive) {
            setGameActive(false);
            setGameNumber(null);
            setGameAttempts(0);
            output = 'Game exited. Type "help" to see available commands.';
          } else {
            output = 'No active game to exit. Type "game" to start one!';
          }
          break;

        case 'contact':
          output = `Contact Information:
  Email: ccgambhirrao@gmail.com
  LinkedIn: Check the Contact section
  GitHub: Check the Contact section`;
          break;

        case 'ls':
          output = `Available commands: help, about, skills, projects, clear, game, contact, whoami, date, echo`;
          break;

        case 'whoami':
          output = 'You are exploring Chinmay Gambhirrao\'s portfolio terminal! 👨‍💻';
          break;

        case 'date':
          output = new Date().toLocaleString();
          break;

        default:
          if (trimmedCmd.startsWith('echo ')) {
            output = trimmedCmd.substring(5);
          } else if (trimmedCmd === '') {
            output = '';
          } else {
            output = `Command not found: "${cmd}". Type "help" to see available commands.`;
          }
      }
    }

    setCommands([...commands, { input: cmd, output, timestamp: new Date() }]);
    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    }
  };

  return (
    <section id="terminal" className="py-20 px-6 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-light mb-4 text-gray-900 dark:text-white text-center">
            Terminal Easter Egg
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-center mb-8">
            Type "help" to get started. Try the number guessing game!
          </p>

          <div className="bg-gray-900 rounded-lg shadow-2xl overflow-hidden border border-gray-800">
            {/* Terminal Header */}
            <div className="bg-gray-800 px-4 py-2 flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-gray-400 text-sm ml-2">chinmay@portfolio:~</span>
            </div>

            {/* Terminal Body */}
            <div
              ref={terminalRef}
              className="p-4 h-96 overflow-y-auto font-mono text-sm"
              style={{ backgroundColor: '#1a1a1a' }}
            >
              {commands.map((cmd, index) => (
                <div key={index} className="mb-2">
                  {cmd.input && (
                    <div className="text-green-400 mb-1">
                      <span className="text-blue-400">chinmay@portfolio</span>
                      <span className="text-gray-500">:</span>
                      <span className="text-yellow-400">~</span>
                      <span className="text-gray-500">$</span> {cmd.input}
                    </div>
                  )}
                  {cmd.output && (
                    <div className="text-gray-300 whitespace-pre-wrap">{cmd.output}</div>
                  )}
                </div>
              ))}
              
              {/* Input Line */}
              <div className="flex items-center text-green-400">
                <span className="text-blue-400">chinmay@portfolio</span>
                <span className="text-gray-500">:</span>
                <span className="text-yellow-400">~</span>
                <span className="text-gray-500">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="ml-2 bg-transparent border-none outline-none text-green-400 flex-1 font-mono"
                  autoFocus
                  placeholder={gameActive ? "Enter your guess (1-100)..." : "Type a command..."}
                />
                <span className="animate-pulse">▊</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-600 text-center mt-4">
            💡 Tip: Try commands like "game", "about", "skills", or "projects"
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Terminal;

