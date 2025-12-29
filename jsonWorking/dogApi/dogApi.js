let url = 'https://dog.ceo/api/breeds/image/random'
let button = document.querySelector('button')

button.addEventListener('click', async () => {
  let link = await getImage()
  let img = document.querySelector('#result')
  img.setAttribute('src', link)
  console.log(link)
})

async function getImage() {
  try {
    let res = await axios.get(url)
    return res.data.message
  } catch (e) {
    console.log(e)
  }
}
