//Danh sách ban đầu
let shoppingList = ["Trứng", "Thịt", "Rau"];
//a, In ra số mặt hàng ban đầu
console.log("Số lượng ban đầu:" ,shoppingList.length);
//b, Thêm sữa vào cuối danh sách
shoppingList.push("Sữa");
//c, Thêm bánh mỳ vào đầu danh sách
shoppingList.unshift("Bánh mỳ");
//d, Xóa mặt hàng cuối cùng và in tên mặt hàng đó
let removedItem = shoppingList.pop();
console.log("Mặt hàng bị xóa:", removedItem);
//e,In ra mặt hàng thứ 2 sau khi đã thay đỗi
console.log("Mặt hàng thứ 2:", shoppingList[1]);