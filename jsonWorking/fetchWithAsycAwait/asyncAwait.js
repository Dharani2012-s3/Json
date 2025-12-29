let url = 'https://catfact.ninja/fact'

async function asyncAwait() {
  try {
    let res = await fetch(url)
    let data = await res.json()
    console.log(data.fact)

    let res1 = await fetch(url)
    let data1 = await res1.json()
    console.log(data1.fact)
  } catch (e) {
    console.log('error is -', e)
  }
  console.log('Hi, good morning!')
}
