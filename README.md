# Student Speaking Assessment Report

This project is a simple Student Speaking Assessment Report page inspired by platforms such as SpeechAce / IELTS score reports. 
It displays overall speaking performance, skill-wise scores, visual progress bars, and descriptive feedback generated using score logic.

The purpose of this assignment is to demonstrate basic frontend skills, data handling, and feedback logic implementation.

# Project Tech Stack

HTML
CSS
JavaScript
JSON (used as data source)

No backend, database, or authentication system is used.

# How to Run the Project

Download or clone the project files.

Open the project folder in Visual Studio Code.

Right-click on index.html.

Select "Open With Live Server".

The project must be run using Live Server because scores.json is loaded using the Fetch API, which does not work from local file:// paths.

# Where the Scores Are Stored

Score data is stored inside the file:

scores.json

The structure of the file is as follows:

  {
  "studentName": "John Doe",
  "overall": 7,
  "scores": {
    "pronunciation": 8,
    "fluency": 7,
    "vocabulary": 6,
    "grammar": 7
  }
}

# How the Feedback Logic Works

Feedback is generated dynamically based on the overall score value.
The logic is implemented in script.js and follows these conditions:
If score is greater than or equal to 8
→ Display "Excellent performance with strong control and clear pronunciation."
If score is between 6 and 7
→ Display "Good performance with minor inaccuracies. Shows fluency and control."
If score is below 6
→ Display "Needs improvement. Work on consistency and accuracy."

Whenever the score value in scores.json changes, the displayed feedback updates automatically on page reload.

# Assignment Scope Covered

The project includes:
Overall score display
Skill-wise scores
Visual scope bars
Automatically generated descriptive feedback
JSON-based data source

# The following are intentionally not included (as per assignment scope):
Per-question transcript section
Audio playback
Detailed scoring analytics
Backend / database

# How to Modify or Extend

You may extend the project by:
Adding additional skills
Adding per-skill feedback messages
Adding chart-based score visualization
Improving UI styling
Connecting to a simple backend API


# Author

Developed by Gadala Tejaswi
These extensions are optional and not required for submission.
