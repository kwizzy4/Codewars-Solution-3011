function dnaStrand(dna){
  return dna.replace(/[ATCG]/g, function(base){
    return{
      A: 'T',
      T: 'A',
      C: 'G',
      G: 'C',
    }[base];
  })
}
