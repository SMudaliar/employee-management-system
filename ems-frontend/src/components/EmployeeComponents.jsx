import React, { useState } from "react";
import { createEmployee } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const EmployeeComponents = () => {
  const [empCode, setEmpCode] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [salary, setSalary] = useState("");

const navigator = useNavigate();

  function saveEmployee(e){
    e.preventDefault();

  const employee ={empCode,firstName,lastName,email,department,username,password,salary}  

createEmployee(employee).then((response)=>{
console.log(response.data);
navigator('/employee')
})
  }

  return (
    <div className="container">
      <div className="row">
        <div className="card col-md-8 offset-md-3 offset-md-3">
          <div className="card-body">
            <form>
              {/* Emp Code - Full Width */}
              <div className="row mb-3">
                <label className="form-label">Emp Code</label>
                <input
                  type="text"
                  placeholder="Enter EmpCode"
                  name="empCode"
                  value={empCode}
                  className="form-control"
                  onChange={(e) => setEmpCode(e.target.value)}
                />
              </div>

              {/* First Name + Last Name */}
              <div className="row mb-3">
                <div className="col">
                  <label className="form-label">First Name</label>
                  <input
                    type="text"
                    placeholder="Enter First Name"
                    name="firstName"
                    value={firstName}
                    className="form-control"
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div className="col">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    placeholder="Enter Last Name"
                    name="lastName"
                    value={lastName}
                    className="form-control"
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>

              {/* Department + Email */}
              <div className="row mb-3">
                <div className="col">
                  <label className="form-label">Department</label>
                  <input
                    type="text"
                    placeholder="Enter Department"
                    name="department"
                    value={department}
                    className="form-control"
                    onChange={(e) => setDepartment(e.target.value)}
                  />
                </div>
                <div className="col">
                  <label className="form-label">Email</label>
                  <input
                    type="text"
                    placeholder="Enter Email"
                    name="email"
                    value={email}
                    className="form-control"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Username + Password */}
              <div className="row mb-3">
                <div className="col">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    placeholder="Enter Username"
                    name="username"
                    value={username}
                    className='form-control'
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="col">
                  <label className="form-label">Password</label>
                  <input
                    type="text"
                    placeholder="Enter Password"
                    name="password"
                    value={password}
                    className='form-control'
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Salary - Full Width */}
              <div className="row mb-3">
                <label className="form-label">Salary</label>
                <input
                  type="number"
                  placeholder="Enter Salary"
                  name="salary"
                  value={salary}
                 className='form-control'
                  onChange={(e) => setSalary(e.target.value)}
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  className="btn btn-success"
                    onClick={saveEmployee}
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponents;
