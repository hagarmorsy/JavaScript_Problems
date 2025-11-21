function sumOfDif(arr){
    if(arr.length < 2 ) return 0;

    for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] > arr[i]) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
    let sum = 0;
    for(let i=0; i< arr.length-1 ; i++){
        sum += (arr[i]-arr[i+1]);
    }
    return sum;
}
console.log(sumOfDif([2, 1, 10]));