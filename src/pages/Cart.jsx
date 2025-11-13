import { useTitle } from "../hooks/useTitle";
import { CartCard } from "../components";
// to access all our state information
import { useSelector } from "react-redux";

export const Cart = () => {
  useTitle("Cart");
  const products = useSelector((state) => state.cartState.cartList); // this cartState is the state that is defined in the store
  // here this state.cartState has {cartList[], total}

  const total = useSelector((state) => state.cartState.total);
  // const products = [
  //   {
  //     id: 1,
  //     name: "Sony Wh-Ch510 Bluetooth Wireless",
  //     price: 149,
  //     image: "/assets/images/1001.png",
  //   },
  //   {
  //     id: 2,
  //     name: "boAt Rockerz 450",
  //     price: 49,
  //     image: "/assets/images/1002.png",
  //   },
  // ];

  return (
    <main>
      <section className="cart">
        <h1>
          Cart Items: {products.length} / ${total}
        </h1>
        {products.map((product) => (
          <CartCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
};
