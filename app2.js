function guess(){
    let input=Number(document.getElementById('nguess').value);
let guess=Math.floor(Math.random()*10)+1;

if(input === guess){
        alert(`Weldone you guess correct number`);

}else if(input<1 || input>10){
    alert('The number is between 1 or 10')
}

else{
        alert(`This number ${input} is Wronge number the number is ${guess}`);

}
}