# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 🎓 Student Management System

## 1. Project Overview

Student Management System is a full-stack web application developed to manage student information in an easy and organized way.

This application allows users to add new student records, view student details, update existing information, delete records, search students, and filter students according to their courses.

The main goal of this project is to reduce manual work and make student record management faster, easier, and more efficient.

---

## 2. Project Objectives

The main objectives of this project are:

- To maintain student records digitally.
- To make adding and updating student information easy.
- To provide quick access to student details.
- To reduce manual record management.
- To search students by name and roll number.
- To filter students according to their courses.
- To store student information securely in a database.

---

## 3. Technologies Used

### Frontend
- React.js – Used to build the user interface.
- JavaScript – Used to implement application functionality.
- HTML – Used to structure the application.
- Tailwind CSS – Used for styling and responsive design.

### Backend
- Python – Backend programming language.
- Django – Used to build backend functionality.
- Django REST Framework – Used to create REST APIs.

### Database
- MySQL – Used to store student information.

---

## 4. Main Features

### 4.1 Add Student
Users can add new student records by entering:
- Name
- Roll Number
- Email
- Phone Number
- Course
- Address
- Date of Birth

### 4.2 View Students
Users can view all registered student records in a table format.

### 4.3 Update Student
Users can edit existing student information whenever required.

### 4.4 Delete Student
Users can delete student records that are no longer needed.

### 4.5 Search Student
Users can search students using their name or roll number.

### 4.6 Course Filter
Users can filter student records according to their selected course.

### 4.7 Reset Filter
Users can reset the search field and course filter to display all students.

### 4.8 View Student Details
Users can view complete student information in a popup.

### 4.9 Dashboard
The dashboard displays the total number of students.

### 4.10 Form Validation
The application includes form validation to prevent incomplete or invalid entries.

---

## 5. Project Folder Structure

```text
my-fullstack-app/
│
├── backend/
│   ├── combination/
│   ├── api/
│   ├── manage.py
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Navbar.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── public/
│   ├── package.json
│   └── ...
│
└── README.md
```

---

## 6. Database Information

The project uses MySQL to store student records.

### Student Table Fields

| Field Name | Description |
|---|---|
| id | Unique student ID |
| name | Student name |
| roll_number | Student roll number |
| email | Student email |
| phone | Student phone number |
| course | Student course |
| address | Student address |
| date_of_birth | Student date of birth |
| created_at | Record creation date |

---

## 7. API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /students/ | Get all students |
| POST | /students/ | Add a student |
| GET | /students/id/ | Get one student |
| PUT | /students/id/ | Update student |
| DELETE | /students/id/ | Delete student |

---

## 8. Installation and Setup

### Prerequisites
- Python installed
- Node.js installed
- MySQL installed
- VS Code

### Backend Setup

1. Open the backend folder.
2. Activate the Python virtual environment.
3. Install the required dependencies.
4. Configure the MySQL database settings.
5. Run database migrations.
6. Start the Django server.

```bash
pip install django djangorestframework mysqlclient
python manage.py migrate
python manage.py runserver
```

Backend URL:

http://127.0.0.1:8000/

### Frontend Setup

1. Open a new terminal.
2. Navigate to the frontend folder.
3. Install dependencies.
4. Start the React development server.

```bash
npm install
npm run dev
```

Frontend URL:

http://localhost:5173/

---

## 9. Application Workflow

1. User opens the Student Management System.
2. React displays the application interface.
3. User enters student information.
4. React sends the information to the Django REST API.
5. Django processes the request.
6. Student information is stored in MySQL.
7. The frontend displays the updated student records.

---

## 10. Future Enhancements

The following features can be added in future versions:

- Student Login System
- Admin Authentication
- Attendance Management
- Export Student Records to PDF or Excel
- Advanced Dashboard Reports

---

## 11. Conclusion

The Student Management System provides a simple and effective way to manage student records.

This project helped in understanding full-stack web development using React, Django REST Framework, and MySQL.

It also provided practical experience in API integration, database operations, CRUD functionality, and frontend development.

---

**Project Type:** Full Stack Web Development

**Status:** Completed