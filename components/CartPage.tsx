"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cartRows, getCart, setCart } from "@/lib/cart";
import { fmtMoney } from "@/lib/products";

export function CartPage() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!getCart().length) setCart([{ id: "p-dior-sauvage", qty: 1 }, { id: "e-airpods-pro", qty: 1 }]);
    setTick((value) => value + 1);
  }, []);
  const rows = cartRows();
  const subtotal = rows.reduce((sum, row) => sum + (row.product?.price || 0) * row.qty, 0);

  function update(id: string, qty: number) {
    setCart(getCart().map((item) => item.id === id ? { ...item, qty } : item).filter((item) => item.qty > 0));
    setTick(tick + 1);
  }

  return (
    <section className="cart-page">
      <div className="container">
        <div className="cart-grid">
          <div>
            <div className="cart-head"><span className="eyebrow">Bag</span><h1 className="mt-4">Your <em>duty-free</em> selection</h1></div>
            <div className="cart-list">
              {rows.map(({ product, qty }) => product ? (
                <div className="cart-row" key={product.id}>
                  <Link href={`/product?id=${product.id}`} className="imgwrap"><img src={product.img} alt="" /></Link>
                  <div className="info"><span className="brand">{product.brand}</span><Link href={`/product?id=${product.id}`} className="name">{product.name}</Link><span className="size">{product.size}</span><div className="actions"><div className="qty"><button onClick={() => update(product.id, qty - 1)}>−</button><input value={qty} readOnly /><button onClick={() => update(product.id, qty + 1)}>+</button></div><button className="remove" onClick={() => update(product.id, 0)}>Remove</button></div></div>
                  <div className="price">{fmtMoney(product.price * qty)}</div>
                </div>
              ) : null)}
            </div>
          </div>
          <aside className="summary">
            <h3>Order summary</h3>
            <div className="row"><span>Subtotal</span><span>{fmtMoney(subtotal)}</span></div>
            <div className="row"><span>Delivery</span><span>Free · in-flight</span></div>
            <div className="row tax"><span>Tax waived</span><span>−{fmtMoney(Math.round(subtotal * 0.16))}</span></div>
            <div className="row total"><span>Total</span><span>{fmtMoney(subtotal)}</span></div>
            <Link href="/checkout" className="btn btn-red btn-block btn-lg">Continue to checkout</Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
