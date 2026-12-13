# BriefReady 🚀

**AI-Powered Project Brief Generation & Requirements Analysis Platform**

BriefReady is an AI-powered web application designed to simplify project planning by transforming project descriptions into structured requirements and comprehensive project briefs.

It helps users analyze project ideas, identify requirements, answer clarification questions, and generate organized final briefs through an AI-assisted workflow.

---

## ✨ Features

- **Project Creation** – Create and manage project briefs.
- **AI Requirements Analysis** – Analyze project descriptions and identify important requirements.
- **Smart Clarifications** – Generate questions to clarify missing or ambiguous project details.
- **AI Re-analysis** – Refine requirements using submitted clarification answers.
- **Final Brief Generation** – Generate structured project briefs.
- **Dashboard** – Access and manage project information.
- **Authentication** – Supabase-powered user authentication.

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Supabase JavaScript Client

### Backend
- Python
- FastAPI
- Groq AI API
- Supabase

## 🔄 Application Workflow

```text
Create Project
      ↓
AI Requirements Analysis
      ↓
Clarification Questions
      ↓
Submit Answers
      ↓
AI Re-analysis
      ↓
Generate Final Brief
      ↓
Review Final Project Brief
```

## 📁 Project Structure

```text
BriefReady/
│
├── Backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── utils/
│   └── main.py
│
├── Frontend/
│   └── code/
│       ├── public/
│       ├── src/
│       │   ├── app/
│       │   ├── components/
│       │   ├── context/
│       │   ├── data/
│       │   ├── lib/
│       │   ├── pages/
│       │   ├── services/
│       │   └── types/
│       ├── package.json
│       └── vite.config.ts
│
└── .gitignore
```

## ⚙️ Local Development

### Prerequisites

- Node.js and npm
- Python
- Supabase project credentials
- Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/punithaabhagyalakshmi/BriefReady.git
cd BriefReady
```

### 2. Configure environment variables

Configure the required frontend Supabase credentials and backend Groq API key in their respective environment files.

**Important:** Never commit `.env` files or expose API keys publicly.

### 3. Install frontend dependencies

```bash
cd Frontend/code
npm install
```

### 4. Start the application

After setting up the backend Python virtual environment and installing its dependencies, run:

```bash
npm run dev
```

The development script starts the frontend and backend servers together.

## 🔐 Security

- Environment files are excluded using `.gitignore`.
- API credentials should be stored in environment variables.
- Never publish private API keys or service-role credentials.

## 🚧 Future Improvements

- Enhanced AI-generated project documentation.
- Export final briefs in PDF format.
- Improved project management and collaboration.
- More advanced requirements validation.
- Deployment and production optimization.

## 👩‍💻 Authors

By team Mind4ward

**👥 Team Members**

Shiyam P J

Vaira Balaji U

Sudharshanan KR

Lavanya S

Punithaa Bhagyalakshmi G

Sesh Hari Narayanan

---

⭐ If you find this project interesting, consider giving the repository a star!

**GitHub Repository:**  
https://github.com/punithaabhagyalakshmi/BriefReady
