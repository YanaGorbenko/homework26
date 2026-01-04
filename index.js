// частина 1
class Product {
  #id;
  constructor({ name, price, category }) {
    this.name = name;
    this.price = price;
    this.category = category;
    this.#id = Product.generateId();
  }
  static counter = 0;
  static generateId() {
    return (Product.counter += 1);
  }
  get info() {
    return `${this.name} | ${this.category} | ${this.price}$`;
  }

  set setPrice(newPrice) {
    if (newPrice < 0) {
      console.error(`Нова ціна менша за 0, значення не буде змінене`);
    } else {
      this.price = newPrice;
    }
  }
}

// частина 2
class Order {
  #orderId;
  #products;
  constructor() {
    this.#orderId = Order.generateId();
    this.#products = [];
    this.#logOrder();
  }
  static counter = 0;
  static generateId() {
    return (Order.counter += 1);
  }

  addProduct(product) {
    this.#products.push(product);
  }
  getTotalPrice() {
    let totalSum = 0;
    for (let i = 0; i < this.#products.length; i += 1) {
      totalSum += this.#products[i].price;
    }
    return totalSum;
  }
  getProductCount() {
    return this.#products.length;
  }
  get summary() {
    return `Order #${
      this.#orderId
    }: ${this.getProductCount()} items, total ${this.getTotalPrice()}$`;
  }
  #logOrder() {
    console.log(`Order created: ${this.#orderId}`);
  }
}

// частина 3
class PremiumOrder extends Order {
  constructor(discount) {
    super();
    this.discount = discount;
  }
  getTotalPrice() {
    const baseTotal = super.getTotalPrice();
    const total = baseTotal - (baseTotal * this.discount) / 100;
    return total;
  }
}

// частина 4
class User {
  #orders;
  constructor({ name, email }) {
    this.name = name;
    this.email = email;
    this.#orders = [];
  }
  addOrder(order) {
    this.#orders.push(order);
  }
  getOrderCount() {
    return this.#orders.length;
  }
  listOrders() {
    return this.#orders.map(order => order.summary);
  }
  get lastOrder() {
    if (this.#orders.length === 0) {
      return null;
    }
    return this.#orders[this.#orders.length - 1];
  }
}

console.log('Тестування');
const product1 = new Product({
  name: 'Laptop',
  price: 1200,
  category: 'Electronics',
});
const product2 = new Product({
  name: 'Mouse',
  price: 50,
  category: 'Accessories',
});

const product3 = new Product({
  name: 'Keyboard',
  price: 100,
  category: 'Accessories',
});
console.log(product1.info);
product1.setPrice = -10;
product1.setPrice = 1000;
console.log(product1.info);
console.log(product2.info);
console.log(product3.info);

const order1 = new Order();
order1.addProduct(product1);
order1.addProduct(product2);
order1.addProduct(product3);

console.log(order1.summary); // "Order #1: 3 items, total 1350$"

const premiumOrder1 = new PremiumOrder(10);

premiumOrder1.addProduct(product1);
premiumOrder1.addProduct(product2);
premiumOrder1.addProduct(product3);

console.log(premiumOrder1.summary);

const user1 = new User({ name: 'Maria', email: 'maria@example.com' });
const userOrder1 = new Order();
userOrder1.addProduct(product1);
userOrder1.addProduct(product2);

const userOrder2 = new Order();
userOrder2.addProduct(product1);
userOrder2.addProduct(product3);

const userOrder3 = new PremiumOrder(15);
userOrder3.addProduct(product1);
userOrder3.addProduct(product2);
userOrder3.addProduct(product3);

user1.addOrder(userOrder1);
user1.addOrder(userOrder2);
user1.addOrder(userOrder3);

console.log(`Користувач: ${user1.name} (${user1.email})`);
console.log(`Кількість замовлень: ${user1.getOrderCount()}`);
console.log('Всі замовлення:');
user1.listOrders().forEach((summary, index) => {
  console.log(`  ${index + 1}. ${summary}`);
});

const lastOrder = user1.lastOrder;
if (lastOrder) {
  console.log('Последний заказ:', lastOrder.summary);
} else {
  console.log('У пользователя нет заказов');
}

const userOrder4 = new PremiumOrder(20);
userOrder4.addProduct(product2);
userOrder4.addProduct(product3);
user1.addOrder(userOrder4);

console.log('Після додання нового замовлення:');
console.log(`Кількість замовлень: ${user1.getOrderCount()}`);
console.log('Останнє замовлення:', user1.lastOrder.summary);
