const maxNum = 100;
const minNum = 1;
const answer = Math.floor(Math.random() * (maxNum - minNum + 1) + minNum);

let attempts = 0;
let guess;
let running = true;

while(running){

    guess = window.prompt(`choose a number between ${minNum} - ${maxNum}`)
    guess = Number(guess)

    if(isNaN(guess)){
        window.alert('choose a valid number')
    }
    else if(guess > maxNum || guess < minNum){
        window.alert('choose a valid number')
    }
    else{
        attempts++
        if(guess > answer){
            window.alert("Too HIGH. Try again")
        }
        else if(guess < answer){
            window.alert("Too LOW. Try again")
        }
        else{
            window.alert(`Correct!!! It took you ${attempts} attempts`)
            running = false;
        }
    }
}

