import React, { useState, useEffect } from 'react';

const StudentForm = ({ onSubmit, editingStudent }) => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');

    // Populate form when editing
    useEffect(() => {
        if (editingStudent) {
            setName(editingStudent.name);
            setAge(editingStudent.age);
            setEmail(editingStudent.email);
        }
    }, [editingStudent]);

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !age || !email) {
            alert('All fields are required!');
            return;
        }

        const student = {
            id: editingStudent ? editingStudent.id : null,
            name,
            age: parseInt(age),
            email,
        };

        onSubmit(student);
        setName('');
        setAge('');
        setEmail('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
            <input value={age} onChange={e => setAge(e.target.value)} placeholder="Age" type="number" />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" />
            <button type="submit">{editingStudent ? 'Update' : 'Add'} Student</button>
        </form>
    );
};

export default StudentForm;
