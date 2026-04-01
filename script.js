const form = document.getElementById("surveyForm");
const responseList = document.getElementById("responseList");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const feedback = document.getElementById("feedback").value;

  const data = {
    name,
    age,
    feedback
  };

  // Save to local storage
  let responses = JSON.parse(localStorage.getItem("responses")) || [];
  responses.push(data);
  localStorage.setItem("responses", JSON.stringify(responses));

  displayResponses();
  form.reset();
});

function displayResponses() {
  responseList.innerHTML = "";

  let responses = JSON.parse(localStorage.getItem("responses")) || [];

  responses.forEach(res => {
    let li = document.createElement("li");
    li.textContent = `${res.name} (${res.age}): ${res.feedback}`;
    responseList.appendChild(li);
  });
}

// Load saved data on refresh
displayResponses();