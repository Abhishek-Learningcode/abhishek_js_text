"use strict";
class DeliveryStaff {
}
class Clerk extends DeliveryStaffStaff {
    getSalary() {
        return 2500;
    }
    getRole() {
        return "Clerk";
    }
}
class managerOfficer extends DeliveryStaffStaff {
    getSalary() {
        return 4500;
    }
    getRole() {
        return "manager Officer";
    }
}
const clerk = new Clerk();
console.log(clerk.getRole(), clerk.getSalary());
const managerOfficer = new managerOfficer();
console.log(managerOfficer.getRole(), managerOfficer.getSalary());
