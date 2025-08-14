import React, { Component } from 'react';

export default class CreateEmployeeComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      firstName: '',
      lastName: '',
      emailId: ''
    };
  }

  changeFirstNameHandler = (event) => {
    this.setState({ firstName: event.target.value });
  }

  changeLastNameHandler = (event) => {
    this.setState({ lastName: event.target.value });
  }

  changeEmailHandler = (event) => {
    this.setState({ emailId: event.target.value });
  }

  saveEmployee = (event) => {
    event.preventDefault();
    console.log('Employee => ' + JSON.stringify(this.state));

    // In v7, if you want to navigate after save, you'll need navigate from props (withRouter)
    if (this.props.navigate) {
      this.props.navigate('/api/employee/employees');
    }
  }

  render() {
    return (
      <div className="container">
        <div className="row">
          <div className="card col-md-6 offset-md-3 offset-md-3">
            <div className="card-body">
              <form>
                <div className="form-group">
                  <label>First Name:</label>
                  <input
                    placeholder="First Name"
                    name="firstName"
                    className="form-control"
                    value={this.state.firstName}
                    onChange={this.changeFirstNameHandler}
                  />
                </div>

                <div className="form-group">
                  <label>Last Name:</label>
                  <input
                    placeholder="Last Name"
                    name="lastName"
                    className="form-control"
                    value={this.state.lastName}
                    onChange={this.changeLastNameHandler}
                  />
                </div>

                <div className="form-group">
                  <label>Email Id:</label>
                  <input
                    placeholder="Email Address"
                    name="emailId"
                    className="form-control"
                    value={this.state.emailId}
                    onChange={this.changeEmailHandler}
                  />
                </div>
                <div className="center-button">
                   <button className="btn btn-success" onClick={this.saveEmployee}>Save</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
