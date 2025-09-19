export default class ViragKartya {
	#szuloElem
	#virag={}
	#gombElem

	constructor(virag, szuloElem) {
		this.#virag = virag
		this.#szuloElem = szuloElem
		this.megjelenit()
		this.#gombElem = document.getElementById(this.#virag.id)
		this.esemenyTrigger()
	}

	megjelenit() {
		let txt=`
		<div class="card">
			<div class="card-media">
				<img src="${this.#virag.kep}" alt="${this.#virag.nev}">
			</div>
			<div class="card-content">
				<h3 class="card-title">${this.#virag.nev}</h3>
				<button class="btn primary" id="${this.#virag.id}">Kiválasztás</button>
			</div>
		</div>
		`
		this.#szuloElem.insertAdjacentHTML("beforeend", txt)
	}

	esemenyTrigger() {
		this.#gombElem.addEventListener("click", () => {
		let esemeny = new CustomEvent("kivalasztas", {detail: this.#virag.id})
		window.dispatchEvent(esemeny)
		})
	}
} 