const Order =[
    {holderName:"rahul",item:40000},
    {holderName:"pranay",item:30000},
    {holderName:"laxmi",item:20000}
]

const increaseOrder=function(Order){
    return Order.map((ord)=>{
        return {holderName:ord.holderName,item:ord.item+5000}
    })
}
console.log(increaseOrder(Order));
