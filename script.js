let answers = [];
let step = 0;

function nextStep(value) {
  answers.push(value);

  let steps = document.querySelectorAll(".step");
  steps[step].style.display = "none";

  step++;

  if (step < steps.length) {
    steps[step].style.display = "block";
  } else {
    calculateResult();
  }
}

function calculateResult() {
  let count = { dry:0, oily:0, normal:0, combination:0 };

  answers.forEach(a => count[a]++);

  let type = "normal";

  if(count.oily >= 2) type = "oily";
  else if(count.dry >= 2) type = "dry";
  else if(count.combination >= 2) type = "combination";

  localStorage.setItem("skinType", type);

  window.location.href = "routine.html";
}

function loadRoutine() {
  let type = localStorage.getItem("skinType");
  let box = document.getElementById("result");

  if (!type) {
    box.innerHTML = "Please analyze first";
    return;
  }

  let routines = {
    dry: "Hydrating cleanser + serum + moisturizer + sunscreen",
    oily: "Facewash + toner + gel moisturizer + sunscreen",
    normal: "Cleanser + moisturizer + sunscreen",
    combination: "Balanced cleanser + light moisturizer"
  };

  box.innerHTML = "<h2>" + type.toUpperCase() + " Skin</h2><p>" + routines[type] + "</p>";
}