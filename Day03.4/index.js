function fifth(){
    console.log("Fifth");
    
}

function fourth(){
    console.log("fourth");
    fifth();
}

function third(){
    let b=0;
    console.log("Third",1);
    fourth();
    
}

function second(){
    console.log("second");
    third();
}

function first(){
    console.log("First");
    second();
}

first();