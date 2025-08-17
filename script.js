function greet() {
  const username = document.getElementById("input").value;
  const message = document.getElementById("message");
  console.log("prompted");
  message.textContent = "Hello" + " " + username + "!";
  message.style.transition = "all 0.6s ease";
}
