const title = document.getElementById("title");
const text = document.getElementById("text");
const btn = document.getElementById("btn");

btn.addEventListener('click', async () => {
    try {
        const response = await fetch(`https://api.adviceslip.com/advice?t=${new Date().getTime()}`);
        if (!response.ok) {
            alert("Algum erro foi gerado")
            return
        }
        const data = await response.json();
        console.log(data)
        title.innerHTML = data.slip.id
        text.innerHTML = data.slip.advice
    } catch (error) {
        console.log(error)
    }
})
