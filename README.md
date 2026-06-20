# TaskFlow Landing Page

TaskFlow is a modern, responsive Software-as-a-Service (SaaS) landing page built to help teams organize, track, and optimize their daily workflows.

## Project Overview

This project implements the frontend skeleton and layout structure for the TaskFlow landing page. It is structured with semantic HTML5 elements, CSS variables for theme and layout control, mobile-first styling principles, and standard JavaScript lifecycle setup for future animations and integrations.

## Technologies Used

- **HTML5**: Semantic tags for accessibility and structured layout.
- **CSS3**: Mobile-first architecture, responsive layout helpers, CSS Variables, and theme hook placeholders.
- **Vanilla JavaScript (ES6)**: Standard DOM event handling and framework-free modular function placeholders.

## Folder Structure

```text
frontend-task/
├── index.html          # Main landing page HTML skeleton
├── css/
│   ├── style.css       # Core layout styles, reset, utility classes, and variables
│   └── responsive.css  # Media queries for tablet and desktop viewports
├── js/
│   └── app.js          # Core app script with lifecycle hooks and action handlers
├── images/
│   └── .gitkeep        # Placeholder for project image assets
├── README.md           # Project documentation (this file)
└── .gitignore          # Git ignore configuration
```

## Setup Instructions

### Prerequisites
You only need a modern web browser to run this project. No compile/build steps or backend dependencies are required.

### Running the Project Locally
1. Clone or download this project folder.
2. Open `index.html` directly in any web browser, or serve it using a local development server (e.g., Live Server in VS Code, Python's `http.server`, or Node's `http-server`).

```bash
# Example using Python to serve locally:
cd frontend-task
python -m http.server 8000
```
Then open `http://localhost:8000` in your web browser.
