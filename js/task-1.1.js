/**
 * Напиши скрипт, який для об'єкта user, послідовно:
 * - додає поле mood зі значенням 'happy'
 * - замінює значення hobby на 'skydiving'
 * - замінює значення premium на false
 * - виводить вміст об'єкта user у форматі ключ:значення використовуючи Object.keys() та for...of
 */



const user = {
  name: 'Mango',
  age: 20,
  hobby: 'html',
  premium: true,
};

user.mood = "happy"
user.hobby = "skydiving"
user.premium = "false"


console.log(user);

const userArr = Object.keys(user);
console.log(userArr);

for (const key of userArr) {
    console.log(`${key}: ${user[key]}`)
}
