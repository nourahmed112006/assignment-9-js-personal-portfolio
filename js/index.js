// ^ Write your JavaScript code here

var changeThemeButton = document.getElementById(`theme-toggle-button`)

changeThemeButton.addEventListener(`click`, function () {
    document.documentElement.classList.toggle(`dark`)
})

var webBtn = document.getElementById(`web`)
var appBtn = document.getElementById(`app`)
var designBtn = document.getElementById(`design`)
var ecommerceBtn = document.getElementById(`ecommerce`)
var cardBadge = document.querySelectorAll(`#portfolio-grid span.special`)
var cards = document.querySelectorAll(`#portfolio-grid div`)
console.log(cardBadge[0].parentElement.parentElement.parentElement)


webBtn.addEventListener(`click`, function () {
    for (var i = 0; i < cardBadge.length; i++) {
        if (cardBadge[i].innerHTML !== `موقع ويب`) {
            cardBadge[i].parentElement.parentElement.parentElement.classList.add(`d-none`)
        }
    }
})