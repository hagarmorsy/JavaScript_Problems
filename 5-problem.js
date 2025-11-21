function points(matches) {
  let total = 0;

  for (let i = 0; i < matches.length; i++) {
    let game = matches[i];
    let x = game[0] - '0';
    let y = game[2] - '0';

    if (x > y) {
      total += 3;//win
    } else if (x === y) {
      total += 1;//tie
    }
  }
  return total;
}
console.log(points(["3:1", "2:2", "0:1","4:3", "3:3", "1:2","3:0", "1:1", "2:1", "3:0"]));