# 🤖 AI Resume Analyzer

An intelligent, beginner-friendly web application that analyzes resumes against job descriptions using AI. Get actionable insights to improve your resume's ATS compatibility and job fit.

## ✨ Features

- **ATS Match Score** - Receive an estimated compatibility score (0-100) showing how well your resume aligns with the job
- **Missing Keywords Detection** - Identifies important keywords from the job description that should be added to your resume
- **Strengths Analysis** - See what parts of your resume align best with the job requirements
- **Bullet Point Rewrites** - Get AI-generated improvements to make your resume bullets more impactful and ATS-friendly
- **Professional Summary Generator** - Receive a tailored professional summary optimized for the specific role
- **Actionable Next Steps** - Get a prioritized list of specific improvements to make to your resume
- **Copy & Download** - Easily copy suggestions or download your full analysis as JSON
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Fast & Secure** - Analysis happens in seconds with no data storage

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **AI Engine**: OpenAI API (Claude 3.5 Sonnet)
- **Environment**: dotenv for secure API key management
- **No build tools required** - Pure, lightweight implementation

## 📦 Project Structure

```
resume-analyzer/
├── package.json          # Node.js dependencies
├── server.js             # Express backend with /analyze endpoint
├── .env.example          # Template for environment variables
├── .env                  # Your actual API keys (not in git)
├── public/
│   ├── index.html        # Main HTML page
│   ├── styles.css        # All styling (responsive, modern)
│   └── script.js         # Frontend JavaScript with full comments
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key ([get one free here](https://platform.openai.com/api-keys))

### Installation

1. **Clone or download this project**
   ```bash
   cd resume-analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Add your OpenAI API key**
   - Open `.env` file
   - Replace `your_openai_api_key_here` with your actual API key from [OpenAI](https://platform.openai.com/api-keys)
   - Save the file
   - **Important**: Never commit `.env` to git - it contains secrets!

5. **Start the server**
   ```bash
   npm start
   ```

6. **Open in browser**
   - Navigate to `http://localhost:3000`
   - You should see the AI Resume Analyzer interface
   - Paste your resume and a job description, then click "Analyze Resume"

### Environment Variables

Create a `.env` file in the project root (copy from `.env.example`):

```env
# OpenAI API Key (required)
OPENAI_API_KEY=sk-your-api-key-here

# Server Configuration (optional, defaults shown)
PORT=3000
NODE_ENV=development
```

## 💡 How It Works

1. **Frontend**: User pastes resume and job description into text areas
2. **Validation**: Frontend checks that both fields are filled
3. **Backend Request**: Data is sent securely to the Express backend's `/analyze` endpoint
4. **API Call**: Backend sends both texts to OpenAI's API with a detailed analysis prompt
5. **Structured Response**: OpenAI returns JSON with analysis results
6. **Display**: Frontend renders results in beautiful, easy-to-read cards

### API Response Format

The backend returns structured JSON:

```json
{
  "atsScore": 78,
  "missingKeywords": [
    "Machine Learning",
    "Python",
    "Data Pipeline",
    "AWS",
    "Kafka"
  ],
  "strengths": [
    "Strong backend development experience",
    "Leadership and team mentorship",
    "Cross-functional collaboration"
  ],
  "bulletRewrites": [
    "• Architected and deployed 5+ production-grade data pipelines using Python and Kafka, processing 100M+ events daily with 99.9% uptime",
    "• Led team of 3 engineers in modernizing legacy monolith to microservices, reducing deployment time by 60%",
    "• Mentored 2 junior developers to senior engineers, improving team velocity and code quality by 40%"
  ],
  "summarySuggestion": "Results-driven Software Engineer with 7+ years building scalable backend systems and leading high-performing teams. Expert in Python, cloud infrastructure, and data systems with a proven track record of delivering 2+ million in business impact.",
  "nextSteps": [
    "Add specific metrics and numbers to all achievements",
    "Incorporate 'Python', 'Machine Learning', and 'AWS' into your experience bullets",
    "Update your professional summary to emphasize leadership and measurable impact",
    "Add a 'Technical Skills' section highlighting: Python, Kubernetes, PostgreSQL, Redis, Kafka",
    "Include any data-related projects or ML work, even if minor"
  ]
}
```

## 📝 Usage Tips

### For Best Results:

1. **Complete Resume**: Paste your full resume with all relevant experience, skills, and achievements
2. **Full Job Description**: Include the entire job posting, not just the title
3. **Review Results**: The ATS score is an estimate - focus on the actionable suggestions
4. **Implement Changes**: Apply the suggested keyword additions and bullet rewrites to your actual resume
5. **Iterate**: Try analyzing the updated resume against the same job to see improvements

### Important Notes:

- ⚠️ The ATS score is an **estimate** based on keyword matching and structure analysis
- ✅ The suggestions are **non-malicious** and focused on legitimate resume optimization
- 🔒 Your data is **never stored** - it's only used for the current analysis
- ⚡ Analyses typically complete in **2-5 seconds**
- 💰 Each analysis costs approximately **$0.01-$0.05** in API usage

## 🔒 Security & Privacy

- **API Key Safety**: Your OpenAI API key is stored in `.env` and never exposed to the frontend
- **No Data Storage**: Resumes and job descriptions are not saved anywhere
- **HTTPS Ready**: Deploy to production with HTTPS for encrypted data transmission
- **Backend Processing**: All sensitive data is processed on your backend server only

## 🎯 Resume Bullet for Your Portfolio

Use this to describe the project:

> **Built an AI-powered resume analyzer using JavaScript, Node.js, Express, and the OpenAI API to compare resumes against job descriptions and generate ATS-focused recommendations. Features include keyword matching, bullet point rewrites, professional summary generation, and a structured analysis dashboard with a responsive UI for seamless user experience across all devices.**

Or shorter version:

> **Developed an AI resume analyzer web app using Node.js, Express, and OpenAI API that analyzes resumes against job descriptions, providing ATS scores, missing keywords, strengths, and actionable improvement suggestions with a clean, responsive frontend.**

## 🚀 Future Enhancement Ideas

- **File Upload**: Support PDF and DOCX resume uploads
- **PDF Parsing**: Automatically extract text from PDF resumes
- **User Accounts**: Save analyses and track resume improvements over time
- **Comparison History**: See how your resume evolves with multiple analyses
- **Dashboard**: View analytics on your resume performance across different jobs
- **Export Formats**: Export results as PDF or Word document
- **Batch Analysis**: Analyze one resume against multiple job descriptions
- **Interview Prep**: Generate potential interview questions based on job description
- **Cover Letter Generator**: Create tailored cover letters for each job
- **Skills Gap Analysis**: Identify skills to learn to become a stronger candidate
- **API Rate Limiting**: Prevent abuse with request throttling
- **Dark Mode**: Optional dark theme for accessibility

## 🤝 Contributing

This is a portfolio project! Feel free to:
- Modify the UI to match your personal brand
- Add additional analysis features
- Improve error handling
- Deploy it live and share the link

## 📄 License

MIT License - Feel free to use this project for learning and your portfolio.

## ❓ Troubleshooting

### "Cannot find module 'express'"
```bash
npm install
```

### "OpenAI API key is invalid"
- Check that your API key is correctly copied into `.env`
- Verify it's a valid key from [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Ensure your OpenAI account has available credits

### "Port 3000 is already in use"
```bash
# Use a different port by modifying server.js or .env
PORT=3001 npm start
```

### "CORS errors in browser console"
- This app includes CORS middleware, but check backend is running
- Verify backend is accessible at `http://localhost:3000`

### "Analysis is taking too long"
- OpenAI API responses typically take 2-5 seconds
- Check your internet connection
- Ensure your API key has available quota

## 💬 Support

If you encounter issues:
1. Check that Node.js is installed: `node --version`
2. Verify npm dependencies: `npm list`
3. Check server logs for error messages
4. Verify `.env` file has the correct API key
5. Try restarting the server: `npm start`

---

**Made with ❤️ for your portfolio**

Built to showcase skills in:
- Full-stack web development
- API integration and third-party services
- Responsive UI/UX design
- Backend validation and error handling
- Secure credential management
- Clean, commented code
- User-centered design
