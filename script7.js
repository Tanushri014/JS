function Greeting(name){
    console.log(`Hello ${name}`)
}

function Time_date(Greeting){
    console.log(new Date())
}

function welcome(callback){
    Greeting("Tanushri");
    callback();
}

welcome(Time_date);

