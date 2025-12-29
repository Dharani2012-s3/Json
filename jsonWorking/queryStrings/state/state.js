let url = 'http://universities.hipolabs.com/search?country=India&name='
let btn = document.querySelector('button')
btn.addEventListener('click', async () => {
  let stateProvince = document.querySelector('input').value
  console.log(stateProvince)
  //   let colArr = await
  let colArr = await getColleges(stateProvince)
  console.log(colArr)
  show(colArr)
})

function show(colArr) {
  let list = document.querySelector('#list')
  list.innerText = ''
  for (col of colArr) {
    console.log(col.name)
    let li = document.createElement('li')

    li.innerText = col.name
    list.appendChild(li)
  }
}
async function getColleges(stateProvince) {
  try {
    // let stateProvince = 'Maharashtra'

    let res = await axios.get(url + stateProvince)
    return res.data
  } catch (e) {
    console.log(e)
    return []
  }
}
