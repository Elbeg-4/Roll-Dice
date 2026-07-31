   
const result = document.getElementById("result");
const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const Rolldice1 = document.getElementById("Roll-Dice");
const roller = document.getElementById("roller")


Rolldice1.addEventListener("click", function(){
    const random = Math.floor(Math.random() * 6)
   result.textContent = diceFaces[random]

   const Roll = document.createElement("div");
   Roll.textContent = diceFaces[random];
   roller.appendChild(Roll);
})




// const box = document.querySelector("box");

// const message = document.createElement("p")

// message.textContent = "Hello JavaScrift";

// box.appendChild(message);           