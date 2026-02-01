function yesClicked() {
  document.body.innerHTML = `
    <div style="
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: Arial, sans-serif;
      text-align: center;
      padding: 20px;
    ">
      <h1>Good choice.</h1>
      <p>
        I promise this was the right answer.
      </p>
      <p>
        Thank you for making my day.
      </p>
    </div>
  `;
}

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("touchstart", moveButton);
noBtn.addEventListener("mouseover", moveButton);

function moveButton() {
  const x = Math.random() * 70;
  const y = Math.random() * 70;

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "vw";
  noBtn.style.top = y + "vh";
}
