let count = Number(prompt('Enter count: '))
let myList = []
let aList = []

for (let i = 0; i < count; i++) {
    myList.push(Number(prompt('Enter number: ')));

}
console.log("original: " + myList);
for (i = 0; i < myList.length; i++){
    if (myList[i] % 2 == 0){
        aList.push(myList[i] * -1)
    }
    else {
        aList.push((myList[i] * 100) / 15)
    }
}
console.log("edited: " + aList);