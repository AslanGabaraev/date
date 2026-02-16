//1
let now = new Date();


console.log(now);
//2
let text = " Javascript - это круто  ";


console.log(text.toUpperCase());
console.log(text.trim());

//3
// let userBirth = prompt("Введи дату рождения(2007-08-21)");

// let userAge = new Date(userBirth)
// let today = new Date()
// let age = today.getFullYear() - userAge.getFullYear();

// if (
//   today.getMonth() > userAge.getMonth() ||
//   (today.getMonth() === userAge.getMonth() &&
//     today.getDate() >= userAge.getDate()))
// {
//     console.log(`Возраст: ${age}`)
// }
// else
// {
//     console.log(`Возраст: ${age - 1}`)
// }
//4
function shortName(fullName) {
    let parts = fullName.split(' ');

    if (parts.length < 3) { 
        return fullName;
    }

    let lastName = parts[0];
    let firstNameInitial = parts[1][0].toUpperCase(); 
    let otchInitial = parts[2][0].toUpperCase();

    return `${lastName} ${firstNameInitial}.${otchInitial}.`;
}

console.log(shortName("Иванов Иван Иванович"));
//5

let sentence = "Шла сушка по шоссе и сосала сушку";
function CountsWords(sentence)
{
    let wordsInSentence = sentence.split(' ')
    console.log(wordsInSentence.length);
}
CountsWords(sentence)