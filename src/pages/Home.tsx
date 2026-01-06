import { useEffect, useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { Header } from '../components/Header/Header';
import { SimpleGrid, Center, Loader, Container, Title } from '@mantine/core';
import { CartPopup } from '../components/CartPopup/CartPopup';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProducts } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';

export function Home() {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const status = useAppSelector((state) => state.products.status);
  const cartItems = useAppSelector((state) => state.cart.items);
  const [opened, setOpened] = useState(false);

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cartItems]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  if (status === 'idle' || status === 'loading') {
    return (
      <div data-testid="loader">
        <Center mt="xl">
          <Loader color="#3B944E" />
        </Center>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#F3F5FA', minHeight: '100vh' }}>
      <Header
        count={cartCount}
        total={cartTotal}
        onCartClick={() => setOpened(true)}
      />

      <Container
        fluid
        styles={{
          root: {
            paddingTop: 20,
            paddingLeft: 30,
            paddingRight: 10,
            paddingBottom: 60,
            boxSizing: 'border-box',
          },
        }}
      >
        <Title order={2} mb="lg" c="#212529">
          Catalog
        </Title>

        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
          spacing={24}
          verticalSpacing={28}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={(item, qty) => dispatch(addToCart({ product: item, delta: qty }))}
            />
          ))}
        </SimpleGrid>
      </Container>

      <CartPopup opened={opened} onClose={() => setOpened(false)} />
    </div>
  );
}
