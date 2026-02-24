const players = [
  "Messi - Forward - 25 - 15",
  "Ronaldo - Forward - 30 - 10",
  "Neymar - Forward - 18 - 20",
  "De Bruyne - Midfielder - 8 - 25",
  "Kante - Midfielder - 2 - 5",
  "Van Dijk - Defender - 5 - 3",
  "Alisson - Goalkeeper - 0 - 1",
];
function reportTopPerformers(minPerformance, players) {
  const total = players
    .map((player) => {
      const parts = player.split(" - ");
      return {
        name: parts[0],
        performance: parseInt(parts[2]) + parseInt(parts[3]),
      };
    })
    .filter((player) => player.performance >= minPerformance)
    .map((player) => `${player.name}: ${player.performance}`)
    .reduce((sum, report) => {
      console.log(report);
      return sum + parseInt(report.split(": ")[1]);
    }, 0);

  console.log(`Tổng hiệu suất: ${total}`);
  return total;
}

reportTopPerformers(30, players);
