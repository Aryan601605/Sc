//write a loop from 1 to 100 that:
// (i) print each number
// (ii) stops compeletly when it finds the first number divisble by 7

for(let i=1;i<=100;i++){
    if(i%3===0){
        continue;
    }
    console.log(i);
}