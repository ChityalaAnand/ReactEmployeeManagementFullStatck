import React, { Component } from 'react';
import Modal from './Modal';
import CreateEmployeeComponent from './CreateEmployeeComponent';
class HeaderComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showEmpModal: false
    };
  }

  addEmployee = () => {
    this.setState({ showEmpModal: true });
  };
  closeEmpModal = () => {
    this.setState({ showEmpModal: false});
  }
  render() {
    return (
      <>
        <nav className="shared-bar">
          <a href="/" className="brand-block">
            Employee Management App
          </a>
          <button className="btn custom-btn" onClick={this.addEmployee}>
            Add Employee
          </button>
        </nav>

        {this.state.showEmpModal && (
          <Modal onClose={this.closeEmpModal}>
            <CreateEmployeeComponent />
          </Modal>
        )}
      </>
    );
  }
}

export default HeaderComponent;
