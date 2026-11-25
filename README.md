# 🚀 React 3D Portfolio

A personal 3D developer portfolio built using **React, Three.js, and FastAPI** to showcase my technical skills, projects, education, and journey as a Computer Science Engineering student.

The portfolio combines a futuristic UI, interactive 3D elements, smooth animations, and a functional contact form with backend email integration to create an engaging and professional web experience.

## ✨ Features

- **Futuristic 3D Design** – Modern dark-themed interface with interactive 3D elements.
- **Interactive Hero Section** – 3D background effects, floating technology cards, and portrait interactions.
- **Smooth Animations** – Scroll-based animations and transitions using Framer Motion.
- **About Section** – Introduction, education, interests, and career goals.
- **Projects Section** – Showcase of personal and technical projects.
- **Contact Form** – Functional contact form connected to a FastAPI backend.
- **Email Integration** – Sends visitor messages to the portfolio owner's inbox using Resend.
- **Responsive Design** – Designed to work across different screen sizes.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Three.js
- React Three Fiber
- React Three Drei
- Framer Motion
- Axios

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic
- HTTPX
- Python-dotenv

### Email Service
- Resend API

## 📂 Project Structure

```text
my-portfolio/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── public/
│   └── keerthana.png
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── Hero3D.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/keerthanasanga/react-3d-portfolio.git
cd react-3d-portfolio
```

### 2. Set Up the Frontend

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

### 3. Set Up the Backend

Open another terminal and navigate to the backend folder:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```bash
python -m pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder using `.env.example` as a template.

Add your Resend API key and recipient email:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=your_email@example.com
```

Keep your actual `.env` file private. Never commit API keys or credentials to GitHub.

### 5. Start the FastAPI Server

From the backend directory, run:

```bash
python -m uvicorn main:app --reload --port 8000
```

Backend API:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

**Note:** Run both frontend and backend servers simultaneously to use the contact form locally. Configure the backend CORS origins to match your frontend development URL.

## 📧 Contact Form Workflow

The contact form uses the following architecture:

```text
Visitor
   |
   v
React Contact Form
   |
   v
Axios API Request
   |
   v
FastAPI Backend
   |
   v
Resend Email API
   |
   v
Portfolio Owner's Inbox
```

## 👩‍💻 Developer

**Keerthana Sanga**

B.Tech – Computer Science and Engineering

Aspiring Full Stack Developer

- **GitHub:** [keerthanasanga](https://github.com/keerthanasanga)
- **LinkedIn:** [Connect with me](https://www.linkedin.com/in/sanga-keerthana-a9b259320)

---

⭐ If you find this project interesting, feel free to explore the repository!

**Developed with ❤️ by Keerthana Sanga.**