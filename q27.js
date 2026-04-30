function checkOrderDelivery(status) {
     return new Promise((resolve, reject) => {
        if (status) {
            resolve("approved")
        } else {
            reject("rejected")
            
        }
        
    });
    
}
checkOrderDelivery(true) .then((result) => {
    console.log(result);
    
}).catch((err) => {
    console.log(err);
    
});
