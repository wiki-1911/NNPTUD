function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

const products = [
  new Product(1, "iPhone 15 Pro", 32000000, 5, "Phone", true),
  new Product(2, "Samsung Galaxy S24", 28000000, 0, "Phone", true),
  new Product(3, "MacBook Pro M3", 45000000, 3, "Laptop", true),
  new Product(4, "Dell XPS 13", 35000000, 2, "Laptop", true),
  new Product(5, "AirPods Pro", 6500000, 10, "Accessories", true),
  new Product(6, "Magic Mouse", 2500000, 0, "Accessories", false)
];

const nameAndPrice = products.map(p => ({
  name: p.name,
  price: p.price
}));

const inStockProducts = products.filter(p => p.quantity > 0);

const hasProductOver30M = products.some(p => p.price > 30000000);

const allAccessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable);

const totalInventoryValue = products.reduce(
  (total, p) => total + p.price * p.quantity,
  0
);

const sellingAndInStockNames = products
  .filter(p => p.isAvailable && p.quantity > 0)
  .map(p => p.name);


console.log("Câu 3 - Mảng name & price:", nameAndPrice);

console.log("Câu 4 - Sản phẩm còn hàng:", inStockProducts);

console.log("Câu 5 - Có sản phẩm > 30 triệu?", hasProductOver30M);

console.log("Câu 6 - Accessories đều đang bán?", allAccessoriesAvailable);

console.log("Câu 7 - Tổng giá trị kho:", totalInventoryValue);

console.log("Câu 8 - for...of:");
for (const p of products) {
  const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
  console.log(`${p.name} - ${p.category} - ${status}`);
}

console.log("Câu 9 - for...in:");
for (const key in products[0]) {
  console.log(`${key}: ${products[0][key]}`);
}

console.log(
  "Câu 10 - Sản phẩm đang bán & còn hàng:",
  sellingAndInStockNames
);
