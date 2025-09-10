# Python Learning Hub

A comprehensive, interactive Python tutorial website built with Next.js, TypeScript, and Tailwind CSS. Features in-browser Python execution, gamified learning, and progress tracking.

## 🚀 Features

- **Interactive Tutorials**: Step-by-step Python lessons with hands-on coding
- **In-Browser Python Interpreter**: Execute Python code directly in the browser using Pyodide
- **Gamification**: Points, achievements, and progress tracking
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Progress Persistence**: Track learning progress and completed tutorials
- **Code Playground**: Experiment with Python code in a sandbox environment
- **Leaderboards**: Compete with other learners and see community stats
- **Modern UI**: Beautiful, accessible interface with smooth animations

## 📚 Tutorial Content

The website covers comprehensive Python topics:

1. **Python Basics** (8 lessons)
   - Introduction to Python
   - Variables and Data Types
   - Basic Operators
   - Working with Strings
   - Getting User Input
   - Comments and Documentation
   - Error Handling Basics
   - Practice Challenge

2. **Data Structures** (12 lessons)
   - Lists and list operations
   - Dictionaries and key-value pairs
   - Tuples and immutable data
   - Sets and unique collections

3. **Control Flow** (10 lessons)
   - Conditional statements (if/else)
   - For loops and iteration
   - While loops and conditions
   - Break and continue statements

4. **Functions & Modules** (9 lessons)
   - Function definition and calling
   - Parameters and return values
   - Variable scope
   - Importing and using modules

5. **File Handling** (7 lessons)
   - Reading from files
   - Writing to files
   - CSV and JSON handling
   - Error handling with files

6. **Data Visualization** (15 lessons)
   - Introduction to data visualization
   - Creating charts and graphs
   - Working with data
   - Advanced visualization techniques

## 🛠 Technology Stack

- **Frontend Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Python Execution**: Pyodide (WebAssembly-based Python interpreter)
- **Code Editor**: Monaco Editor
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Charts/Visualizations**: Recharts
- **Deployment**: Vercel

## 🏗 Architecture

```
src/
├── app/                    # Next.js App Router pages
│   ├── tutorials/         # Tutorial pages and layouts
│   ├── playground/        # Code playground
│   ├── leaderboard/       # Gamification and rankings
│   └── layout.tsx         # Root layout with providers
├── components/            # React components
│   ├── providers/         # Context providers (Progress, etc.)
│   ├── Navigation.tsx     # Main navigation
│   ├── Hero.tsx          # Landing page hero section
│   ├── TutorialPage.tsx  # Tutorial lesson interface
│   ├── PythonInterpreter.tsx # In-browser Python execution
│   └── ...               # Other UI components
└── styles/               # Global styles and Tailwind config
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd python-learning-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🎮 Gamification Features

- **Points System**: Earn points for completing lessons and tutorials
- **Achievements**: Unlock badges for various milestones
- **Streaks**: Maintain daily learning streaks
- **Leaderboards**: Compare progress with other learners
- **Progress Tracking**: Visual progress indicators and completion stats

## 🌐 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Configure environment variables** (if any)
3. **Deploy with zero configuration**

The app is optimized for Vercel deployment with:
- Automatic builds on push
- Edge function support
- CDN optimization
- Built-in analytics

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🔧 Configuration

### Python Interpreter

The app uses Pyodide for in-browser Python execution. Configuration options:

- **Pyodide Version**: v0.24.1 (can be updated in `PythonInterpreter.tsx`)
- **Available Packages**: Standard library + selected scientific packages
- **Memory Limit**: Browser-dependent
- **Execution Timeout**: 30 seconds (configurable)

### Gamification

Progress tracking and gamification can be customized in:
- `components/providers/ProgressProvider.tsx` - Progress logic
- Achievement definitions and point values
- Leaderboard algorithms and display

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Pyodide Team** - For making Python in the browser possible
- **Next.js Team** - For the excellent React framework
- **Tailwind CSS** - For the utility-first CSS framework
- **Monaco Editor** - For the VS Code-quality code editor
- **Python Community** - For the amazing programming language

## 📞 Support

If you have any questions or need help:

1. Check the [Issues](../../issues) page for existing questions
2. Open a new issue if you can't find an answer
3. Join our community discussions

---

**Happy Learning! 🐍✨**
