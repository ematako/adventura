import {handleHelloCommand} from "./hello-command.mjs";

const obj = {
    "hello": handleHelloCommand
};

export  function Command(text) {
    let array = text.split(" ");
    console.log(array);

    let commandText = array[0];
    let cmd = commands[commandText]
}