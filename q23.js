const Order=[
    {holderName:"abhishek",balance:50000},
    {holderName:"satyam",balance:30000},
    {holderName:"ritesh",balance:80000},
    {holderName:"mohit",balance:15000}
]

function filterHighValueOder(Order,limit) {
    return Order.filter((ord)=>{
        return ord.balance>limit
    })
}
console.log(filterHighValueOder(Order,40000));
