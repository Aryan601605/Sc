function rps(user,computer){
    if(user===computer) return "draw";

    if(user === "rock" && computer === "scissor") return "user Wins";
    if(user === "scissor" && computer === "paper") return "user Wins";
    if(user === "paper" && computer === "rock") return "user Wins";

    return "computer Wins";
}
console.log(rps("rock","rock"));


