// ============================================
// AI RESUME ANALYZER - EXPRESS BACKEND
// ============================================
// This server handles resume analysis requests
// by communicating with the OpenAI API

// Import required dependencies
require("dotenv").config(); // Load environment variables from .env file
const express = require("express"); // Web framework
const cors = require("cors"); // Enable cross-origin requests
const { OpenAI } = require("openai"); // OpenAI API client

// Initialize Express app and middleware
const app = express();
app.use(cors()); // Enable CORS for all routes
app.use(express.json({ limit: "50mb" })); // Parse JSON bodies (increased limit for long resumes)
app.use(express.static("public")); // Serve static files from the public folder

// ===== VALIDATE API KEY =====
// Check that OpenAI API key is properly configured
if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here' || process.env.OPENAI_API_KEY === 'your_actual_key_here') {
  console.error('❌ ERROR: OPENAI_API_KEY is not set or is using placeholder text!');
  console.error('Please follow these steps:');
  console.error('1. Get your API key from: https://platform.openai.com/api-keys');
  console.error('2. Open the .env file in this project');
  console.error('3. Replace the placeholder with your actual API key');
  console.error('4. Save and restart the server');
  process.exit(1);
}

// Initialize OpenAI client with API key
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ============================================
// MAIN ANALYSIS ROUTE
// ============================================
// POST /analyze - Receives resume and job description,
// returns structured analysis using OpenAI API

app.post("/analyze", async (req, res) => {
  try {
    // Extract resume and job description from request body
    const { resumeText, jobDescription } = req.body;

    // ===== INPUT VALIDATION =====
    // Check that both fields are provided and not empty
    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({
        error: "Resume text is required. Please paste your resume.",
      });
    }

    if (!jobDescription || !jobDescription.trim()) {
      return res.status(400).json({
        error:
          "Job description is required. Please paste the job description.",
      });
    }

    // ===== PREPARE AI PROMPT =====
    // Create a detailed prompt for OpenAI to analyze the resume
    // We ask for JSON format to make parsing consistent and predictable
    const analysisPrompt = `You are an expert resume and ATS (Applicant Tracking System) analyst. 
    
Analyze the following resume against the job description and provide structured feedback in JSON format.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Return your analysis as ONLY valid JSON (no extra text) with this exact structure:
{
  "atsScore": <number from 0 to 100>,
  "missingKeywords": [<list of 5-8 important keywords or skills from the job description not clearly visible in the resume>],
  "strengths": [<list of 4-6 resume strengths that align with the job description>],
  "bulletRewrites": [<list of 3-4 improved versions of existing resume bullets to better match the job description and ATS>],
  "summarySuggestion": "<an improved professional summary tailored to this specific job, 2-3 sentences>",
  "nextSteps": [<list of 4-6 specific, actionable steps to improve resume fit for this job>]
}

Important: Only output valid JSON, nothing else. Be honest - don't make up experience that isn't there. Focus on optimization and presentation.`;

    // ===== CALL OPENAI API =====
    // Send the prompt to OpenAI and get structured response
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Using GPT-3.5 Turbo (faster, more reliable rate limits)
      max_tokens: 2000, // Maximum tokens in response
      messages: [
        {
          role: "user",
          content: analysisPrompt,
        },
      ],
      temperature: 0.7, // Balanced creativity and consistency
    });

    // ===== PARSE RESPONSE =====
    // Extract the text response and parse it as JSON
    const responseText = response.choices[0].message.content;

    // Clean the response text (in case API adds markdown code blocks)
    const cleanedText = responseText
      .replace(/```json\n?/g, "") // Remove ```json
      .replace(/```\n?/g, "") // Remove ```
      .trim();

    // Parse JSON response
    const analysisResult = JSON.parse(cleanedText);

    // ===== RETURN RESULTS =====
    // Send the analysis back to frontend
    res.json(analysisResult);
  } catch (error) {
    // ===== ERROR HANDLING =====
    // Log error details for debugging
    console.error("Analysis error:", error);

    // Check for specific error types
    if (error instanceof SyntaxError) {
      return res.status(500).json({
        error:
          "Failed to parse AI response. Please try again. (Parse error)",
      });
    }

    if (error.status === 401) {
      return res.status(500).json({
        error:
          "OpenAI API key is invalid. Check your .env file and API key on platform.openai.com",
      });
    }

    if (error.status === 429) {
      return res.status(500).json({
        error:
          "Rate limit exceeded. Please wait a moment and try again. You may also need to check your OpenAI plan.",
      });
    }

    // Generic error response
    res.status(500).json({
      error:
        error.message || "An error occurred while analyzing the resume. Please try again.",
    });
  }
});

// ============================================
// SERVER STARTUP
// ============================================
// Start the Express server and listen for requests

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✨ AI Resume Analyzer running at http://localhost:${PORT}`);
  console.log(`📝 Ready to analyze resumes!`);
});
