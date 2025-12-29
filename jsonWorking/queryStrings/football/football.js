let url = 'https://world.openfoodfacts.org/api/v0/product/737628064502.json'
async function getNumOfSea() {
  try {
    let res = axios.get(url)
    console.log(res)
  } catch (e) {
    console.log(e)
    return []
  }
}
