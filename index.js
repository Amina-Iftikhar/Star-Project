// reversed (7 to 1)
let n = 7;
let pattern = "";

for (let i = 7; i >= 1; i--) {
  // Print spaces
  for (let j = 7; j > i; j--) {
    pattern += " ";
  }

  // Print stars
  for (let k = 1; k <= i; k++) {
    pattern += "★ ";
  }

  pattern += "\n ";
}

pattern += "\n";

// Triangle (1 to 7)

for (let i = 1; i <= 7; i++) {
  // Print spaces
  for (let j = 7; j > i; j--) {
    pattern += " ";
  }

  // Print stars
  for (let k = 1; k <= i; k++) {
    pattern += "★ ";
  }

  pattern += "\n";
}

document.getElementById("output").textContent = pattern;
