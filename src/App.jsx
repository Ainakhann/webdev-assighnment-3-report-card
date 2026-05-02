import React, { useState } from 'react';
import AddStudentForm from './components/AddStudentForm';
import StudentTable from './components/StudentTable';
import Stats from './components/Stats';
import './App.css';

function App() {
  // Pre-filled data
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Smith', marks: 85 },
    { id: 2, name: 'Bob Jones', marks: 32 },
    { id: 3, name: 'Charlie Brown', marks: 45 },
  ]);

  const handleAddStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  const handleUpdateMarks = (id, newMarks) => {
    setStudents(
      students.map((student) =>
        student.id === id ? { ...student, marks: newMarks } : student
      )
    );
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Management System</h1>
      </header>
      
      <main className="app-main">
        <div className="left-column">
          <AddStudentForm onAddStudent={handleAddStudent} />
          <Stats students={students} />
        </div>
        
        <div className="right-column">
          <StudentTable
            students={students}
            onUpdateMarks={handleUpdateMarks}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
