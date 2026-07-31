# 🎧 AI-Powered Customer Support Platform

A full-stack, real-time customer support platform with built-in AI — automatic sentiment analysis, smart ticket categorization, live chat, and AI-assisted agent replies. Built to mirror how tools like Zendesk and Intercom work under the hood.

---

## ✨ Features

- 🔐 **JWT Authentication** — Signup/Login with role-based access (Customer / Agent / Admin)
- 🤖 **AI Sentiment Analysis** — Every ticket is automatically analyzed for customer sentiment (positive/neutral/negative)
- 🏷️ **AI Auto-Categorization** — Tickets are automatically classified into Billing, Technical, Account, or General
- 💬 **Real-Time Chat** — WebSocket-powered live chat between customers and support agents
- ✨ **AI Reply Suggestions** — Agents get instant AI-generated reply suggestions based on ticket context
- 📊 **Analytics Dashboard** — Visual breakdown of tickets by status, sentiment, category, and priority (charts)
- 🔍 **Search & Filter** — Filter tickets by status, priority, category, sentiment, or search by title
- 📥 **CSV Export** — Export filtered ticket data for reporting
- 📧 **Email Notifications** — Automatic email confirmation when a ticket is created
- 🌗 **Dark/Light Mode** — Fully themeable UI with smooth transitions
- 🔔 **Toast Notifications** — Real-time UI feedback for all actions
- 👤 **Profile Management** — Users can update their username and password

---

## 🛠️ Tech Stack

**Frontend**
- React.js (Vite)
- Tailwind CSS
- Recharts (data visualization)
- React Router
- Axios

**Backend**
- Django + Django REST Framework
- Django Channels + Daphne (WebSockets for real-time chat)
- JWT Authentication (SimpleJWT)

**Database**
- MongoDB Atlas (via MongoEngine)

**AI / ML**
- VADER Sentiment Analysis (NLP-based sentiment detection)
- Custom keyword-based classification engine (auto-categorization)
- Rule-based AI reply suggestion engine

**Other**
- Gmail SMTP (email notifications)
- Git & GitHub (version control)

---

## 📸 Screenshots

> Add screenshots of your Login page, Dashboard, Analytics page, and Chat here.

---

## 🏗️ Architecture

____________________________________________________________________________________________________________




______________________________________PROJECT STRUCTURE______________________________________

<img width="765" height="397" alt="image" src="https://github.com/user-attachments/assets/bff5eb28-c414-49a5-8a7a-4fe848ea9fd8" />

____________________________________________END____________________________________________


---

## 🚀 Getting Started

### Prerequisites
- Python 3.12+
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Gmail account with App Password (for email notifications)

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Mac/Linux

pip install -r requirements.txt
```

Create a `.env` file inside `backend/`:

________________________________________________



MONGO_URI=your_mongodb_connection_string
DB_NAME=ai_support_db
EMAIL_HOST_USER=your_email@gmail.com
EMAIL_HOST_PASSWORD=your_gmail_app_password

__________________________________________________





Run the server:

```bash
python manage.py runserver
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`

---

## 👥 User Roles

| Role | Permissions |
|---|---|
| **Customer** | Create tickets, view own tickets, chat with agent |
| **Agent** | View all tickets, update status, chat with customers, get AI reply suggestions |
| **Admin** | Full access — same as Agent plus analytics oversight |

---

## 🔮 Future Improvements

- OpenAI/LLM integration for more advanced reply generation
- Push notifications
- File attachments in chat
- Multi-language support

---

## 📄 License

This project is open source and available for learning purposes.

---

## 🙋 Author

Built by Ganesh Mahajan as a full-stack AI-powered SaaS project — demonstrating end-to-end development from database design to real-time systems and AI integration.
