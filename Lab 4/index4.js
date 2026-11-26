
const products = [
    { name: "Laptop", price: 1200 },
    { name: "Mouse", price: 30 },
    { name: "Keyboard", price: 75 },
    { name: "Monitor", price: 300 },
];

// a. Sắp xếp giá tăng dần
let sortedProducts = [...products].sort(function(a, b) {
    return a.price - b.price;
});

// b. In ra danh sách sản phẩm đã sắp xếp
console.log("Danh sách sản phẩm sau khi sắp xếp:");

sortedProducts.forEach(function(product) {
    console.log("Tên:", product.name, "- Giá:", product.price);
});
