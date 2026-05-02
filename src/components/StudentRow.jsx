import React from 'react';

function StudentRow({ student, onUpdateMarks }) {
  const isPass = student.marks >= 40;

  const handleMarksChange = (e) => {
    let newMarks = parseInt(e.target.value, 10);
    if (isNaN(newMarks)) {
      newMarks = 0;
    }
    // ensure within valid bounds if desired, but updating state immediately is required
    onUpdateMarks(student.id, newMarks);
  };

  return (
    <tr>
      <td>{student.name}</td>
      <td>
        <input
          type="number"
          className="marks-input"
          value={student.marks}
          onChange={handleMarksChange}
          min="0"
          max="100"
        />
      </td>
      <td>
        <span className={`status-badge ${isPass ? 'status-pass' : 'status-fail'}`}>
          {isPass ? 'Pass' : 'Fail'}
        </span>
      </td>
    </tr>
  );
}

export default StudentRow;
