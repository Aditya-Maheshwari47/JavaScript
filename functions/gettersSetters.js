const person = {
    firstName : 'Rohan',
    lastName : 'Jhoshi',
    get fullname(){
        return `${this.firstName} ${this.lastName}`;
    },

    set fullname(value){
        const parts = value.split(" ");
        this.firstName = parts[0];
        this.lastName = parts[1];
    }
} 

console.log(person);
console.log(person.fullname);

// setter + getter fullname
console.log(person.fullname = "Rohan Das");


