import './scss/styles.scss';
import { ProductView } from './utils/productView';
import { ProductPresenter } from './utils/productPresenter';

const view = new ProductView('.gallery');
const presenter = new ProductPresenter(view);
presenter.init();


const closeButtons = document.querySelectorAll('.modal__close')
const cardModal = document.querySelectorAll('.modal-card');



closeButtons.forEach(button => {
	button.addEventListener('click', () => {
		const modal = button.closest('.modal');
		closeModal(modal);
	})
})

function closeModal(modal: Element) {
	modal.classList.remove('modal_active');
}


function openModal(modal: Element) {
	modal.classList.add('modal_active');
}