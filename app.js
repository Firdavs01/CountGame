"use strict"
const display = document.querySelector('#display')
let displayEl = 0

const plusBtn = document.querySelector('#plus').addEventListener("click", () => {
    displayEl++
    display.textContent = displayEl
})
const minusBtn = document.querySelector('#minus').addEventListener("click", () => {
    displayEl--
    display.textContent = displayEl
})
const resetBtn = document.querySelector('#reset').addEventListener("click", () => {
    displayEl = 0
    display.textContent = displayEl
})
