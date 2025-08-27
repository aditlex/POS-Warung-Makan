import { useState } from "react";

export default function SimplePOS() {
  const [drinks, setDrink] = useState([
    { id: 1, name: "Es Teh", price: 5000, stock: 10 },
    { id: 3, name: "Es Jeruk", price: 5000, stock: 11 },
    { id: 2, name: "Kopi Hitam", price: 8000, stock: 10 },
    { id: 4, name: "Kopi Susu", price: 10000, stock: 10 },
  ]);

  const [foods, setFoods] = useState([
    { id: 5, name: "Nasi Goreng", price: 15000, stock: 10 },
    { id: 6, name: "Mie Goreng", price: 12000, stock: 10 },
    { id: 7, name: "Ayam Penyet", price: 20000, stock: 10 },
    { id: 8, name: "Sate Ayam", price: 25000, stock: 10 },
  ]);

  const [cart, setCart] = useState([]);
  const [bayar, setBayar] = useState("");
  const [kembalian, setKembalian] = useState(0);
  const [lastOrder, setLastOrder] = useState([]);
  const [lastBayar, setLastBayar] = useState(0);
  const [lastKembalian, setLastKembalian] = useState(0);
  const [lastTotal, setLastTotal] = useState(0);

  const addToCart = (product) => {
    if (product.stock > 0) {
      setCart([...cart, product]);
      updateStock(product);
    } else {
      alert("Stok produk habis!");
    }
  };

  const updateStock = (product) => {
    const updatedDrinks = drinks.map((p) =>
      p.id === product.id ? { ...p, stock: p.stock - 1 } : p
    );
    setDrink(updatedDrinks);

    const updatedFoods = foods.map((p) =>
      p.id === product.id ? { ...p, stock: p.stock - 1 } : p
    );
    setFoods(updatedFoods);
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);


  if (isNaN(bayar)) {
    setBayar("");
  }

  const checkout = () => {
    if (bayar < total) {
      alert("Uang tidak cukup");
      return;
    }
    if (total === 0) {
      alert("Masukkan Menu");
      return;
    }

    const kembalianHitung = bayar - total;
    setLastBayar(bayar);
    setLastTotal(total);
    setLastKembalian(kembalianHitung);
    setKembalian(kembalianHitung);
    setLastOrder(cart);

    setCart([]);
    setBayar("");
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "600px",
        margin: "auto",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Warung Makan
      </h2>

      <h3 style={{ marginBottom: "10px" }}>🍹 Minuman</h3>
      <div style={{ marginBottom: "20px" }}>
        {drinks.map((p) => (
          <button
            key={p.id}
            onClick={() => addToCart(p)}
            style={{
              margin: "5px",
              padding: "10px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              cursor: "pointer",
              background: "#f5f5f5",
            }}
          >
            {p.name} <br />
            Rp {p.price.toLocaleString("id-ID")} <br />
            <small>Stok: {p.stock}</small>
          </button>
        ))}
      </div>

      <h3 style={{ marginBottom: "10px" }}>🍽 Makanan</h3>
      <div style={{ marginBottom: "20px" }}>
        {foods.map((p) => (
          <button
            key={p.id}
            onClick={() => addToCart(p)}
            style={{
              margin: "5px",
              padding: "10px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              cursor: "pointer",
              background: "#f5f5f5",
            }}
          >
            {p.name} <br />
            Rp {p.price.toLocaleString("id-ID")} <br />
            <small>Stok: {p.stock}</small>
          </button>
        ))}
      </div>

      <div
        style={{
          background: "#fafafa",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <h3>🛒 Keranjang</h3>
        <ul>
          {cart.map((item, i) => (
            <li key={i}>
              {item.name} - Rp {item.price.toLocaleString("id-ID")}
            </li>
          ))}
        </ul>
        <p>
          <b>Total:</b> Rp {total.toLocaleString("id-ID")}
        </p>

        <input
          type="number"
          value={bayar}
          onChange={(e) => setBayar(parseInt(e.target.value))}
          placeholder="Masukkan uang"
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            marginRight: "10px",
          }}
        />
        
        <button
          onClick={checkout}
          style={{
            padding: "8px 15px",
            borderRadius: "6px",
            border: "none",
            background: "#4caf50",
            color: "white",
            cursor: "pointer",
          }}
        >
          Checkout
        </button>

          <p>
          <b>Bayar:</b> Rp {bayar.toLocaleString("id-ID")}
        </p>
        <p style={{ marginTop: "10px" }}>
          <b>Kembalian:</b> Rp {kembalian.toLocaleString("id-ID")}
        </p>
      </div>

      {lastOrder.length > 0 && (
        <div
          style={{
            background: "#fff",
            padding: "15px",
            borderRadius: "10px",
            marginTop: "20px",
            border: "1px dashed #888",
          }}
        >
          <h3 style={{ textAlign: "center" }}>
            Struk Pembelian
          </h3>
          <p>Terimakasih Telah Berbelanja di Tempat Kami</p>
          <h4>Pesanan Anda :</h4>
          <ul>
            {lastOrder.map((item, i) => (
              <li key={i}>
                {item.name} - Rp {item.price.toLocaleString("id-ID")}
              </li>
            ))}
          </ul>
          <p>Total : Rp {lastTotal.toLocaleString("id-ID")}</p>
          <p>Bayar : Rp {lastBayar.toLocaleString("id-ID")}</p>
          <p>Kembalian : Rp {lastKembalian.toLocaleString("id-ID")}</p>
        </div>
      )}
    </div>
  );
}
