/*********** getter and setter *********/
// Getters and setters are special methods that allow you to control access and modification to an object’s properties.

// get: runs when you read a property.
// set: runs when you assign a value to it.


class Person {
  constructor(name){
    this._name = name
  }

  get name(){
    return this._name.toUpperCase()
  }
  set name(value){
    if(value.length < 4){
      console.log('Name too short');
      return 
    }
    this._name = value;
  }
}

const user1 = new Person('Rohan Sharma');
console.log(user1.name); // ROHAN SHARMA

user1.name = 'Roh' // Name too short