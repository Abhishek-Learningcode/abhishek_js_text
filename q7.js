class Branch{
    constructor(branchName,IFSC,managerName){
        this.branchName=branchName
        this.IFSC=IFSC
        this.managerName=managerName
    }

    displayInfo(){
        console.log(this.branchName,this.IFSC,this.managerName);
        
    }
}

const branch = new Branch("Malad","SBI01234","abhishek yadav")
branch.displayInfo()
