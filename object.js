// const Person = {
//     firstName : 'wezzy',
//     lastName : 'Ngulube',
//     age :25,
//     eyeColor : 'green',
//     language : '',
//     set lang(lang) {
//         this.language = lang;
//     },
//     get fullName(){
//         return `${this.firstName} ${this.lastName}`;
//     }
//
// }
// Person.language = 'en';
// console.log(Person.fullName);
//
// console.log(JSON.stringify(Person));
// Person.fullName;


function Person(first,last,age,eye){
    this.first = first;
    this.last = last;
    this.age = age;
    this.eye = eye;
}

const Father = new Person('wezzy','ngulube',25,'blue');
console.log(Father);

Person.prototype.gender = "male";
Person.prototype.fullName = function (){
    return `${this.first} ${this.last}`;
}
console.log(Father.fullName());
console.log(Person);