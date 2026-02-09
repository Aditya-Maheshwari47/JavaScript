// throw   -> try{} catch()


const person = {
    firstName : 'Rohan',
    lastName : 'Jhoshi',
    get fullname(){
        return `${this.firstName} ${this.lastName}`;
    },

    set fullname(value){

        //throwing  exception1
        if(value !== String){                                          
            throw new Error('Value Entered is not a string.');
        }

        const parts = value.split(" ");
        //throwing exceptio 2
        if(parts.length !== 2){                                      
            throw new Error('Enter a first and last name.');
        }

        this.firstName = parts[0];
        this.lastName = parts[1];
    }
} 

console.log(person);
console.log(person.fullname);

try{
    person.fullname = 0;
}
catch(e){
    console.log(e);
}
console.log(person)

// setter + getter fullname
// console.log(person.fullname = "Rohan Das");


