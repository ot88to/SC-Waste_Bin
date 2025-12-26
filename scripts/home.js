const socket = io()

socket.on("update", (data) => {
    update(data)
})

const rivaldo = document.querySelector("#rivaldo")
const lukas = document.querySelector("#lukas")
const rivaldoData = document.querySelector("#rivaldoData")
const rivaldoDataPercentageFilled = Math.floor(rivaldoData.dataset.percentagefilled)

function init(){
    rivaldo.style.setProperty("--progress", rivaldoDataPercentageFilled)
    lukas.textContent = `${rivaldoDataPercentageFilled}%`
}

function update(data){
    rivaldo.style.setProperty("--progress", data.percentageFilled)
    lukas.textContent = `${data.percentageFilled}%`
    const removeRivaldoClasses = () => {
        rivaldo.classList.remove(...rivaldo.classList)
    }
    switch(true){
        case data.percentageFilled >= 0 && data.percentageFilled < 50:
            removeRivaldoClasses()
            rivaldo.classList.add("empty")
            break
        case data.percentageFilled >= 50 && data.percentageFilled < 99:
            removeRivaldoClasses()
            rivaldo.classList.add("halfFull")
            break
        case data.percentageFilled >= 99:
            removeRivaldoClasses()
            rivaldo.classList.add("full")
            break
        default: break
    }
    console.log(data)
}

function reset(){
    fetch("/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            data: {
                percentageFilled: 0
            }
        })
    }).then(res => {
        if (res.ok) return res.json()
    }).then(json => {
        
    })
}

function test(){
    fetch("/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            data: {
                percentageFilled: Math.floor(Math.random() * 100)
            }
        })
    }).then(res => {
        if (res.ok) return res.json()
    }).then(json => {
        //console.log(json)
    })
}

init()