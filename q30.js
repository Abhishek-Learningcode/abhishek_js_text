function calculateTotal(...amounts) {
    return amounts.reduce((tot,amount)=>{
        return tot+=amount
    },0)
}
console.log(calculateTotal(5000,300,8000,2000));
