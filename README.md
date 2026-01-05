# Local Job & Internship Finder for Students

A comprehensive MERN stack web application that connects students with local job opportunities, internships, and freelance work. The platform features role-based authentication, job posting, application tracking, and admin verification system.

## 🚀 Features

### Core Functionality
- **User Authentication**: JWT-based authentication with role-based access control
- **Multi-Role System**: Student, Employer, and Admin roles
- **Job Management**: Create, read, update, delete job postings
- **Application System**: Students can apply for jobs with status tracking
- **Admin Verification**: Employers need admin approval before posting jobs
- **Forgot Password**: Email-based password reset functionality

### User Roles & Permissions
- **Students**: Browse jobs, apply for positions, track applications
- **Employers**: Post jobs, manage their listings, view applications
- **Admins**: Verify employers, manage users, oversee platform

### Technical Features
- **Responsive Design**: Modern UI with Tailwind CSS
- **RESTful APIs**: Well-structured backend with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Security**: Password hashing, JWT tokens, CORS protection
- **Real-time Updates**: Application status tracking

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Nodemailer** - Email functionality

### Development Tools
- **Nodemon** - Auto-restart for development
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📋 Prerequisites

Before running this application, make sure you have:
- **Node.js** (v16 or higher)
- **MongoDB** (running on localhost:27017)
- **Git** (for cloning the repository)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "Local Job & Internship Finder"
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install
```

### 4. Environment Configuration

Create a `.env` file in the `backend` directory with the following variables:

```env
MONGO_URI=mongodb://localhost:27017/job-finder
JWT_SECRET=your-super-secret-jwt-key-here
PORT=5000

# Email configuration (for forgot password)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
FRONTEND_URL=http://localhost:3001
```

## 🚀 Running the Application

### Development Mode

1. **Start MongoDB** (make sure it's running on port 27017)

2. **Start Backend Server**
```bash
cd backend
npm run dev
```
Backend will run on: http://localhost:5000

3. **Start Frontend Server**
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:3000

### Production Mode

1. **Build Frontend**
```bash
cd frontend
npm run build
```

2. **Start Backend**
```bash
cd backend
npm start
```

## 📖 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "skills": ["JavaScript", "React"],
  "location": "New York"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Forgot Password
```http
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

### Job Endpoints

#### Get All Jobs
```http
GET /api/jobs
Authorization: Bearer <token>
```

#### Create Job (Employer only)
```http
POST /api/jobs
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Frontend Developer",
  "description": "Develop amazing UIs",
  "companyName": "Tech Corp",
  "location": "Remote",
  "jobType": "full-time"
}
```

#### Apply for Job (Student only)
```http
POST /api/jobs/:id/apply
Authorization: Bearer <token>
```

### Application Endpoints

#### Get My Applications (Student)
```http
GET /api/applications/my-applications
Authorization: Bearer <token>
```

### Admin Endpoints

#### Get All Employers
```http
GET /api/admin/employers
Authorization: Bearer <admin-token>
```

#### Verify Employer
```http
PUT /api/admin/verify-employer/:id
Authorization: Bearer <admin-token>
```

## 📁 Project Structure

```
Local Job & Internship Finder/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   ├── applicationController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   ├── applicationRoutes.js
│   │   └── adminRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── JobList.jsx
│   │   │   ├── JobDetails.jsx
│   │   │   ├── ApplyJob.jsx
│   │   │   ├── ApplicationStatus.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── EmployerDashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.css
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── README.md
└── TODO.md
```

## 🎨 UI Screenshots

### Login Page
![Login Page](screenshots/login.png)
*Clean, modern login interface with role selection*

### Job Listing
![Job List](screenshots/job-list.png)
*Responsive job listing with filters and search*

### Student Dashboard
![Student Dashboard](screenshots/student-dashboard.png)
*Personalized dashboard for students with application tracking*

### Employer Dashboard
![Employer Dashboard](screenshots/employer-dashboard.png)
*Job management interface for employers*

### Admin Panel
![Admin Panel](screenshots/admin-panel.png)
*Admin interface for user and employer management*

## 🔒 Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Authentication**: Stateless authentication with expiration
- **Role-Based Access**: Different permissions for each user type
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Cross-origin resource sharing configuration
- **Environment Variables**: Sensitive data stored securely

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB database
2. Configure environment variables
3. Build and deploy to cloud platform (Heroku, AWS, etc.)

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Configure API base URL for production

## 🔮 Future Improvements

- [ ] **Real-time Notifications**: WebSocket integration for instant updates
- [ ] **Advanced Search & Filters**: Location-based search, salary filters
- [ ] **File Upload**: Resume and portfolio uploads
- [ ] **Chat System**: Direct messaging between students and employers
- [ ] **Analytics Dashboard**: Platform usage statistics
- [ ] **Mobile App**: React Native mobile application
- [ ] **Payment Integration**: Premium job postings
- [ ] **Email Templates**: Professional email notifications
- [ ] **API Rate Limiting**: Prevent abuse and ensure fair usage
- [ ] **Unit Tests**: Comprehensive test coverage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [Your GitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- React community for amazing documentation
- Tailwind CSS for beautiful styling utilities
- MongoDB for reliable database solutions
- Express.js for robust backend framework

## 📞 Support

For support, email support@jobfinder.com or join our Discord community.

---

**Happy coding! 🎉**
