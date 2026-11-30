function findShort(s){
  return s.split(/\s+/).reduce((shortest, word) => {
    return Math.min(shortest, word.length);
  }, Infinity);
}
