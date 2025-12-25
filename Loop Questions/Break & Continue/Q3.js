// print first 5 odd numbers only

let count = 0;
for(let i=1;i<=100;i++){
    if(i%2===1){
        count++;
        console.log(i);
    }
    if(count===5){
        break;
    }
}