// ============================================
// AI RESUME ANALYZER - FRONTEND JAVASCRIPT
// ============================================
// Handles UI interactions, API calls, and results display

// ===== DOM ELEMENTS =====
// Cache frequently used DOM elements for better performance
const resumeInput = document.getElementById("resumeInput");
const jobInput = document.getElementById("jobInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const loadingState = document.getElementById("loadingState");
const resultsSection = document.getElementById("resultsSection");
const errorMessage = document.getElementById("errorMessage");
const newAnalysisBtn = document.getElementById("newAnalysisBtn");

// ===== EVENT LISTENERS =====
// Set up event handlers for user interactions

analyzeBtn.addEventListener("click", handleAnalyze);
newAnalysisBtn.addEventListener("click", resetForm);

// Allow Enter key to submit (Ctrl+Enter or Cmd+Enter)
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    handleAnalyze();
  }
});

// ===== MAIN ANALYSIS FUNCTION =====
/**
 * handleAnalyze - Validates input, calls backend API, and displays results
 * Steps:
 * 1. Validate that both resume and job description are provided
 * 2. Show loading state
 * 3. Send data to backend /analyze endpoint
 * 4. Parse and display results
 * 5. Handle errors gracefully
 */
async function handleAnalyze() {
  // Get current values from text areas
  const resumeText = resumeInput.value.trim();
  const jobDescription = jobInput.value.trim();

  // ===== INPUT VALIDATION =====
  // Check that both fields have content
  if (!resumeText) {
    showError("Please paste your resume before analyzing.");
    resumeInput.focus();
    return;
  }

  if (!jobDescription) {
    showError("Please paste the job description before analyzing.");
    jobInput.focus();
    return;
  }

  // Additional validation: minimum character count
  if (resumeText.length < 50) {
    showError("Resume seems too short. Please provide more details.");
    return;
  }

  if (jobDescription.length < 50) {
    showError(
      "Job description seems too short. Please provide the complete job posting."
    );
    return;
  }

  // ===== SHOW LOADING STATE =====
  // Hide previous results and show spinner
  clearError();
  resultsSection.classList.add("hidden");
  loadingState.classList.remove("hidden");
  analyzeBtn.disabled = true;

  try {
    // ===== CALL BACKEND API =====
    // Send resume and job description to the /analyze endpoint
    const response = await fetch("/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        resumeText: resumeText,
        jobDescription: jobDescription,
      }),
    });

    // ===== HANDLE RESPONSE =====
    // Check if the request was successful
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.error || "Failed to analyze resume. Please try again."
      );
    }

    // Parse the JSON response from backend
    const analysisResult = await response.json();

    // ===== DISPLAY RESULTS =====
    // Populate the UI with the analysis results
    displayResults(analysisResult);

    // Hide loading state and show results
    loadingState.classList.add("hidden");
    resultsSection.classList.remove("hidden");

    // Scroll to results
    setTimeout(() => {
      resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  } catch (error) {
    // ===== ERROR HANDLING =====
    console.error("Analysis error:", error);

    // Check for network errors
    if (!navigator.onLine) {
      showError("No internet connection. Please check your network.");
    } else if (error.message.includes("JSON")) {
      showError(
        "Server error: Invalid response format. Please try again later."
      );
    } else {
      showError(error.message);
    }

    // Hide loading and keep results hidden
    loadingState.classList.add("hidden");
  } finally {
    // ===== RE-ENABLE BUTTON =====
    // Always re-enable the button after request completes
    analyzeBtn.disabled = false;
  }
}

// ===== DISPLAY RESULTS FUNCTION =====
/**
 * displayResults - Takes the AI analysis and populates the results cards
 * @param {Object} data - Analysis result from backend containing:
 *   - atsScore: number 0-100
 *   - missingKeywords: array
 *   - strengths: array
 *   - bulletRewrites: array
 *   - summarySuggestion: string
 *   - nextSteps: array
 */
