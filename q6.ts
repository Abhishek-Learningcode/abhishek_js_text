function getOrderInfo<T>(info:T):T{
    return info
}

console.log(getOrderInfo<number>(101));
console.log(getOrderInfo<string>("abhi"));
console.log(getOrderInfo<object>({Number:101,holderName:"abhi",balance:43000}));
