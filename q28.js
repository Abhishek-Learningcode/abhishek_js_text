function getOrder(accountNumber) {
     return new Promise((resolve, reject) => {
        if (accountNumber) {
            resolve(60000)
        } else {
            reject("error")
            
        }
        
    });
    
}

async function fetchOrder() {
    try {
        const data = await getOrder(201)
        if (data) {
            console.log("order:",data);
            
            
        }
    } catch (error) {
        console.log(error);
        
        
    }
}
fetchOrder()
