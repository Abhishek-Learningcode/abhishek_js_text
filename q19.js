class InvalidAccountException extends Error{
    constructor(message){
        super(message)
        this.name="InvalidAccountException"
    }
}

function getOrder(Number) {
    const Orderid=[101,102,103]
    if (!Orderid.includes(Number)) {
        throw new InvalidAccountException("item not found: "+Number)
        
    }
    console.log("item found:",Number);
    
}

try {
    getOrder(999)
    
} catch (error) {
    console.log(error.name+"    "+error.message);
    
}
