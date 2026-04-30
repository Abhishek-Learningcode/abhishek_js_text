class CustomerSupportExecutive{
    name="abhi";
    employeeId=201;
    department="customer service";
    experience=3;

    displayInfo(){
        console.log(this.name,this.employeeId,this.department,this.experience);
        
    }
}

const cse = new CustomerSupportExecutive()
cse.displayInfo()
