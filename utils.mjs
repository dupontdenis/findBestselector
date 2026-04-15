export function myFilter(array, callback) {
  const result = [];
  for (const item of array) {
    if (callback(item)) {
      result.push(item);
    }
  }
  return result;
}

export function myForEach(array, callback) {
  for (const item of array) {
    callback(item);
  }
}

// export function myReduce(array, callback, initialValue) {
//   let accumulator = initialValue;
//   for (const item of array) {
//     accumulator = callback(accumulator, item);
//   }
//   return accumulator;
// } 
