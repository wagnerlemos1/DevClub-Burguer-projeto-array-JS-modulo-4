const list = document.querySelector('ul')
const buttonShow = document.querySelector('.show')
const mapItem = document.querySelector('.mapAll')
const sumItem = document.querySelector('.somaAll')
const filterAll = document.querySelector('.filter')
let myLi = ''

// Para formatar o valor do Real 
function currency(value){
    return value.toLocaleString('pt-br', {
        style: 'currency',
        currency: 'BRL'
    }) 
}



// da se um valor para o showItems sem ter que precisar ficar pondo a li em todas as linhas, alterando la no eventolistener, junto com o parenteses() e a arrow function para nao ativar assim que abrir a pagina
function showItems(meuArray) {
    myLi = '' // usa-se para nao duplicar a imagem na pagina 

    meuArray.forEach((product) => {
        myLi += `
    <li>
            <img src=${product.src}>
            <p>${product.name}</p>
            <p class="item-price">${currency(product.price)}</p>
        </li>
    `
    })

    list.innerHTML = myLi
}


function mapAllItems() {
    const newPrice = menuOptions.map((product) => ({
        ...product, // Spread Operator 
        price: product.price * 0.9

    }))

    showItems(newPrice) // usa-se o showItems para aparecer na tela 

}


function sumAllItems() {

    const soma = menuOptions.reduce((acc, product) => {
        return acc + product.price
    }, 0)
    list.innerHTML = `<li> 
        <p>O valor total dos itens é de R$ ${currency(soma)}</p>
        </li>`
    // aqui usou a tag <li></li> para aparecer um paragrafo mostrando o valor total dos itens 
}

function filterAllItems() {

    const filtros = menuOptions.filter(product => product.vegan)

    showItems(filtros)
}





mapItem.addEventListener('click', mapAllItems)
buttonShow.addEventListener('click', () => showItems(menuOptions))
sumItem.addEventListener('click', sumAllItems)
filterAll.addEventListener('click', filterAllItems)