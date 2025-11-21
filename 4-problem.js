function saveSheep(arr) {
  let wolfIndex = arr.indexOf("wolf");
  let sheepInFront = arr.length - wolfIndex - 1;
  if (sheepInFront === 0) {
    return "Pls go away and stop eating my sheep";
  }
  else {
    return "Oi! Sheep number ${sheepInFront}! You are about to be eaten by a wolf!";
  }
}
console.log(saveSheep(["sheep", "sheep", "sheep", "wolf", "sheep"]));
console.log(saveSheep(["sheep", "sheep", "wolf"]));