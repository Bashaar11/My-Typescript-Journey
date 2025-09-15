"use strict";
/////////////////// BASICS ///////////////////
Object.defineProperty(exports, "__esModule", { value: true });
exports.addPayment = addPayment;
exports.getDetails = getDetails;
// Tuples
let arr = [1, 'a'];
// Enums -> Enumerations
var userRoles;
(function (userRoles) {
    userRoles["Admin"] = "admin";
    userRoles["GUEST"] = "guest";
    userRoles["USER"] = "user";
})(userRoles || (userRoles = {}));
;
userRoles.Admin;
// Any
let a;
// Unkown
let b;
b = 12;
b = "example";
if (typeof b === 'string') {
    b = 'hello';
}
// Void
function example() {
    console.log('Hello World');
}
// Null
let c2 = null; //It will it's type to any
let c;
let d;
// Undefined
let e;
// // Never
// function example2(): never {
//     while (true) {}
// }
// example2()
// console.log("Hello World")
// Type Inference
let f = 12;
// Type Annotations
let g;
function example3(h, i) { }
function example4(obj) {
    console.log(obj.name, obj.email, obj.age);
}
// interface email {
//     email: string;
// }
// interface email {
//     name: string;
// }
//They both will get merged because their names are same
function example5(obj) {
    console.log(obj.name, obj.email, obj.age);
}
let j;
function type(a) {
    a.getDetails;
}
//////// Classes and Objects
// Class
class device {
    constructor() {
        this.name = "Mobile";
        this.price = 12000;
        this.category = "Digital";
    }
    createDevice() {
        this.name = "New Name";
    }
}
;
let device1 = new device();
let device2 = new device();
new device();
// Constructor
class Music {
    constructor(name, artist, thumbnail, legnth, isFree) {
        this.name = name;
        this.artist = artist;
        this.thumbnail = thumbnail;
        this.legnth = legnth;
        this.isFree = isFree;
        if (!thumbnail) {
            this.thumbnail = "thumbnail.png";
        }
        ;
    }
    ;
}
;
let music = new Music("MusicName", "Bashaar", "thumbnail.png", 3000, false);
let music2 = new Music("MusicName", "Ammar", "thumbnail.png", 5000, true);
music2.name = ("anotherMusic");
// this.
class name2 {
    constructor(name) {
        this.name = name;
        this.name = name;
    }
}
new name2("Bashaar");
// Access Modifiers (public, private, protected)
//public
class AnotherMusic {
    constructor(name, artist, thumbnail, legnth, isFree) {
        this.name = name;
        this.artist = artist;
        this.thumbnail = thumbnail;
        this.legnth = legnth;
        this.isFree = isFree;
        if (!thumbnail) {
            this.thumbnail = "thumbnail.png";
        }
        ;
    }
    ;
}
;
let anothermusic = new AnotherMusic("MusicName", "Bashaar", "thumbnail.png", 3000, false);
let anothermusic2 = new AnotherMusic("MusicName", "Ammar", "thumbnail.png", 5000, true);
anothermusic2.name = "anotherMusic";
//private
class BottleMaker {
    constructor(name) {
        this.name = name;
        this.name = name; //Optional
    }
    ;
    changeName() {
        this.name = "Bashaar";
    }
    ;
}
;
let newName = new BottleMaker("Ammar");
// newName.name = "AnotherName";                    //False
newName.changeName(); //True
class MetalBottleMaker extends BottleMaker {
    constructor(name) {
        super(name);
    }
    ;
    changeName() {
        // this.name    ///////False because its PRIVATE
    }
}
;
let MetalnewName = new MetalBottleMaker("Ammar");
// protected
class anotherBottleMaker {
    constructor(name) {
        this.name = name;
    }
    ;
    changeName() {
        this.name = "Bashaar";
    }
    ;
}
;
class PlasticBottleMaker extends anotherBottleMaker {
    constructor() {
        super(...arguments);
        this.material = "plastic";
    }
    changeName() {
        this.name; //True because its PROTECTED
    }
}
;
let PlasticnewName = new PlasticBottleMaker("Ammar");
// Optional
class user {
    constructor(userName) {
        this.userName = userName;
    }
    ;
}
// Parameter Properties
class user2 {
    constructor(userName, age, gender) {
        this.userName = userName;
        this.age = age;
        this.gender = gender;
    }
    ;
}
;
let ul = new user2("Ammar", 25);
class user5 {
    constructor(userName, age, gender) {
        this.userName = userName;
        this.age = age;
        this.gender = gender;
    }
    ;
}
;
let ul2 = new user2("Ammar", 25);
//////// Getters and Setters
class user7 {
    constructor(userName, age, gender) {
        this.userName = userName;
        this.age = age;
        this.gender = gender;
    }
    ;
    getName() {
        return this.userName;
    }
    setName(value) {
        this.userName = value;
    }
}
;
let ul6 = new user7("Ammar", 25, "male");
ul6.getName();
// Method 2
class user8 {
    constructor(_userName, _age, _gender) {
        this._userName = _userName;
        this._age = _age;
        this._gender = _gender;
    }
    ;
    get name() {
        return this._userName;
    }
    set name(value) {
        this._userName = value;
    }
}
;
let ul8 = new user8("Ammar", 25, "male");
ul8.name;
//////// Static Members
class app {
    static getRandomNumber() {
        return Math.random();
    }
    ;
}
app.version = 3.14;
;
//////// Abstract Classes and Methods
class payment {
    constructor(amount, accountNumber) {
        this.amount = amount;
        this.accountNumber = accountNumber;
    }
    ;
}
;
class payPal extends payment {
}
;
/////////////////////// FUNCTIONS ///////////////////////
function login() {
    console.log("Logging in...");
    return "logged in";
}
/// Function Types
function login2() {
    console.log("Logging in...");
}
login2();
function login3() {
    console.log("Logging in...");
    return "logged in";
}
login3();
function login4(name, cb) {
    console.log("Logging in...");
    cb("Hello World");
}
;
login4("Bashaar", (arg) => {
    console.log(arg);
});
// Optional and Default Parameters
function abcd(name, age, gender = "Can't tell") {
    console.log(name, age, gender);
}
;
abcd("Bashaar", 15, "Male");
abcd("Ammar", 20);
////// Rest Parameters
//// First Method
// function rest(a.b.c.d.e.f.g){};
// rest(1,2,3,4,5,6,7);
// Second Method and Better Method
function friends(...args) {
    console.log(args);
}
;
friends("Bashaar", "Ammar", "Ali");
////// Spread Operators
let variable = [1, 2, 3, 4, 5];
let anotherVariable = [...variable, "It's own data", 6];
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
function print(value) {
    console.log(value);
}
;
// function print2<T>(a: T, b: T): T {
//     return "Hello World" //False
// };
function print3(a, b) {
    return "Hello World";
}
;
function print4(a, b) {
    return "Hello World";
}
;
print("Bashaar");
// print2(11, 13);
print3(12, "String");
print4(12, "String");
function log(val) {
    console.log(val);
}
;
log("Bashaar");
log(12);
;
function container(obj) { }
;
container({ name: "Bashaar", email: "bashaar@gmail.com", key: 123 });
// Generics Classes
class ID {
    constructor(name, uniqueID) {
        this.name = name;
        this.uniqueID = uniqueID;
    }
    ;
}
;
let id = new ID("Bashaar", 123);
///////// Modules
function addPayment() { }
;
function getDetails() { }
;
// import { addPayment, getDetails } from './script.ts';
// Default Export
class userID {
    constructor(name, id) {
        this.name = name;
        this.id = id;
    }
    ;
}
exports.default = userID;
;
// import userID from './script.ts';
////////// Type Assertions
let num3 = 12;
num3;
num3;
// Type Casting
let num17;
num17 = "11";
num17; //This value will get undefined or null
/////////// Type Guards
function car(color) {
    if (typeof color === 'string') {
        console.log("string");
    }
    else if (typeof color === 'number') {
        console.log("number");
    }
    else {
        throw new Error("Invalid color");
    }
    ;
}
;
car("Black");
car(15);
car(true);
/// Typeof and instanceof
class tvRemote {
    switchTvOff() {
        console.log("TV is off");
    }
    ;
}
;
class carRemote {
    switchCarOff() {
        console.log("Car is off");
    }
    ;
}
;
let tv = new tvRemote();
let car_remote = new carRemote();
function switchingOff(off) {
    if (off instanceof tvRemote) {
        off.switchTvOff();
    }
    else if (off instanceof carRemote) {
        off.switchCarOff();
    }
    else {
        throw new Error("Invalid object");
    }
    ;
}
;
