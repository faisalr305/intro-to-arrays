console.log("intro to arrays")

function sayhello(name){
console.log("hello"+name)
}

//arrays lesson
//declare an array
 const myStudents = ['ali','faisal','khalid']
 console.log(myStudents)
 //accesing value in aarray
 console.log(myStudents[2])

 console.log(myStudents.length)

 //pop():removes the last element of array
 myStudents.pop()
 console.log(myStudents)
 //add an element to the end of array
 myStudents.push('khalid')
 console.log(myStudents)
 //shift(): removes the first element in array
myStudents.shift()
console.log(myStudents)

myStudents.unshift('ali')
console.log(myStudents)

//exercise 1
const technology = ['html','css','javascript']

technology.push('python')
console.log(technology)
technology.shift()
console.log(technology)
technology.unshift('node')
console.log(technology)
// splice(): add or remove from middle
//splice(startingpoint. deleting point)
myStudents.splice(1,1)
console.log(myStudents)
myStudents.push('amna')
myStudents.push('khalid')
console.log(myStudents)

myStudents.splice(1,3)
console.log(myStudents)
myStudents.splice(0,'faisal','ammar')
console.log(myStudents)
console.log(myStudents.at(-1))

//looping through array
for(let i = 0; i < myStudents.length; i++){
    console.log(myStudents[i])
}
//2,loop
for(let oneStudent of myStudents){
    console.log(oneStudent)
}
//true false in array
console.log(myStudents.includes('faisal'))
//indexof()
console.log(myStudents.indexOf('ammar'))

//3 loop
myStudents.forEach( function(){console.log('loop perfomed')})

for(let i = 0; i < technology.length ; i++){
    console.log(technology[i])
}
for(let onetechnology of technology){
    console.log(onetechnology)
}
technology.forEach(function(){console.log('loop perfomed')})


const copyOfOrigionalArray = myStudents.slice(0,1)
console.log(copyOfOrigionalArray)

//join() and split()

const somthing = 'welcome to seb everyone'
const convertedArray = somthing.split(' ')
 console.log(convertedArray)
 console.log(convertedArray.join())

 console.log(Number('5') )
 console.log(String(6))
 console.log(Boolean('0'))
