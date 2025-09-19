import ViragKartya from "./Virag.js"

export default class ViragLista {
	#szuloElem
	#viragObjLista

	constructor(viragObjLista, szuloElem) {
		this.#viragObjLista = viragObjLista
		this.#szuloElem = szuloElem
		this.megjelenit()
	}
	
	megjelenit() {
		this.#viragObjLista.forEach(virag => {
			new ViragKartya(virag, this.#szuloElem)
		})
	}
} 