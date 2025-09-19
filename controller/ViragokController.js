import { adminModell } from "../modell/AdminModell.js"
import ViragLista from "../view/public/Viragok.js"
import AdminController from "./AdminController.js"

let tartalomElem = document.querySelector("article")
const adminController = new AdminController(tartalomElem)
adminController.esemenykezelo()

function viragokMegjelenit(){
	tartalomElem.innerHTML = ""
	new ViragLista(adminModell.getOsszesVirag(), tartalomElem)
}

function adminMegjelenit(){
	adminController.megjelenitLista()
}

function urlapMegjelenit(){
	adminController.megjelenitUrlap()
}

viragokMegjelenit()

window.addEventListener("kivalasztas", (e) => {
	console.log(e.detail)
})

document.getElementById('nav-home').addEventListener('click', (e)=>{
	viragokMegjelenit()
})

document.getElementById('nav-admin').addEventListener('click', (e)=>{
	adminMegjelenit()
})

document.getElementById('nav-urlap').addEventListener('click', (e)=>{
	urlapMegjelenit()
}) 