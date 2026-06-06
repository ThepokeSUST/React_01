


let arr=[1,2,3,4];
console.log(arr);


let brr=arr.splice(2,1);
console.log(arr);
console.log(brr);


const crr=[12,23,34];
crr.splice(1,1);
console.log()
console.log(crr)


let c=crr.filter((i)=>{
    console.log(i)
    return i==9
});
console.log(crr)
console.log(c)