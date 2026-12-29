let turnOn = document.getElementById("turnOnBtn");
let turnOff = document.getElementById("turnOffBtn");
let lamp = document.getElementById("lamp");

function isBroken() {
  return lamp.src.indexOf("LampBroken") > -1;
}

function on() {
  if (!isBroken()) {
    lamp.src = "./images/LampOn.jpg";
  }
}

function off() {
  if (!isBroken()) {
    lamp.src = "./images/LampOff.jpg";
  }
}

function broken() {
  let fixBtn = document.getElementById("fixLampBtn");
  lamp.src = "./images/LampBroken.jpg";

  fixBtn.innerText = "Fix Lamp";
  fixBtn.style.width = "100px";
  fixBtn.style.padding = "10px";
  fixBtn.style.border = "3px solid black";
  fixBtn.style.borderRadius = "20px";
  fixBtn.style.backgroundColor = "#7d9b9b";
  fixBtn.addEventListener("click", () => {
    lamp.src = "./images/LampOff.jpg";
  });
}

turnOn.addEventListener("click", on);
turnOff.addEventListener("click", off);
lamp.addEventListener("dblclick", broken);
lamp.addEventListener("mouseover", on);
lamp.addEventListener("mouseleave", off);
