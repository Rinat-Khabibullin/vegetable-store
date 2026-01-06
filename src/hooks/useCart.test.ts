import { createStore } from '../store/store';
import { addToCart } from '../store/cartSlice';

const product = { id: 1, name: 'Tomato', price: 80, image: 'img', category: 'veg' };

test('добавляет товар в корзину', () => {
  const store = createStore();

  store.dispatch(addToCart({ product, delta: 1 }));

  const state = store.getState();
  expect(state.cart.items.length).toBe(1);
  expect(state.cart.items[0].quantity).toBe(1);
});
