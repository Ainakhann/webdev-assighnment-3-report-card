import React from 'react';
import StudentRow from './StudentRow';

function StudentTable({ students, onUpdateMarks }) {
  return (
    <div className="card table-container">
      <h2>Student List</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Marks</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  onUpdateMarks={onUpdateMarks}
                />
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center text-muted">
                  No students added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