function displayResults(data) {
  // ===== ATS SCORE CARD =====
  // Display the score with color coding
  const scoreValue = document.getElementById("scoreValue");
  const scoreInterpretation = document.getElementById("scoreInterpretation");

  const score = Math.max(0, Math.min(100, parseInt(data.atsScore) || 0)); // Clamp between 0-100
  scoreValue.textContent = score;

  // Provide interpretation based on score
  let interpretation = "";
  if (score >= 80) {
    interpretation = "Excellent! Your resume is well-optimized for this role.";
  } else if (score >= 60) {
    interpretation =
      "Good match. Consider adding some missing keywords to improve.";
  } else if (score >= 40) {
    interpretation =
      "Moderate match. Apply the suggestions to strengthen alignment.";
  } else {
    interpretation =
      "Low match. Review the suggestions and significant resume adjustments may be needed.";
  }
  scoreInterpretation.textContent = interpretation;

  // ===== MISSING KEYWORDS CARD =====
  // Display keywords that should be added
  const missingKeywordsList = document.getElementById("missingKeywordsList");
  missingKeywordsList.innerHTML = ""; // Clear previous content
  if (data.missingKeywords && data.missingKeywords.length > 0) {
    data.missingKeywords.forEach((keyword) => {
      const li = document.createElement("li");
      li.textContent = keyword;
      missingKeywordsList.appendChild(li);
    });
  } else {
    missingKeywordsList.innerHTML = "<li>No significant missing keywords</li>";
  }

  // ===== STRENGTHS CARD =====
  // Display what the resume does well
  const strengthsList = document.getElementById("strengthsList");
  strengthsList.innerHTML = ""; // Clear previous content
  if (data.strengths && data.strengths.length > 0) {
    data.strengths.forEach((strength) => {
      const li = document.createElement("li");
      li.textContent = strength;
      strengthsList.appendChild(li);
    });
  } else {
    strengthsList.innerHTML = "<li>Review alignment with job requirements</li>";
  }

  // ===== BULLET REWRITES CARD =====
  // Display improved bullet points
  const bulletRewritesList = document.getElementById("bulletRewritesList");
  bulletRewritesList.innerHTML = ""; // Clear previous content
  if (data.bulletRewrites && data.bulletRewrites.length > 0) {
    data.bulletRewrites.forEach((rewrite) => {
      const li = document.createElement("li");
      li.textContent = rewrite;
      bulletRewritesList.appendChild(li);
    });
  } else {
    bulletRewritesList.innerHTML =
      "<li>Consider rephrasing bullets to emphasize relevant skills</li>";
  }

  // ===== PROFESSIONAL SUMMARY CARD =====
  // Display improved professional summary (store for copying later)
  const summarySuggestion = document.getElementById("summarySuggestion");
  summarySuggestion.textContent =
    data.summarySuggestion ||
    "Consider writing a summary focused on relevant experience and skills.";
  // Store in global variable for the copy function
  window.currentSummary = summarySuggestion.textContent;

  // ===== NEXT STEPS CARD =====
  // Display actionable improvement steps
  const nextStepsList = document.getElementById("nextStepsList");
  nextStepsList.innerHTML = ""; // Clear previous content
  if (data.nextSteps && data.nextSteps.length > 0) {
    data.nextSteps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      nextStepsList.appendChild(li);
    });
  } else {
    nextStepsList.innerHTML =
      "<li>Work on the suggestions above to improve your resume</li>";
  }
}

// ===== UTILITY FUNCTIONS =====

/**
 * showError - Display error message to user
 * @param {string} message - Error message to display
 */
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
  loadingState.classList.add("hidden");
}

/**
 * clearError - Hide error message
 */
function clearError() {
  errorMessage.classList.add("hidden");
  errorMessage.textContent = "";
}

/**
 * resetForm - Clear all inputs and go back to initial state
 * Called when user clicks "Analyze Another Resume"
 */
function resetForm() {
  // Clear text areas
  resumeInput.value = "";
  jobInput.value = "";

  // Hide results and error
  resultsSection.classList.add("hidden");
  errorMessage.classList.add("hidden");

  // Scroll back to top
  resumeInput.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * copySummary - Copy the improved summary to clipboard
 * Triggered by the "Copy Summary" button
 */
function copySummary() {
  const summary = window.currentSummary || "";

  // Use modern Clipboard API
  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(summary)
      .then(() => {
        // Show confirmation
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = "✓ Copied!";

        // Reset button text after 2 seconds
        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      })
      .catch(() => {
        alert("Failed to copy. Please try again.");
      });
  } else {
    // Fallback for older browsers
    const textarea = document.createElement("textarea");
    textarea.value = summary;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    alert("Summary copied!");
  }
}

/**
 * downloadResults - Download the analysis as a JSON file
 * Triggered by the "Download Results" button
 */
function downloadResults() {
  // Gather current analysis data
  const score = document.getElementById("scoreValue").textContent;
  const keywords = Array.from(document.querySelectorAll("#missingKeywordsList li")).map(
    (li) => li.textContent
  );
  const strengths = Array.from(document.querySelectorAll("#strengthsList li")).map(
    (li) => li.textContent
  );
  const bullets = Array.from(document.querySelectorAll("#bulletRewritesList li")).map(
    (li) => li.textContent
  );
  const summary = window.currentSummary;
  const steps = Array.from(document.querySelectorAll("#nextStepsList li")).map(
    (li) => li.textContent
  );

  // Create data object
  const analysisData = {
    timestamp: new Date().toLocaleString(),
    atsScore: score,
    missingKeywords: keywords,
    strengths: strengths,
    bulletRewrites: bullets,
    summarySuggestion: summary,
    nextSteps: steps,
  };

  // Convert to JSON and create download
  const dataStr = JSON.stringify(analysisData, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `resume-analysis-${new Date().getTime()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ===== INITIALIZATION =====
// Log when the page is ready
console.log("✨ AI Resume Analyzer loaded and ready to use!");
