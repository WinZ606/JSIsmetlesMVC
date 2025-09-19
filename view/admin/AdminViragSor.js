export default class AdminViragSor {
	#virag
	#tbody

	constructor(virag, tbody){
		this.#virag = virag
		this.#tbody = tbody
		this.#megjelenit()
	}

	#megjelenit(){
		const tr = document.createElement('tr')
		tr.innerHTML = `
			<td>${this.#virag.id}</td>
			<td>${this.#virag.nev}</td>
			<td><img src="${this.#virag.kep}" alt="${this.#virag.nev}" style="width:64px;height:48px;object-fit:cover;border-radius:6px;border:1px solid rgba(17,24,39,0.12)"></td>
			<td><button class="btn danger" data-id="${this.#virag.id}">Törlés</button></td>
		`
		const btn = tr.querySelector('button')
		btn.addEventListener('click', ()=>{
			const esemeny = new CustomEvent('torles', { detail: this.#virag.id })
			window.dispatchEvent(esemeny)
		})
		this.#tbody.appendChild(tr)
	}
}

