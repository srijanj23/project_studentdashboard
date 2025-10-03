import React from 'react';

const StudentItem = ({ student, onEdit, onDelete }) => (
  <tr>
    <td>{student.name}</td>
    <td>{student.age}</td>
    <td>{student.email}</td>
    <td>
      <button onClick={() => onEdit(student)}>Edit</button>
      <button onClick={() => onDelete(student.id)}>Delete</button>
    </td>
  </tr>
);

export default StudentItem;
