import express from "express";

const app = express();

app.get("/api/products", (req, res) => {
  const products = [
    { id: 1, name: "Wood", price: 100, image: "https://via.placeholder.com/150" },
    { id: 2, name: "Metal", price: 200, image: "https://via.placeholder.com/150" },
    { id: 3, name: "Plastic", price: 300, image: "https://via.placeholder.com/150" },
  ];

  const search = (req.query.search || "").toLowerCase();

  if (search) {
    const filteredProducts = products.filter((p) =>
      p.name.toLowerCase().includes(search)
    );

    if (filteredProducts.length === 0) {
      return res.status(404).json({ error: "No products found matching your search." });
    }

    return res.json(filteredProducts);
  }

  setTimeout(() => res.json(products), 3000);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`server is running on port ${port}`));
