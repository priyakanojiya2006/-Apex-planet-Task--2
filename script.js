const form = document.getElementById("form");
const error = document.getElementById("error");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const gender = document.querySelector('input[name="gender"]:checked');

  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "" || email === "" || password === "") {
    error.textContent = "All fields are required";
    return;
  }

  if (!pattern.test(email)) {
    error.textContent = "Invalid email format";
    return;
  }

  if (!gender) {
    error.textContent = "Please select gender";
    return;
  }

  error.textContent = "Form submitted successfully!";
  
});
function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task === "") return;

  let li = document.createElement("li");

  let span = document.createElement("span");
  span.innerText = task;

  let btn = document.createElement("button");
  btn.innerText = "×";
  btn.className = "remove-btn";

  btn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(btn);

  document.getElementById("list").appendChild(li);

  input.value = "";
}