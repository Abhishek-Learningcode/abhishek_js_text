function calculateDeliveryCharge(balance,rate=4.5) {
    return (balance*rate)/100
    
}
console.log(calculateDeliveryCharge(20000));
console.log(calculateDeliveryCharge(15000,3.5));
