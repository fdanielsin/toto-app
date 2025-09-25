# Todo App

A modern, clean todo application built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- ✅ Task CRUD operations
- ✅ Mark tasks as complete/incomplete
- ✅ Filter tasks (All/Active/Completed)
- ✅ Local storage persistence
- ✅ Responsive mobile-first design
- ✅ Real-time task statistics
- ✅ Keyboard shortcuts
- ✅ WCAG 2.1 AA accessibility compliant

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React hooks
- **Storage**: Local Storage API
- **CI/CD**: GitHub Actions + Vercel

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/fdanielsin/toto-app.git

# Navigate to project
cd toto-app

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🧪 Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

## 🚀 CI/CD Pipeline

This project uses GitHub Actions for continuous integration and deployment:

- **Test**: Runs on every push and PR
- **Preview**: Deploys preview on PRs
- **Production**: Auto-deploys to production on main branch

### Setting up CI/CD

1. Fork this repository
2. Add these secrets to your GitHub repository:
   - `VERCEL_TOKEN`: Your Vercel token
   - `VERCEL_ORG_ID`: Your Vercel organization ID
   - `VERCEL_PROJECT_ID`: Your Vercel project ID

## 📱 Design

The application follows the exact design specifications from `/design/mockups/`:

- Clean gray-50 background
- Header with real-time statistics
- Quick Add task section
- Mobile-first responsive design
- Professional empty states

## 🏗️ Project Structure

```
toto-app/
├── app/              # Next.js app directory
├── components/       # React components
│   ├── features/    # Feature components
│   ├── ui/          # UI components
│   ├── layout/      # Layout components
│   └── icons/       # Icon components
├── lib/             # Utility functions
├── types/           # TypeScript types
├── design/          # Design mockups and wireframes
├── docs/            # Documentation
└── .github/         # GitHub Actions workflows
```

## 🤖 Claude Code Team

This project was built by a coordinated AI team of 11 specialized agents:

- Project Orchestrator
- Product Owner
- UX Designer
- Frontend Developer
- Backend Developer
- QA Engineer
- DevOps Engineer
- Marketing Landing
- Code Review
- Lead Tech
- Scrum Master

## 📄 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🔗 Links

- [Live Demo](https://toto-app.vercel.app)
- [GitHub Repository](https://github.com/fdanielsin/toto-app)