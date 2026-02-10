const display = document.getElementById('display')

function btn(a){
    display.value+=a
}

const equal=document.getElementById("equal")

equal.addEventListener('click',event=>{
    const result=eval(display.value);
    
    final=result.toString();
    display.value=final;

})

const clear=document.getElementById('clear')

clear.addEventListener('click',event=>{
    display.value=""
})