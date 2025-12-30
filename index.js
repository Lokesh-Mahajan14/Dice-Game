document.addEventListener("DOMContentLoaded", () => {
    document.addEventListener("click", (e) => {
      // Check if the clicked element is a button
      if (e.target.tagName === "BUTTON") { 
        
        const random1 = Math.floor(Math.random() * 6) + 1;
        const random2 = Math.floor(Math.random() * 6) + 1;
  
        
        const image1 = document.querySelectorAll("img")[0];
        const image2 = document.querySelectorAll("img")[1];
        image1.setAttribute("src", `images/dice${random1}.png`);
        image2.setAttribute("src", `images/dice${random2}.png`);
  
        
        const text = document.querySelectorAll("h1")[0];
        if (random1 === random2) {
          text.innerHTML = "Draw";
        } else if (random1 > random2) {
          text.innerHTML = "Player 1 Wins";
        } else {
          text.innerHTML = "Player 2 Wins";
        }
      }
    });
  });
  