"use strict";
function greet() {
    const user_name = document.querySelector(".user-name");
    const greet_button = document.querySelector(".greet-button");
    const greetings = document.querySelector(".result");
    class user {
        constructor(userName) {
            this.userName = userName;
        }
        ;
    }
    ;
    let greet = new user(`Assalam u Alaikum! ${user_name.value}`);
    // greetings.innerText = greet;
    console.log(greet);
}
;
