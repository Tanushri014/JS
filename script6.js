function add(a,b){
    return a+b;
}

function sub(a,b){
   return a-b;
    
    
}

function multi(a,b){
    return a*b;
}

function div(a,b){
    if(b==0){
        return "cant divide by zero"
    }
    return a/b;
}

console.log("Addition:", add(2, 3));
console.log("Subtraction:", sub(2, 3));
console.log("Multiplication:", multi(2, 3));
console.log("Division:", div(2, 3));