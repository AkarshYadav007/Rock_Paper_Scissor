let userscore = 0;
let compscore = 0;

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice"); 

const msg = document.querySelector("#msg");

const msgcont = document.querySelector(".msg-container");

const gencompchoice = () => {
    const compidx = ["stone", "paper", "scissor"];
    const randomidx = Math.floor(Math.random() * 3);
    return compidx[randomidx];
};

const drawgame = () => {
    msg.innerText = "Game was DRAW"
    msgcont.style.backgroundColor = "#0d1b2a";
};

const showwinner = (userwin,userchoice,compchoice) => {
    if(userwin){
        userscore++;
        userscorepara.innerText = userscore;
        msg.innerText = `You Won as your ${userchoice} beats ${compchoice}`;
        msgcont.style.backgroundColor = "green";
    }
    else{
        compscore++;
        compscorepara.innerText = compscore;
        msg.innerText = `You lose as ${compchoice} beats your ${userchoice}`;
        msgcont.style.backgroundColor = "red";
    }

};

const playgame = (userchoice) => {
    console.log("User Choice is equal to = ",userchoice);
    const compchoice = gencompchoice();
    console.log("Computer Choice is equal to = ",compchoice);


    if(userchoice === compchoice){
        drawgame();
    }else{
        let userwin = true;
        if(userchoice === "stone"){
           userwin = compchoice === "paper" ? false : true;
        }else if (userchoice === "paper"){
            userwin = compchoice === "scissor" ? false : true;
        }else{
            userwin = compchoice === "stone" ? false : true;
        }
        showwinner(userwin,userchoice,compchoice);
        }
    };


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        // Add glow effect
        choice.classList.add("active");

        // Remove it after a short delay (so it doesn't stay glowing)
        setTimeout(() => {
            choice.classList.remove("active");
        }, 300);

        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});
