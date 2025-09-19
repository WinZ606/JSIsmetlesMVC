import { viragLista as kezdoLista } from "../adat.js"

export default class ViragokModell {
	#viragLista = []

	constructor(){
		this.#viragLista = [...kezdoLista]
	}

	getOsszesVirag(){
		return [...this.#viragLista]
	}

	torolViragot(id){
		const idx = this.#viragLista.findIndex(v=> v.id === id)
		if(idx > -1){
			this.#viragLista.splice(idx,1)
		}
	}

	 hozzaadViragot({ nev, kep, kedvenc = false }){
		const ujId = (this.#viragLista.at(-1)?.id ?? 0) + 1
		this.#viragLista.push({ id: ujId, nev, kep, kedvenc })
	}
} 