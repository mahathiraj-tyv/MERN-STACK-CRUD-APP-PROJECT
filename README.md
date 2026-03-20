NeoBank - MERN Stack Banking Application
Overview

NeoBank is a full-stack banking web application built using the MERN stack. It allows users to perform transactions, apply for loans, interact with an AI chatbot, and manage their financial data securely.

Features:

Customer

- Register & Login (JWT Authentication)

- Deposit & Withdraw Money

- View Transaction History

- Download PDF Bank Statement

- Apply for Loans

- Profile Management (Image Upload)

- AI Chatbot (Ollama Integration)

- Music Player (Jukebox UI)

Admin

- View All Loan Requests

- Approve / Reject Loans

Folder Structure:

```
ONLINE-BANKING/
│
├── backend/
│   │
│   ├── config/
│   │   ├── db.js
│   │   └── multer.js       
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   └── Loan.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── transactionRoutes.js
│   │   ├── loanRoutes.js
│   │   ├── chat.js
│   │   └── userRoutes.js    
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   ├── loanController.js
│   │   └── userController.js   
│   │
│   ├── uploads/              
│   │
│   └── server.js
│
├── frontend/
│   │
│   ├── public/
│   │   ├── images/
│   │   └── music/
│   │
│   ├── src/
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Chatbot.jsx
│   │   │   ├── MusicPlayer.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminLoans.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Transactions.jsx
│   │   │   ├── Deposit.jsx
│   │   │   ├── Withdraw.jsx
│   │   │   ├── Balance.jsx
│   │   │   ├── Loan.jsx
│   │   │   ├── LoanForm.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── styles/
│   │   │   ├── dashboard.css
│   │   │   ├── chatbot.css
│   │   │   └── AdminDashboard.css
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│
├── README.md
└── .gitignore

```


Tech Stack

- Frontend: React.js, Bootstrap

- Backend: Node.js, Express.js

- Database: MongoDB (Mongoose)

- Authentication: JWT

- AI: Ollama (LLaMA3)

- PDF: jsPDF

Project Structure

/client → React frontend
/backend → Express server

Installation
- Backend
- cd backend
- npm install
- npm start
- Frontend
- cd client
- npm install
- npm run dev

Environment Variables

Create a .env file in backend:

JWT_SECRET=your_secret_key

ERD
(User, Transactions, Loans with relationships)

Future Improvements

- Real-time notifications

- Payment gateway integration

- Advanced AI chatbot

- Mobile responsiveness

<img width="1905" height="575" alt="loan approval" src="https://github.com/user-attachments/assets/0a87df43-4853-4c78-993b-e8b354cacaa0" />
<img width="1845" height="902" alt="admin dashboard" src="https://github.com/user-attachments/assets/7618d945-5ec4-4d12-a1ad-1b656a2d9003" />
<img width="1907" height="840" alt="CUSTOMER LOAN" src="https://github.com/user-attachments/assets/11057d54-67d9-4f20-ab79-752ac230ae8f" />
<img width="1878" height="877" alt="CUSTOMER DASHBOARD" src="https://github.com/user-attachments/assets/32890b1f-71d8-418b-995b-827986f3d3d0" />
<img width="1742" height="595" alt="Register" src="https://github.com/user-attachments/assets/a832ef00-6c88-47f1-bbb9-00e135b8224e" />
<img width="1897" height="888" alt="LOGIN" src="https://github.com/user-attachments/assets/605e7e66-156c-41e2-be88-71062d212d4d" />


