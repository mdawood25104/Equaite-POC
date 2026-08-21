import React, { useState } from 'react';
import { initialStudentData } from './mockData';

export default function StudentDashboard() {
  const [data] = useState(initialStudentData);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Student Portal</h2>
      
      {/* Overview */}
      <div style={{ background: '#f4f4f5', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3>Welcome back, {data.studentInfo.name} ({data.studentInfo.id})</h3>
        <p><strong>Overall Progress:</strong> {data.studentInfo.overallProgress}</p>
        <p><strong>Enrolled Courses:</strong> {data.studentInfo.enrolledCourses.join(', ')}</p>
      </div>

      {/* Assignments */}
      <h3>My Assignments</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
        <thead>
          <tr style={{ background: '#e4e4e7', textAlign: 'left' }}>
            <th style={{ padding: '8px' }}>Title</th>
            <th style={{ padding: '8px' }}>Due Date</th>
            <th style={{ padding: '8px' }}>Status</th>
            <th style={{ padding: '8px' }}>Grade</th>
          </tr>
        </thead>
        <tbody>
          {data.assignments.map(item => (
            <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '8px' }}>{item.title}</td>
              <td style={{ padding: '8px' }}>{item.dueDate}</td>
              <td style={{ padding: '8px' }}>{item.status}</td>
              <td style={{ padding: '8px' }}>{item.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Announcements */}
      <h3>Recent Announcements</h3>
      {data.announcements.map(ann => (
        <div key={ann.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '6px', marginBottom: '10px' }}>
          <h4>{ann.title} <small>({ann.date})</small></h4>
          <p>{ann.message}</p>
          <small>Posted by: {ann.author}</small>
        </div>
      ))}
    </div>
  );
}