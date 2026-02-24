const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper",
];

function getReversedNames(players) {
  return players.map((player) => player.split(" - ")[0]).reverse();
}
console.log(getReversedNames(players));
