import React, { useState } from 'react';
import CreateEmployeeComponent from './CreateEmployeeComponent';

function HeaderComponent() {
  const [showEmpModal, setShowEmpModal] = useState(false);

  const addEmployee = () => setShowEmpModal(true);
  const closeEmpModal = () => setShowEmpModal(false);

  return (
    <>
      <nav className="shared-bar">
        <a href="/" className="brand-block">Employee Management App</a>
        <button className="btn custom-btn" onClick={addEmployee}>Add Employee</button>
      </nav>
      {showEmpModal && (
        <div className="employee-form-container">
          <CreateEmployeeComponent onClose={closeEmpModal} />
        </div>
      )}
    </>
  );
}

export default HeaderComponent;
