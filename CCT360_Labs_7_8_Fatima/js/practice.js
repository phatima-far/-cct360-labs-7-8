// Part A: JavaScript warm-up tasks.
const results = document.querySelector("#results");

// This helper adds a line to the results list.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Use const, let, and a template string.
const studentName = "Fatima";
const city = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${studentName} from ${city}. Visits: ${visits}.`);

// Task 2: Use a function with if statements.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Use an array and a for...of loop.
const places = ["Library", "Student Centre", "Campus Cafe", "Bookstore", "Gym"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}

// Task 4: Use an array of objects and a loop.
const orders = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Cookie", category: "Snacks", price: 2 },
  { title: "Sandwich", category: "Meals", price: 7 },
  { title: "Tea", category: "Drinks", price: 3 }
];
for (const order of orders) {
  show(`${order.title}: $${order.price}`);
}

// Task 5: Add the prices in an array of objects.
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}
show(`Total price: $${totalPrice(orders)}`);
