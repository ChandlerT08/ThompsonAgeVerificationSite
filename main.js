const myText = document.getElementById("ageInput");
const mySubmit = document.getElementById("submitBtn");
const myResult = document.getElementById("resultText");

let age;

mySubmit.onclick = function(){
    age = Number(myText.value);
    if (age <= 4){
        myResult.textContent = "You're literally the youngest person ever";
    }else if (age > 4 && age <= 10){
        myResult.textContent = "Most likely still cooking with a room temperature IQ";
    }else if (age > 10 && age < 18){
        myResult.textContent = "Even though you are DEFINITELY NOT an adult, at both Disney World and Disney Land you are charged full adult price";
    }else if (age == 18){
        myResult.textContent = "Huzzah! Your parents are officially no longer responsible for you";
    }else if (age > 18 && age < 50){
        myResult.textContent = "You're moving through life, approaching the Big 50 years of age";
    }else if (age >= 50){
        myResult.textContent = "You're officially unc and im sorry your back probably aches when you stand up";
    }else{
        alert("Invalid Input");
    }
}
