use("orders")
db.orders.insertMany([
  {
    
    customer: "Rahul",
    product: "Laptop",
    category: "Electronics",
    price: 50000,
    quantity: 2,
    city: "Hyderabad"
  },
  {
  
    customer: "Priya",
    product: "Mobile",
    category: "Electronics",
    price: 20000,
    quantity: 3,
    city: "Chennai"
  },
  {
   
    customer: "Rahul",
    product: "Mouse",
    category: "Accessories",
    price: 500,
    quantity: 4,
    city: "Hyderabad"
  },
  {
    
    customer: "Arjun",
    product: "Keyboard",
    category: "Accessories",
    price: 1500,
    quantity: 2,
    city: "Bangalore"
  },
  {
   
    customer: "Priya",
    product: "Laptop",
    category: "Electronics",
    price: 50000,
    quantity: 1,
    city: "Chennai"
  },
  {
    
    customer: "Arjun",
    product: "Mobile",
    category: "Electronics",
    price: 20000,
    quantity: 2,
    city: "Bangalore"
  },
  {
    
    customer: "Rahul",
    product: "Keyboard",
    category: "Accessories",
    price: 1500,
    quantity: 3,
    city: "Hyderabad"
  },
  {
   
    customer: "Priya",
    product: "Mouse",
    category: "Accessories",
    price: 500,
    quantity: 5,
    city: "Chennai"
  }
]);
db.getCollectionNames()

// Display only orders where the city is Hyderabad.
db.orders.aggregate([
    {$match:{"city":"Hyderabad"}}
])

// Display customer, product and quantity only. Hide _id.

db.orders.aggregate([
    {$project:{"customer":1,"product":1,"quantity":1,_id:0}}
])

// Calculate totalAmount for every order using price × quantity.
db.orders.aggregate([
    {$project:{"totalAmount":{$multiply:["$price","$quantity"]}}}
])

// Find the total number of orders for each customer.

db.orders.aggregate([
    {$group: {
      _id:"$customer",
    "TotalOrders":{$sum:1} 
        
    }}
])

// Sort all orders by quantity in descending order.
db.orders.aggregate([
    {$sort:{"quantity":-1}}
])

// Display the top 3 highest-priced orders.

db.orders.aggregate([
    {$sort:{"price":-1}
},
{$limit:3}
])

// Find total sales amount for all orders.
db.orders.aggregate([
    {$group:{_id:null,
       "totalSales":{$sum:{$multiply:['$price',"$quantity"]}} 
    }}
      
])

// Find total sales amount for each customer.
db.orders.aggregate([
    {$group:{_id:"$customer",
        "totalSales":{$sum:{$multiply:["$price","$quantity"]}}
    }}
])

// Find total sales amount for each category and sort highest to lowest.
db.orders.aggregate([
    {$group:{_id:"$category",
        "totalSalesAmount":{$sum:{$multiply:["$price","$quantity"]}}
    }},
    {$sort:{"totalSalesAmount":-1}}
])