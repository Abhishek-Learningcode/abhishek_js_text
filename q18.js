function closeOrder(Number) {
    try {
        console.log("closing account:",Number);
        console.log("closed successfully");
        
    } catch (error) {
        console.log(error.name+"    "+error.message);
        
    }

    finally {
        console.log("records updated");
        
    }
    
}

closeOrder(111)
