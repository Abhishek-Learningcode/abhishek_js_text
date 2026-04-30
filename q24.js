const Order=[
    {Name:"abhishek",totalOrder:50000},
    {Name:"rohit",totalOrder:30000},
    {Name:"harikesh",totalOrder:80000},
    {Name:"alok",totalOrder:15000}
]

const Deliverycharge=Order.map((ord)=>{
    return {Name:ord.Name,totalOrder:ord.totalOrder(ord.totalOrder*8.5)/100}
})
console.log(Deliverycharge);

const highOrder=Order.filter((ord)=>{
    return ord.totalOrder>40000
})
console.log(highOrder);

const calculateOrder=Order.reduce((tot,ord)=>{
    return tot+=ord.totalOrder
},0)
console.log(calculateOrder);
