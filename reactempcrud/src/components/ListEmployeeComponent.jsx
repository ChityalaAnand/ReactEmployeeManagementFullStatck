import React, { Component } from 'react'
import EmployeeService from '../services/EmployeeService'

export default class ListEmployeeComponent extends Component {
    constructor(props) {
        super(props)

        this.state = {
            employees: []
        }
    }
    componentDidMount() {
        EmployeeService.getEmployee().then((res) => {
            this.setState({ employees: res.data });
        });
    }
    render() {
        return (
            <div>
                <h2 className="text-center">Employee List</h2>
                <div className="row">
                    <table className="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Phone Number</th>
                                <th>Date Of Birth</th>
                                <th>Department</th>
                                <th>Date Of Joining</th>
                                <th>Salary</th>
                                <th>EmailId</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                this.state.employees.map(employee =>
                                    <tr key={employee.id}>
                                        <td>{employee.firstName}</td>
                                        <td>{employee.lastName}</td>
                                        <td>{employee.emailId}</td>
                                        <td>
                                            <button className="btn custom-btn" onClick={() => this.deleteEmployee(employee.id)}>DELETE</button>
                                            <button className="btn custom-btn" onClick={() => this.updateEmployee(employee.id)}>UPDATE</button>
                                        </td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }
}
