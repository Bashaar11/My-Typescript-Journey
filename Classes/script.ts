/////////////////// BASICS ///////////////////

// Tuples
let arr: [number, string] = [1, 'a'];
// Enums -> Enumerations
enum userRoles {
    Admin = "admin",
    GUEST = "guest",
    USER = "user"
};
userRoles.Admin
// Any
let a;
// Unkown
let b: unknown

b = 12
b = "example"

if (typeof b === 'string') {
    b = 'hello';
}
// Void
function example(): void {
    console.log('Hello World');
}
// Null
let c2 = null //It will it's type to any
let c: null;
let d: null | string;
// Undefined
let e: undefined;
// // Never
// function example2(): never {
//     while (true) {}
// }

// example2()
// console.log("Hello World")



// Type Inference
let f = 12;
// Type Annotations
let g: string | number | boolean;
function example3(h: number, i: string): void {}



// Defining Interfaces
interface user {
    name: string;
    age: number;
    email: string;
    gender?: string; //Optional
}

function example4(obj: user) {
    console.log(obj.name,obj.email,obj.age)
}

// example4({name:"Bashaar", age: 25, email: "hafizbashaar11@gmail.com"})



// Extending Interfaces
interface user2 {
    name: string;
    age: number;
    email: string;
    gender?: string; //Optional
}

interface admin extends user2 {
    admin: boolean
}

// interface email {
//     email: string;
// }

// interface email {
//     name: string;
// }

//They both will get merged because their names are same

function example5(obj: admin) {
    console.log(obj.name,obj.email,obj.age)
}

// example5({name:"Bashaar", age: 25, email: "hafizbashaar11@gmail.com", admin: true})



// Type Alliases
type ginti = number;
let j: ginti;


// Union Types
type stringOrNumber = string | number; //Union Type


// Intersection Types
type user3 = {
    name: string;
    age: number;
    email: string;
    gender?: string; //Optional
}

type admin2 = user3 & {
    getDetails(user: string): void
}

function type(a: admin2) {
    a.getDetails
}



//////// Classes and Objects

// Class
class device {
    name = "Mobile";
    price = 12000;
    category = "Digital";

    createDevice(){
        this.name = "New Name"
    }
};

let device1 = new device();
let device2 = new device();

new device();

// Constructor
class Music {
    constructor(
        public name: string,
        public artist: string,
        public thumbnail: "thumbnail.png",
        public legnth: number,
        public isFree: boolean
    ) {
        if(!thumbnail){
            this.thumbnail = "thumbnail.png"
        };
    };

};

let music = new Music("MusicName", "Bashaar", "thumbnail.png", 3000, false);
let music2 = new Music("MusicName", "Ammar", "thumbnail.png", 5000, true);
music2.name = ("anotherMusic")

// this.
class name2 {
    constructor(public name: string) {
        this.name = name
    }
}

new name2("Bashaar") 

// Access Modifiers (public, private, protected)

//public
class AnotherMusic {
    constructor(
        public name: string,
        public artist: string,
        public thumbnail: "thumbnail.png",
        public legnth: number,
        public isFree: boolean
    ) {
        if(!thumbnail){
            this.thumbnail = "thumbnail.png"
        };
    };

};

let anothermusic = new AnotherMusic("MusicName", "Bashaar", "thumbnail.png", 3000, false);
let anothermusic2 = new AnotherMusic("MusicName", "Ammar", "thumbnail.png", 5000, true);
anothermusic2.name = "anotherMusic";

//private
class BottleMaker {
    constructor(private name: string){
        this.name = name //Optional
    };

    changeName(){
        this.name = "Bashaar";
    };
};

let newName = new BottleMaker("Ammar");
// newName.name = "AnotherName";              //False
newName.changeName(); //True

class MetalBottleMaker extends BottleMaker {
    constructor(name: string) {
        super(name);
    };

    changeName(){
        // this.name    ///////False because its PRIVATE
    }
};

let MetalnewName = new MetalBottleMaker("Ammar");

// protected
class anotherBottleMaker {
    constructor(protected name: string){};

    changeName(){
        this.name = "Bashaar";
    };
};


class PlasticBottleMaker extends anotherBottleMaker {
    public material: string = "plastic"

    changeName(){
        this.name //True because its PROTECTED
    }
};

let PlasticnewName = new PlasticBottleMaker("Ammar");


// Optional
class user {
    constructor(public readonly userName: string){};
}


// Parameter Properties
class user2 {
    constructor(public userName: string, public age: number, public gender?: string){};
};

let ul = new user2("Ammar", 25);

class user5 {
    public userName;
    public age;
    public gender?;

