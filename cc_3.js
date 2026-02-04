console .log("Customer Tracker Loaded");
let customers=[
    {
        name: "John Lennon",
        email: "johnlennon@gmail.com",
        purchases: ["Guitar", "Microphone", "Pizza"]
    },
    {
        name: "Paul McCartney",
        email: "paulmccartney@gmail.com",
        purchases: ["Bass", "Piano", "Cupcake"]
    },
    {
        name: "George Harrison",
        email: "georgeharrison@gmail.com",
        purchases: ["Guitar", "Sitar", "Cookies"]
    },

];
customers.push({
    name: "Ringo Starr",
    email: "ringostarr@gmail.com",
    purchases: ["Drums", "Tambourine", "Brownie"]
});

customers.shift();

customers.forEach(function(customer){
    console.log("Name: " + customer.name);
    console.log("Email: " + customer.email);
    console.log("Purchases: " + customer.purchases.join(", "));
    console.log("-----");
});