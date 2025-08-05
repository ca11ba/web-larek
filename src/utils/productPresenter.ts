import { ProductView } from './productView';
import { Product } from './product';
import { API_URL, CDN_URL } from './constants';

export class ProductPresenter {
	protected view: ProductView;

	constructor(view: ProductView) {
		this.view = view;
	}

	async init() {
		try {
			const products = await this.fetchProducts();
			this.view.render(products);
		} catch (error) {
			console.error('Ошибка при получении товаров:', error);
		}
	}

	protected async fetchProducts(): Promise<Product[]> {
		const response = await fetch(`${API_URL}/product`);
		if (!response.ok) {
			throw new Error('Ошибка загрузки данных с API');
		}
		const data = await response.json();

		// 👇 Проверь, что внутри есть `items`
		const items = data.items;
		if (!Array.isArray(items)) {
			throw new Error('Некорректный формат данных от API');
		}

		return items.map((item: any) => ({
			id: item.id,
			title: item.title,
			description: item.description,
			image: `${CDN_URL}/${item.image}`,
			price: item.price,
			category: item.category ?? 'другое',
		}));
	}

}
