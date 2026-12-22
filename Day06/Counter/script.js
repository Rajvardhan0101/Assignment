const decrementBtn = document.getElementById("btn-decrement");
const incrementBtn = document.getElementById("btn-increment");
const resetBtn = document.getElementById("btn-reset");
let counter = document.getElementById("counter");
let count = 0;

decrementBtn.addEventListener("click", () => {
  count--;
  counter.innerHTML = count;

  counter.classList.remove("text-success", "text-danger", "text-black");

  if (count > 0) {
    counter.classList.add("text-success");
  } else if (count < 0) {
    counter.classList.add("text-danger");
  } else {
    counter.classList.add("text-black");
  }
});

incrementBtn.addEventListener("click", () => {
  count++;
  counter.innerHTML = count;

  counter.classList.remove("text-success", "text-danger", "text-black");

  if (count > 0) {
    counter.classList.add("text-success");
  } else if (count < 0) {
    counter.classList.add("text-danger");
  } else {
    counter.classList.add("text-black");
  }
});

resetBtn.addEventListener("click", () => {
  count = 0;
  counter.innerHTML = count;

  if (count > 0) {
    counter.classList.add("text-success");
  } else if (count < 0) {
    counter.classList.add("text-danger");
  } else {
    counter.classList.add("text-black");
  }
});
