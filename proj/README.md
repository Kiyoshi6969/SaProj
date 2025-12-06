# 💼 Job Posting Application

A full-stack web application for managing job postings with complete CRUD (Create, Read, Update, Delete) functionality. Built with React.js frontend and Node.js/Express backend, connected to MySQL database via XAMPP.

## 📋 Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Step-by-Step Setup Instructions](#step-by-step-setup-instructions)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Troubleshooting](#troubleshooting)

## ✨ Features

### CRUD Operations
- **Create**: Add new job postings with details like title, company, location, description, requirements, salary, and employment type
- **Read**: View all job postings in a responsive grid layout
- **Update**: Edit existing job postings with a pre-filled form
- **Delete**: Remove job postings with confirmation dialog

### Additional Features
- Clean and modern user interface
- Responsive design (works on desktop and mobile)
- Real-time form validation
- Success/error message notifications
- Loading states for better UX
- Search and filter capabilities (ready for future enhancement)

## 🛠️ Technologies Used

- **Frontend**: React.js 18, Axios, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MySQL (via XAMPP)
- **Package Manager**: npm

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **XAMPP** - [Download here](https://www.apachefriends.org/)
3. **Code Editor** (VS Code recommended)
4. **Web Browser** (Chrome, Firefox, or Edge)

## 🚀 Step-by-Step Setup Instructions

### Step 1: Install and Start XAMPP

1. **Download XAMPP**
   - Visit [https://www.apachefriends.org/](https://www.apachefriends.org/)
   - Download XAMPP for Windows
   - Run the installer and follow the installation wizard
   - Install to default location (usually `C:\xampp`)

2. **Start XAMPP Control Panel**
   - Open XAMPP Control Panel from Start Menu or Desktop shortcut
   - Click **Start** button next to **Apache** (for web server)
   - Click **Start** button next to **MySQL** (for database)
   - Both should show green "Running" status

   ![XAMPP Control Panel](https://i.imgur.com/example.png)

3. **Verify MySQL is Running**
   - Open your web browser
   - Go to `http://localhost/phpmyadmin`
   - You should see phpMyAdmin interface (MySQL management tool)

### Step 2: Create the Database

1. **Open phpMyAdmin**
   - In your browser, navigate to `http://localhost/phpmyadmin`

2. **Create Database**
   - Click on "New" in the left sidebar
   - Enter database name: `jobposting_db`
   - Choose collation: `utf8mb4_general_ci`
   - Click "Create"

3. **Import Schema (Optional)**
   - Select the `jobposting_db` database
   - Click on "Import" tab
   - Choose file: `database/schema.sql` from this project
   - Click "Go" to import

   **OR** manually create the table:
   - Click on "SQL" tab
   - Copy and paste the SQL from `database/schema.sql`
   - Click "Go"

### Step 3: Configure Backend

1. **Navigate to Backend Directory**
   ```bash
   cd backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   - Copy `.env.example` to `.env`:
     ```bash
     copy .env.example .env
     ```
   - Open `.env` file and update if needed:
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=
     DB_NAME=jobposting_db
     DB_PORT=3306
     PORT=5000
     ```
   - **Note**: If you set a MySQL password during XAMPP setup, add it to `DB_PASSWORD`

### Step 4: Configure Frontend

1. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

### Step 5: Start the Application

**Option 1: Run Backend and Frontend Separately**

1. **Terminal 1 - Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   - You should see: `🚀 Server running on http://localhost:5000`
   - You should see: `✅ Database connected successfully!`

2. **Terminal 2 - Start Frontend**
   ```bash
   cd frontend
   npm start
   ```
   - React app will open automatically at `http://localhost:3000`

**Option 2: Run Both Together (if concurrently installed)**
```bash
# From root directory
npm run dev
```

### Step 6: Access the Application

- Open your browser and go to: `http://localhost:3000`
- You should see the Job Posting Manager interface

## 📁 Project Structure

```
ProjectSa/
├── backend/
│   ├── config/
│   │   └── database.js          # Database connection and configuration
│   ├── routes/
│   │   └── jobs.js              # CRUD API routes for jobs
│   ├── .env.example             # Environment variables template
│   ├── package.json             # Backend dependencies
│   └── server.js                # Express server entry point
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── App.js               # Main React component
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   └── package.json             # Frontend dependencies
├── database/
│   └── schema.sql               # MySQL database schema
├── .gitignore                   # Git ignore file
├── package.json                 # Root package.json
└── README.md                    # This file
```

## 🔌 API Endpoints

All endpoints are prefixed with `/api/jobs`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobs` | Get all job postings |
| GET | `/api/jobs/:id` | Get a single job posting by ID |
| POST | `/api/jobs` | Create a new job posting |
| PUT | `/api/jobs/:id` | Update an existing job posting |
| DELETE | `/api/jobs/:id` | Delete a job posting |

### Example API Request (Create Job)

```javascript
POST http://localhost:5000/api/jobs
Content-Type: application/json

{
  "title": "Senior Software Engineer",
  "company": "Tech Corp",
  "location": "New York, NY",
  "description": "We are looking for an experienced software engineer...",
  "requirements": "5+ years experience, Node.js, React",
  "salary": "$120,000 - $150,000",
  "employment_type": "Full-time"
}
```

## 📸 Screenshots

### Main Interface
The application features a clean, modern interface with:
- Header with gradient background
- Add New Job button
- Job cards in a responsive grid layout
- Edit and Delete buttons for each job

### Add/Edit Form
- Comprehensive form with all job fields
- Required field validation
- Dropdown for employment type
- Cancel and Submit buttons

## 🐛 Troubleshooting

### Issue: "Cannot connect to database"
**Solution:**
- Ensure MySQL is running in XAMPP Control Panel
- Check that database name in `.env` matches the one in phpMyAdmin
- Verify MySQL username and password in `.env` file
- Try accessing `http://localhost/phpmyadmin` to test MySQL connection

### Issue: "Port 5000 already in use"
**Solution:**
- Change `PORT` in `backend/.env` to a different port (e.g., 5001)
- Update `API_URL` in `frontend/src/App.js` to match the new port

### Issue: "Port 3000 already in use"
**Solution:**
- React will automatically suggest using a different port
- Or manually set port: `set PORT=3001 && npm start`

### Issue: "Module not found" errors
**Solution:**
- Delete `node_modules` folders
- Run `npm install` in both `backend` and `frontend` directories

### Issue: CORS errors
**Solution:**
- Ensure backend server is running
- Check that `cors` middleware is enabled in `backend/server.js`
- Verify API URL in `frontend/src/App.js` matches backend port

## 📝 Database Schema

The `jobs` table has the following structure:

| Column | Type | Description |
|--------|------|-------------|
| id | INT (Primary Key, Auto Increment) | Unique job identifier |
| title | VARCHAR(255) | Job title |
| company | VARCHAR(255) | Company name |
| location | VARCHAR(255) | Job location |
| description | TEXT | Job description |
| requirements | TEXT | Job requirements (optional) |
| salary | VARCHAR(100) | Salary range (optional) |
| employment_type | VARCHAR(50) | Type of employment (optional) |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

## 🎯 CRUD Operations Explained

### Create (POST)
- User fills out the job posting form
- Form data is sent to backend API
- Backend validates and inserts data into MySQL
- New job appears in the list

### Read (GET)
- Application fetches all jobs on load
- Jobs are displayed in a responsive grid
- Each job card shows all relevant information

### Update (PUT)
- User clicks "Edit" on a job card
- Form is pre-filled with existing data
- User modifies fields and submits
- Backend updates the record in MySQL
- Updated job appears in the list

### Delete (DELETE)
- User clicks "Delete" on a job card
- Confirmation dialog appears
- On confirmation, backend deletes record from MySQL
- Job is removed from the list

## 👨‍💻 Development

### Adding New Features
- Backend routes: Add to `backend/routes/jobs.js`
- Frontend components: Modify `frontend/src/App.js` or create new components
- Database changes: Update `database/schema.sql` and run migrations

### Code Quality
- Code is properly commented
- Error handling implemented
- Input validation on both frontend and backend
- Clean separation of concerns (routes, config, UI)

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

---

**Happy Coding! 🚀**

