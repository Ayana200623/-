


let API = "https://dummyjson.com/products"
let result = document.querySelector(".result")

async function getSerice() {
    try {
        const res = await fetch(API)
        const data = await res.json()
        console.log(data);
        result.innerHTML = data.products.map((item) => {
            return `<div class="card">
            <img src=${item.thumbnail} />
            <button>ADD TO CART</button>
            <div class="card_title">
               <h4>${item.brand}</h4>
               <h2>${item.category}</h2>
               <h4>${item.price}</h4>

            </div>
            </div>`
        }).join("")

    } catch (error) {

    }
}

getSerice()