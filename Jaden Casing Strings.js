String.prototype.toJadenCase = function(){
  return this.replace(/(^|\s)\S/g, function(letter){
    return letter.toUpperCase();
  });
};
