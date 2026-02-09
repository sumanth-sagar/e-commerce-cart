import { useEffect, useState } from "react";
import axios from "axios";


function ItemList() {
  const [items, setItems] = useState([]);

  const token = localStorage.getItem("token");

  // Fetch items
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/items"
        );
        setItems(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchItems();
  }, []);

  // Add to cart
  const addToCart = async (itemId) => {
    try {
      await axios.post(
        "http://localhost:5000/carts",
        { itemId },
        {
          headers: { authorization: token },
        }
      );

      alert("Item added to cart");
    } catch (err) {
      alert("Failed to add item");
    }
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((item) => (
        <div
          key={item._id}
          className="border p-4 rounded shadow"
        >
          <h2 className="text-lg font-bold">{item.name}</h2>
          <p className="text-gray-600">
            Price: ₹{item.price}
          </p>

          <button
            onClick={() => addToCart(item._id)}
            className="mt-3 bg-green-600 text-white px-3 py-1 rounded"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ItemList;