    constructor(userName: string, age: number, gender?: string){
        this.userName = userName;
        this.age = age;
        this.gender = gender;
    };
};

let ul2 = new user2("Ammar", 25);


//////// Getters and Setters

class user7 {
    constructor(public userName: string,public age: number,public gender?: string){};

    getName(){
        return this.userName;
    }

    setName(value: string){
        this.userName = value;
    }
};

let ul6 = new user7("Ammar", 25, "male");
ul6.getName();

// Method 2
class user8 {
    constructor(public _userName: string,public _age: number,public _gender?: string){};

    get name(){
        return this._userName;
    }

    set name(value: string){
        this._userName = value;
    }
};

let ul8 = new user8("Ammar", 25, "male");
ul8.name;



//////// Static Members

class app {
    static version = 3.14;

    static getRandomNumber() {
        return Math.random();
    };
};


//////// Abstract Classes and Methods

class payment {
    constructor(protected amount: number, protected accountNumber: number){};
};

class payPal extends payment {

};



/////////////////////// FUNCTIONS ///////////////////////

function login(): string{
    console.log("Logging in...");
    return "logged in";
}

/// Function Types
function login2(){
    console.log("Logging in...");
}

login2();

function login3(): string{
    console.log("Logging in...");
    return "logged in";
}

login3();

function login4(name: string, cb: (arg: string) => void){
    console.log("Logging in...");

    cb("Hello World");
};

login4("Bashaar", (arg: string) => {
    console.log(arg);
});


// Optional and Default Parameters
function abcd(name: string, age: number, gender: string = "Can't tell"){
    console.log(name, age, gender);
};

abcd("Bashaar", 15, "Male");
abcd("Ammar", 20);

////// Rest Parameters
//// First Method
// function rest(a.b.c.d.e.f.g){};
// rest(1,2,3,4,5,6,7);

// Second Method and Better Method
function friends(...args: string[]){
    console.log(args);
};
friends("Bashaar", "Ammar", "Ali");

////// Spread Operators
let variable = [1, 2, 3, 4, 5];
let anotherVariable = [...variable, "It's own data", 6]


/////////// Function Overloading
// function one(a: string): void;
// function one(a: string, b: number): any;

// function one(a: any, b?: any){
//     if(typeof a === "string" && typeof b === undefined){
//         console.log("First Variable");
//     };
//     if(typeof a === "string" && typeof b === "number"){
//         console.log("Second Variable");
//         return "Second Variable";
//     } else{
//         throw new Error("Error");
//     };
// };

// one("Hello World");
// one("Hello World", 11);


/////////////// Generics

//// Generics Function
function print<T>(value: T) {
    console.log(value);
};

// function print2<T>(a: T, b: T): T {
//     return "Hello World" //False
// };

function print3<T>(a: number, b: T): T {
    return "Hello World" as T
};

function print4<T>(a: T, b: string): T {
    return <T> "Hello World"
};

print<string>("Bashaar");
// print2(11, 13);
print3(12, "String");
print4(12, "String");

function log<B>(val: B){
    console.log(val);
};

log("Bashaar");
log(12);

// Generics Interfaces
interface Box<T> {
    name: string;
    email: string;
    key: T;
};

function container(obj: Box<number>){};

container({name: "Bashaar", email: "bashaar@gmail.com", key: 123});

// Generics Classes
class ID<T> {
    constructor(public name: string, public uniqueID: T){};
};
let id = new ID("Bashaar", 123);



///////// Modules

export function addPayment(){};
export function getDetails(){};

// import { addPayment, getDetails } from './script.ts';


// Default Export
export default class userID {
    constructor(public name: string, public id: number){};
};

// import userID from './script.ts';


////////// Type Assertions

let num3: any = 12;

(num3 as string);
<string>num3;

// Type Casting
let num17: null | undefined | string;
num17 = "11";
num17! //This value will get undefined or null


/////////// Type Guards

function  car(color: string | number | boolean){
    if (typeof color === 'string'){
        console.log("string");
    } else if (typeof color === 'number'){
        console.log("number");
    } else{
        throw new Error("Invalid color");
    };
};

car("Black");
car(15);
car(true);

/// Typeof and instanceof
class tvRemote {
    switchTvOff(){
        console.log("TV is off");
    };
};

class carRemote {
    switchCarOff() {
        console.log("Car is off");
    };
};

let tv = new tvRemote();
let car_remote = new carRemote();

function switchingOff(off: tvRemote | carRemote) {
    if (off instanceof tvRemote) {
        off.switchTvOff();
    } else if (off instanceof carRemote) {
        off.switchCarOff();
    } else {
        throw new Error("Invalid object");
    };
};