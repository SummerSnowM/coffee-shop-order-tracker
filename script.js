const orders = [];

class Order {
  constructor(name, drink) {
    this.name = name;
    this.drink = drink || 'Americano'; // || can handle blank inputs ?? cannot
    this.time = new Date().toLocaleTimeString();
  }
}
const nameInput = document.getElementById('customerName');
const coffeeInput = document.getElementById('coffeeOrder');
const orderMessage = document.getElementById('orderMessage');

function submitOrder() {
  const name = nameInput.value;
  let coffee = coffeeInput.value;

  //set default drink
  coffee = coffee.trim() ?? 'Americano';

  //check name
  const hasName = (name) => name === '';

  //create new order
  if (hasName(name)) {
    orderMessage.textContent = "Please enter customer's name!";
  } else {
    const order = new Order(name, coffee);
    orders.push(order);
    orderMessage.textContent = `Thank you for your order.`;
  }
  renderOrders();
}

function renderOrders() {
  const recentOrders = orders.slice(-3); //get last 3 objects

  const orderList = document.getElementById('orderList'); //ul element

  const newListing = document.createElement('li');

  for (const order of recentOrders) {
    const { name, drink, time } = order;
    newListing.textContent = `${name} ordered ${drink} at ${time}`;
  }

  if (orders.length > 3) {
    orderList.removeChild(orderList.firstChild); //removes first tag under the ul body
  }
  orderList.appendChild(newListing); //add to the ul body
}
