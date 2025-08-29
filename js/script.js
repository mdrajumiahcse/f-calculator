// Emoji rain function
function emojiRain() {
  const emojis = ["🎉","😂","🍭","🍬","⭐","🐶","🌈","🤪"];
  for(let i=0; i<10; i++){
    const span = document.createElement("span");
    span.innerText = emojis[Math.floor(Math.random()*emojis.length)];
    span.className = "emoji-rain";
    span.style.left = Math.random()*100 + "vw";
    span.style.fontSize = (20+Math.random()*30)+"px";
    document.body.appendChild(span);
    setTimeout(() => { span.remove(); }, 3000);
  }
}

function calculate() {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const op = document.getElementById('operation').value;
  let res;
  let funnyMsg = "";

  if (isNaN(num1) || isNaN(num2)) {
    document.getElementById('result').innerText = "Oi! Number ta den na 😜";
    emojiRain();
    return;
  }

  switch(op) {
    case "add":
      res = num1 + num2;
      funnyMsg = "Wow! You added like a genius! 🤓";
      break;
    case "sub":
      res = num1 - num2;
      funnyMsg = "Oops! You subtracted... careful! 😅";
      break;
    case "mul":
      res = num1 * num2;
      funnyMsg = "Boom! Multiplication magic! 💥";
      break;
    case "div":
      if(num2 === 0){
        document.getElementById('result').innerText = "Division by zero? Are you crazy? 🤯";
        emojiRain();
        return;
      }
      res = num1 / num2;
      funnyMsg = "Division done! Smooth operator! 🕶️";
      break;
  }

  document.getElementById('result').innerHTML = `Result: ${res} <br> ${funnyMsg}`;
  emojiRain();
}