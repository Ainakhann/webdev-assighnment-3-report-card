import React from 'react';

function Stats({ students }) {
  const totalStudents = students.length;
  
  const averageMarks = totalStudents > 0
    ? (students.reduce((sum, student) => sum + student.marks, 0) / totalStudents).toFixed(2)
    : 0;

  const passedStudents = students.filter(student => student.marks >= 40).length;
  const failedStudents = totalStudents - passedStudents;

  return (
    <div className="card stats-container">
      <h2>Statistics</h2>
      <div className="stats-grid">
        <div className="stat-box">
          <h3>Total Students</h3>
          <p className="stat-value">{totalStudents}</p>
        </div>
        <div className="stat-box">
          <h3>Average Marks</h3>
          <p className="stat-value">{averageMarks}</p>
        </div>
        <div className="stat-box stat-pass">
          <h3>Passed</h3>
          <p className="stat-value">{passedStudents}</p>
        </div>
        <div className="stat-box stat-fail">
          <h3>Failed</h3>
          <p className="stat-value">{failedStudents}</p>
        </div>
      </div>
    </div>
  );
}

export default Stats;
