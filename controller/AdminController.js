import { adminModell } from "../modell/AdminModell.js"
import AdminViragLista from "../view/admin/AdminViragLista.js"
import ViragUrlap from "../view/admin/ViragUrlap.js"

export default class AdminController {
	#szuloElem

	constructor(szuloElem){
		this.#szuloElem = szuloElem
	}

	megjelenitLista(){
		this.#szuloElem.innerHTML = ""
		new AdminViragLista(adminModell.getOsszesVirag(), this.#szuloElem)
	}

	megjelenitUrlap(){
		this.#szuloElem.innerHTML = ""
		new ViragUrlap(this.#szuloElem)
	}

		esemenykezelo(){
			window.addEventListener('torles', (e)=>{
				adminModell.torolViragot(e.detail)
			this.megjelenitLista()
		})
			window.addEventListener('ujVirag', (e)=>{
				adminModell.hozzaadViragot(e.detail)
			this.megjelenitLista()
		})
	}
} 