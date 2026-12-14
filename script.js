const theme = document.getElementById("theme");
theme.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  theme.textContent = dark ? "Light mode" : "Dark mode";
});

const reveal = document.getElementById("reveal");
const answer = document.getElementById("answer");
reveal.addEventListener("click", () => {
  answer.hidden = !answer.hidden;
  reveal.textContent = answer.hidden ? "Show answer" : "Hide answer";
});
