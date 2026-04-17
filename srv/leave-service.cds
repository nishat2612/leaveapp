using leave from '../db/schema';

service LeaveService {

    entity Employees        as projection on leave.Employee;
    entity Leads            as projection on leave.Lead;
    entity LeaveRequests    as projection on leave.LeaveRequest;
    
    // 🔘 Actions (Buttons in UI)
    action applyLeave(
        empId     : String,
        startDate : Date,
        endDate   : Date,
        reason    : String
    ) returns String;

    action approveLeave(
        requestID : UUID,
        approverId: String,
        comments  : String
    ) returns String;

    action rejectLeave(
        requestID : UUID,
        approverId: String,
        comments  : String
    ) returns String;
}