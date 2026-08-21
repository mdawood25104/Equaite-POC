import React, { useState } from 'react';
import { initialTeacherData } from './mockData';

export default function TeacherDashboard() {
  const [data] = useState(initialTeacherData);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Teacher / Instructor Portal</h2>
      
      {/* Overview */}
      <div style={{ background: '#f4f4f5', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3>{data.teacherInfo.name} - {data.teacherInfo.department}</h3>
        <p><strong>Active Classes:</strong> {data.teacherInfo.activeClasses} | <strong>Total Students:</strong> {data.teacherInfo.totalStudents}</p>
      </div>

      {/* Pending Submissions */}
      <h3>Pending Student Submissions</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
        <thead>
          <tr style={{ background: '#e4e4e7', textAlign: 'left' }}>
            <th style={{ padding: '8px' }}>Student Name</th>
            <th style={{ padding: '8px' }}>Assignment</th>
            <th style={{ padding: '8px' }}>Submitted At</th>
            <th style={{ padding: '8px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.submissionsToGrade.map(sub => (
            <tr key={sub.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '8px' }}>{sub.studentName}</td>
              <td style={{ padding: '8px' }}>{sub.assignment}</td>
              <td style={{ padding: '8px' }}>{sub.submittedAt}</td>
              <td style={{ padding: '8px' }}><button>Grade Submission</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Class Analytics */}
      <h3>Class Performance Summary</h3>
      <ul>
        {data.classAnalytics.map((cls, idx) => (
          <li key={idx} style={{ marginBottom: '8px' }}>
            <strong>{cls.course}:</strong> Avg Grade {cls.averageGrade} | Attendance {cls.attendanceRate}
          </li>
        ))}
      </ul>
    </div>
  );
}