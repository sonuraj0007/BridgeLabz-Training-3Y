STUDENT RESULT MANAGER - SETUP GUIDE

Requirements:
- Node.js and npm installed
- Internet connection for the first package installation

PROJECT FEATURES:
- Add student
- Load/view all students
- Edit student
- Delete student
- View student details
- React components and useState
- JSON Server backend
- Fetch API for GET, POST, PUT and DELETE
- No useEffect is used. Data is loaded manually using the Load Students button.

FOLDER CONTENTS:
- db.json
- public/index.html
- src/index.js
- src/App.jsx
- src/style.css
- src/components/StudentList.jsx
- src/components/StudentForm.jsx
- src/components/StudentDetails.jsx
- src/services/studentService.js

HOW TO RUN:

1. Extract the ZIP file.

2. Open the student-result-app folder in VS Code.

3. Open a terminal in this folder and install dependencies:
   npm install

4. Start JSON Server in the first terminal:
   npm run server

   JSON Server runs at:
   http://localhost:3001/students

5. Open a SECOND terminal in the same project folder and start React:
   npm start

6. The React app opens at:
   http://localhost:3000

IMPORTANT:
- Keep both terminals running.
- Click "Load Students" to display records from db.json.
- After adding, editing or deleting, click "Load Students" again to refresh the displayed list.
- Sample student records are already included in db.json.
- JSON Server uses version 0.17.4 for compatibility with the included commands.
