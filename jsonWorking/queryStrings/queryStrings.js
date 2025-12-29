let url = 'http://universities.hipolabs.com/search?name='
let button = document.querySelector('button')
button.addEventListener('click', async () => {
  let country = document.querySelector('input').value
  console.log(country)

  //   let userInput =
  //   console.log(userInput)
  let colArr = await getColleges(country)
  console.log(colArr)

  // show(colArr)
})

function show(colArr) {
  let list = document.querySelector('#result')
  list.innerText = ''
  for (col of colArr) {
    console.log(col.name)
    let li = document.createElement('li')
    li.innerText = col.name
    list.appendChild(li)
  }
}
async function getColleges(country) {
  try {
    let res = await axios.get(url + country)
    return res.data
  } catch (e) {
    console.log(e)
    return []
  }
}
