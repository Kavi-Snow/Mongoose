 const mongoose = require('mongoose');
 
 const Employee = new mongoose.Schema({
    EMPLOYEE_ID: Number,
    FIRST_NAME: String,
    LAST_NAME: Number,
    HIRE_DATE: Date,
    EMAIL: String,
    PHONE_NUMBER: Number,
    JOB_ID: String,
    SALARY: Number,
    COMMISSION_PCT: String,
    MANAGER_ID: Number,
    DEPARTMENT_ID: Number

 });
 
 
module.exports = mongoose.model(
 'employee', Employee, 'employeeDetails');
