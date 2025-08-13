# Recruit Raptor - AI-Powered Recruitment Dashboard

A modern, AI-powered recruitment dashboard built with React, TypeScript, and Express.js. Features candidate management, interview scheduling, job postings, and AI-powered resume analysis with multiple LLM provider support.

![Recruit Raptor Screenshot](https://github.com/user/repo/screenshot.png)

## Features

- **Candidate Management**: Add, edit, and track candidates with color-coded status flags
- **Interview Scheduling**: Schedule and manage interviews with calendar integration
- **Job Postings**: Create and manage open positions
- **AI Integration**: Resume analysis with OpenAI, Ollama, or Gemini support
- **Modern UI**: Material Design with glass morphism effects and smooth animations
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Live data synchronization across the application

## Prerequisites

Before installing Recruit Raptor, make sure you have the following installed on your system:

- **Node.js** (version 18.0.0 or higher)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for version control)

### Check if Node.js is installed:
```bash
node --version
npm --version
```

If Node.js is not installed, download it from [nodejs.org](https://nodejs.org/)

## Installation Instructions

### 1. Extract the Project Files
```bash
# Extract the zip file to your desired location
unzip recruit-raptor.zip
cd recruit-raptor
```

### 2. Install Dependencies
```bash
# Install all project dependencies
npm install

# Alternative using yarn:
# yarn install
```

This will install all required packages including:
- React 18 with TypeScript
- Express.js server
- Tailwind CSS for styling
- Radix UI components
- TanStack Query for data management
- And many more dependencies

### 3. Environment Setup (Optional)

If you want to use AI features, you'll need to configure API keys:

#### For OpenAI Integration:
1. Get an API key from [OpenAI](https://platform.openai.com/api-keys)
2. Add it through the Settings page in the application

#### For Gemini Integration:
1. Get an API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Add it through the Settings page in the application

#### For Ollama (Local AI):
1. Install Ollama from [ollama.ai](https://ollama.ai/)
2. Start Ollama service: `ollama serve`
3. The application will auto-detect local Ollama installation

### 4. Start the Development Server
```bash
# Start both frontend and backend servers
npm run dev
```

This command will:
- Start the Express.js backend server on port 5000
- Start the Vite development server for the frontend
- Automatically open your browser to the application
- Enable hot reloading for development

### 5. Access the Application

Once the servers are running, open your browser and navigate to:
```
http://localhost:5000
```

You should see the Recruit Raptor dashboard with:
- Navigation sidebar on the left
- Dashboard with metrics cards
- Sample candidates with color-coded status flags

## Project Structure

```
recruit-raptor/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/        # Application pages
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utility functions and API client
│   │   └── main.tsx      # Application entry point
│   └── index.html        # HTML template
├── server/                # Backend Express.js application
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   ├── storage.ts        # Data storage layer
│   └── ai.ts            # AI integration
├── shared/               # Shared types and schemas
│   └── schema.ts         # Database schemas and types
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── vite.config.ts        # Vite build configuration
└── README.md            # This file
```

## Available Scripts

- `npm run dev` - Start development servers (frontend + backend)
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run type-check` - Run TypeScript type checking

## Using the Application

### Dashboard
- View recruitment metrics and recent activity
- Quick access to common actions
- Real-time data updates

### Candidates
- Add new candidates with the "Add Candidate" button
- View all candidates in a grid layout with color-coded status flags:
  - 🔵 Blue flag: New candidates
  - 🟡 Yellow flag: Screening in progress
  - 🟣 Purple flag: Currently interviewing
  - 🟢 Green flag: Successfully hired
  - 🔴 Red flag: Application rejected
- Edit candidate information by clicking the edit button
- Filter candidates by status or search by name/email

### Jobs
- Create and manage job postings
- Track applicant counts for each position
- Set job status and requirements

### Interviews
- Schedule interviews with candidates
- View upcoming interviews in calendar format
- Add notes and update interview status

### Settings
- Configure AI provider (OpenAI, Gemini, or Ollama)
- Add API keys for external services
- Customize application preferences
- Toggle between light and dark themes

## AI Features

The application supports multiple AI providers for resume analysis:

1. **OpenAI GPT-4**: Industry-leading AI for comprehensive analysis
2. **Google Gemini**: Fast and accurate analysis with multilingual support
3. **Ollama**: Local AI models for privacy-focused organizations

Configure your preferred provider in the Settings page.

## Troubleshooting

### Common Issues:

**Port already in use:**
```bash
# Kill processes using port 5000
sudo lsof -ti:5000 | xargs kill -9
# Then restart with npm run dev
```

**Dependencies not installing:**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors:**
```bash
# Run type checking to see detailed errors
npm run type-check
```

**Application not loading:**
- Check that both frontend and backend servers are running
- Ensure no firewall is blocking ports 5000
- Try accessing http://127.0.0.1:5000 instead of localhost

### Getting Help

If you encounter issues:
1. Check the browser console for error messages
2. Review the terminal output for server errors
3. Ensure all dependencies are properly installed
4. Verify Node.js version compatibility

## Development

### Making Changes
The application uses hot reloading, so changes to the code will automatically refresh the browser.

### Database
The application uses in-memory storage by default with sample data. For production use, you can integrate with PostgreSQL using the provided Drizzle ORM schemas.

### Styling
The application uses Tailwind CSS with custom Material Design components. Styles are defined in `client/src/index.css` and component files.

## Production Deployment

To deploy the application:

1. Build the application:
```bash
npm run build
```

2. The built files will be in the `dist/` directory
3. Deploy to your preferred hosting platform (Vercel, Netlify, Railway, etc.)
4. Configure environment variables for production API keys

## License

This project is available under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Built with ❤️ using React, TypeScript, and modern web technologies**

For additional support or questions, please refer to the documentation or create an issue in the project repository.