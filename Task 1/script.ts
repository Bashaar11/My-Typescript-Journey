function greet() {
    const user_name = document.querySelector(".user-name") as HTMLInputElement;
    const greet_button = document.querySelector(".greet-button") as HTMLButtonElement;
    const greetings = document.querySelector(".result") as HTMLDivElement;

    class user {
        constructor(public userName: string){};
    };

    let greet = new user(`Assalam u Alaikum! ${user_name.value}`);

    // greetings.innerText = greet;

    console.log(greet);
};