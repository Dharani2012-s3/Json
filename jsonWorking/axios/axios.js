let button = document.querySelector('button')
button.addEventListener('click', async () => {
  let fact = await getFacts()
  let p = document.querySelector('p')
  p.innerText = fact
})
let url = 'https://catfact.ninja/fact'

async function getFacts() {
  try {
    let res = await axios.get(url)
    return res.data.fact
  } catch (e) {
    console.log(e)
  }
  console.log('No fact found')
}
