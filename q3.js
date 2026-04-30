class Order{
    constructor(Number,holderName,balance){
        this.Number=Number
        this.holderName=holderName
        this.balance=balance
    }

    displayInfo(){
        console.log(this.Number,this.holderName,this.balance);
        
    }
}

const acc = new Order(777,"abhishek",1200)
acc.displayInfo()
