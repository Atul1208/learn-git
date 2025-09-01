// Tracking in both Github and BitBucket
// Reference of all visual elements
const valueBox = document.querySelector("#valueBox");
const plusBtn = document.querySelector("#plusBtn");
const minusBtn = document.querySelector("#minusBtn");
const resetBtn = document.querySelector("#resetBtn");

let currValue = Number(valueBox.innerText);

// Adding logic

// Helper function to update value of the value box
function AssignValue() {
  valueBox.innerText = currValue;
}

plusBtn.addEventListener("click", function () {
  currValue += 1;
  AssignValue();
});

minusBtn.addEventListener("click", function () {
  if (currValue <= 0) {
    window.alert("Value cannot be smaller than zero!");
    return;
  }
  currValue -= 1;
  AssignValue();
});

resetBtn.addEventListener("click", function () {
  currValue = 0;
  AssignValue();
});
