import './style.css';
import { useState } from 'react';
import EveryPhone from '../EveryPhone/EveryPhone';
import Cart from '../Cart/Cart';

const phones = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    price: 1200,
    img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24',
    brand: 'Samsung',
    price: 1000,
    img: 'data:image/jpeg;base64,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',
  },
  {
    id: 3,
    name: 'Xiaomi 14',
    brand: 'Xiaomi',
    price: 800,
    img: 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14.jpg',
  },
  {
    id: 4,
    name: 'Google Pixel 8',
    brand: 'Google',
    price: 900,
    img: 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8.jpg',
  },
  {
    id: 5,
    name: 'OnePlus 12',
    brand: 'OnePlus',
    price: 850,
    img: 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg',
  },
  {
    id: 6,
    name: 'Huawei P60 Pro',
    brand: 'Huawei',
    price: 950,
    img: 'https://fdn2.gsmarena.com/vv/bigpic/huawei-p60-pro.jpg',
  },
  {
    id: 7,
    name: 'Realme GT 5',
    brand: 'Realme',
    price: 600,
    img: 'https://fdn2.gsmarena.com/vv/bigpic/realme-gt5.jpg',
  },
];

const PhoneShop = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (phone) => {
    setCart((prevCart) => [...prevCart, phone]);
  };

  return (
    <div>
      <h1>MegaShop</h1>

      <div className="container">
        {phones.map((item) => (
          <EveryPhone key={item.id} item={item} onAddToCart={addToCart} />
        ))}
      </div>

      <Cart items={cart} />
    </div>
  );
};

export default PhoneShop;
