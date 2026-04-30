function createDelivery(Number,holderName,kycStatus) {
    try {
        if (!kycStatus) {
            throw new Error("kyc missing document")
            
        }
        console.log("account created:",Number,holderName);
        
    } catch (error) {
        console.log(error.name+"    "+error.message);
        
    }
    
}

createDelivery(401,"laksh",false)
createDelivery(420,"ashraf",true)
