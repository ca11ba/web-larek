import { Product } from './product';
import { cloneTemplate, ensureElement } from './utils';

export class ProductView {
	protected container: HTMLElement;

	constructor(selector: string = '.gallery') {
		this.container = ensureElement(selector);
	}

	clear() {
		this.container.innerHTML = '';
	}

	render(products: Product[]) {
		this.clear();
		products.forEach((product) => {
			const card = this.createCard(product);
			this.container.append(card);
		});
	}

	protected createCard(product: Product): HTMLElement {
		const card = cloneTemplate<HTMLButtonElement>('#card-catalog');
		const category = card.querySelector('.card__category')!;
		const title = card.querySelector('.card__title')!;
		const image = card.querySelector('.card__image') as HTMLImageElement;
		const price = card.querySelector('.card__price')!;

		category.textContent = product.category;
		title.textContent = product.title;
		image.src = product.image;
		image.alt = product.title;
		price.textContent = `${product.price} синапсов`;

		return card;
	}
}
