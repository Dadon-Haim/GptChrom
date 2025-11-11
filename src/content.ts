import GPT from "src/GPT/GPT";

setTimeout(main,500);

function main(){
    const host = location.host;

    if(host == 'chatgpt.com'){
        GPT()
    }

}