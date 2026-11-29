function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${ok ? "✔" : "✘"} ${label}`, ok ? "" : { actual, expected });
}

const products = [
  { name: "Mango",   price: 500, stock: 12 },
  { name: "Bissap",  price: 300, stock: 0 },
  { name: "Bread",   price: 150, stock: 30 },
  { name: "Thiakry", price: 700, stock: 5 },
];
function names(list) {
    return list.map((products)=>products.name);
}
check("names",           names(products), ["Mango", "Bissap", "Bread", "Thiakry"]);

function inStock(list) {
    return list.filter((products)=>products.stock>0);
}
check("inStock",         names(inStock(products)), ["Mango", "Bread", "Thiakry"]);

function findProduct(list, name) {
    return list.find((products)=>products.name===name);
} 
check("findProduct",     findProduct(products, "Bread").price, 150);

function stockValue(list) {
    return list.reduce((total,products)=>total+products.price*products.stock,0);
}
check("stockValue",      stockValue(products), 14000)

function withPrice(product, newPrice) {
    return {...product ,price:newPrice};
}
check("withPrice",       withPrice(products[0], 600).price, 600);
check("original intact", products[0].price, 500);
