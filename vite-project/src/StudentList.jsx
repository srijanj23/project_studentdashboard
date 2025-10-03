import React from 'react';
import StudentItem from './StudentItem';

const StudentList = ({ students, onEdit, onDelete }) => {
  if (students.length === 0) return <p>No students found.</p>;

  return (
    <table className="student-table">
      <thead>
        <tr>
          <th>Name</th><th>Age</th><th>Email</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map(student => (
          <StudentItem
            key={student.id}
            student={student}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  );
};

export default StudentList;
