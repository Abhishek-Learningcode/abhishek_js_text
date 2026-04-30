function payment(item,order) {
    try {
        if (order>item) {
            throw new Error("payment limit croccs")
            
        }
        item-=order
        console.log(" successful, balance:",item);
        
    } catch (error) {
        console.log(error.name+"    "+error.message);
        
    }
    
}

payment(500,10)
payment(1000,7000)
