// convert json data to js object

let jsonRespose = `{"fact":"A cat's smell is their strongest sense, and they rely on this leading sense to identify people and objects; a feline's sense of smell is 14x better than a human's.","length":163}`

let jsonObj = JSON.parse(jsonRespose)
console.log(jsonObj.length)

//covert js object JSON

let student = {
  name: 'dharani',
  marks: 93,
}
// let jsonData = JSON.stringify(student)
// console.log(jsonData)
