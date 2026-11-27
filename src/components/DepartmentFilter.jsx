import React from 'react';
import { DEPARTMENTS } from '../data/constants';

export default function DepartmentFilter({ selectedDept, onSelectDept, notices }) {
  // Compute count of notices per department
  const getDeptCount = (deptId) => {
    if (deptId === 'ALL') return notices.length;
    return notices.filter(n => n.department === deptId || n.department === 'ALL').length;
  };

  return (
    <div className="dept-tabs-wrap">
      {DEPARTMENTS.map((dept) => {
        const count = getDeptCount(dept.id);
        const isActive = selectedDept === dept.id;

        return (
          <button
            key={dept.id}
            className={`dept-pill ${isActive ? 'active' : ''}`}
            onClick={() => onSelectDept(dept.id)}
          >
            <span 
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: isActive ? '#ffffff' : dept.color,
                display: 'inline-block'
              }}
            />
            <span>{dept.code}</span>
            <span className="count-badge">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
