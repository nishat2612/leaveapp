namespace leave;

entity Employee {
    key empId     : String(10);
    firstName     : String;
    lastName      : String;
    email         : String;
    contact       : String;
    
}

entity Lead {
    key empId     : String(10);
    firstName     : String;
    lastName      : String;
    email         : String;
    contact       : String;
    
}

entity LeaveRequest {
    key ID        : UUID;
    employee      : Association to Employee;
    startDate     : Date;
    endDate       : Date;
    reason        : String;
    status        : String;
    currentLevel  : String;
    createdAt     : Timestamp;
    updatedAt     : Timestamp;
}