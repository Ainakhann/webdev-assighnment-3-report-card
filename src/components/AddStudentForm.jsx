import React, { useState } from 'react';

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !marks.trim()) return;

    onAddStudent({
      id: Date.now(),
      name: name,
      marks: parseInt(marks, 10),
    });

    setName('');
    setMarks('');
  };

  return (
    <div className="card form-container">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="marks">Marks</label>
          <input
            id="marks"
            type="number"
            placeholder="Enter marks"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            required
            min="0"
            max="100"
          />
        </div>
        <button type="submit" className="btn-primary">Add Student</button>
      </form>
    </div>
  );
}

export default AddStudentForm;
