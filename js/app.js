const screens = document.querySelectorAll(".screen");
const links = document.querySelectorAll(".nav a");

// Show the section named in the address, e.g. #learn
function showScreen() {
  const wanted = location.hash.slice(1);
  const id = [...screens].some((s) => s.id === wanted) ? wanted : "play";

  screens.forEach((s) => { s.hidden = s.id !== id; });
  links.forEach((a) => {
    if (a.hash === "#" + id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}

// Decorative board only: a knight on d4 and the squares it attacks.
function drawBoard() {
  const board = document.getElementById("hero-board");
  const knight = "d4";
  const targets = ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"];

  for (let rank = 8; rank >= 1; rank--) {
    for (let file = 0; file < 8; file++) {
      const name = "abcdefgh"[file] + rank;
      const square = document.createElement("span");
      if ((file + rank) % 2 === 1) square.classList.add("dark");
      if (targets.includes(name)) square.classList.add("target");
      if (name === knight) square.textContent = "\u265E\uFE0E";
      board.append(square);
    }
  }
}

drawBoard();
showScreen();
window.addEventListener("hashchange", showScreen);
