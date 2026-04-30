const Order = [
    { name: "abhi", transactions: 15 },
    { name: "tom", transactions: 8 },
    { name: "jarry", transactions: 23 },
    { name: "xyz", transactions: 5 }
];

function findMostActiveOrder(Order) {
    let max = Order[0];
    for (let i = 1; i < Order.length; i++) {
        let cust = Order[i];
        if (cust.transactions > max.transactions) {
            max = cust;
        } else {
            max = max; 
        }
    }
    return max;
}

console.log(findMostActiveOrder(Order));
