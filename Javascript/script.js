// // console.log("hello world")

// var num = 10 //function scope
// let word = "hello" //block scope
// const pi = 3.14 //block scope - unchangeable

// console.log(num, word, pi)

// function test(){
//     if(true){
//         var a = 20
//         // let a = 20 //cuma bisa dalam scope
//     }

//     console.log(a)
// }
// test()
// console.log(a)

// let angka = [10, 20, 30]
// // console.log(angka[1])

// for(let i = 0; i < 3; i++){
//     console.log(angka[i])
// }


// //Built in function string
// let text = "hello world"
// console.log("Length: " + text.length)
// console.log("True or False: " + text.endsWith("@gmail.com"))
// console.log("Substring: " + text.substring(5, 11))


function setColor(color){
    document.body.style.backgroundColor = color
}

document.getElementById("dark").onclick = function(){
    setColor("lightgrey")
}

document.getElementById("light").onclick = function(){
    setColor("beige")
}

function randomColor(){
    let red = Math.round(Math.random() * 255) 
    let green = Math.round(Math.random() * 255) 
    let blue = Math.round(Math.random() * 255) 

    const randColor = `rgb(${red}, ${green}, ${blue})`
    document.body.style.backgroundColor = randColor;
}

document.getElementById("random").onclick = function(){
    randomColor()
}

// console.log(Math.ceil(2.6))

//carousel
let index = 0
const image = ["cake1.png", "cake2.png", "cake3.png"]

function slide(move){
    index += move

    if(index >= image.length) index = 0
    else if(index < 0) index = image.length - 1

    document.getElementById("imageCarousel").src = image[index]
}

function submitOrder(){
    const inputText = document.getElementById("input").value
    const availableCakes = ["taro", "cheese", "choco"]

    if(!availableCakes.includes(inputText)){
        alert("You will die in a few seconds")
        document.getElementById("input").value = ""
    }
    else{
        const date = new Date().toDateString()
        const message = `Succesfully ordered ${inputText} cake on ${date}`
        alert("Order Submitted")
        document.getElementById("orderMessage").innerHTML = message
        document.getElementById("input").value = ""
    }
}

document.getElementById("submit").addEventListener("click", function(){
    submitOrder()
})

document.getElementById("input").addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        submitOrder()
    }
})