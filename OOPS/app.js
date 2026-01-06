class Person {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    talk(){
        console.log(`Hi my name is : ${this.name}`)
    }
}
class Student extends Person{
    constructor(name,age,marks){
        super(name,age)
        this.marks = marks;
    }
}


class Teacher extends Person{
    constructor(name,age,subject){
        super(name,age)
        this.subject = subject;
    }
}

let s1 = new Student("Sahil",20,80)
s1.talk()

// console.log(s1.marks)
// console.log(s1.talk())

let t = new Teacher("Alex",42,"Math")
console.log(t.subject)