# MongoDB-Aggregation-Framework
MongoDB Orders Management & Aggregation
📌 Project Overview
This project demonstrates MongoDB CRUD operations and Aggregation Pipeline concepts using an orders collection.

It includes sample order data and various aggregation queries to analyze sales, customers, products, categories, and order quantities.

🛠️ Technologies Used
MongoDB
MongoDB Shell (mongosh)
Aggregation Pipeline
📂 Database and Collection
Database Name: orders
Collection Name: orders


javascript
use("orders")
📥 Insert Sample Data
Insert 8 sample order documents into the orders collection.


javascript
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
🔍 MongoDB Aggregation Queries
1. Display All Collection Names

javascript
db.getCollectionNames()
2. Display Orders from Hyderabad
Uses $match to filter orders where the city is Hyderabad.


javascript
db.orders.aggregate([
  { $match: { city: "Hyderabad" } }
])
3. Display Customer, Product and Quantity Only
Uses $project to select specific fields and hide _id.


javascript
db.orders.aggregate([
  {
    $project: {
      customer: 1,
      product: 1,
      quantity: 1,
      _id: 0
    }
  }
])
4. Calculate Total Amount for Every Order
Uses $multiply to calculate price × quantity.


javascript
db.orders.aggregate([
  {
    $project: {
      totalAmount: {
        $multiply: ["$price", "$quantity"]
      }
    }
  }
])
5. Find Total Number of Orders for Each Customer
Uses $group and $sum to count orders customer-wise.


javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$customer",
      TotalOrders: { $sum: 1 }
    }
  }
])
6. Sort Orders by Quantity in Descending Order
Uses $sort with -1 for descending order.


javascript
db.orders.aggregate([
  { $sort: { quantity: -1 } }
])
7. Display Top 3 Highest-Priced Orders
Uses $sort and $limit to retrieve the three highest-priced orders.


javascript
db.orders.aggregate([
  { $sort: { price: -1 } },
  { $limit: 3 }
])
8. Find Total Sales Amount for All Orders
Uses $group, $sum, and $multiply to calculate total sales.


javascript
db.orders.aggregate([
  {
    $group: {
      _id: null,
      totalSales: {
        $sum: {
          $multiply: ["$price", "$quantity"]
        }
      }
    }
  }
])
9. Find Total Sales Amount for Each Customer
Groups orders by customer and calculates their total sales.


javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$customer",
      totalSales: {
        $sum: {
          $multiply: ["$price", "$quantity"]
        }
      }
    }
  }
])
10. Find Total Sales Amount for Each Category
Groups orders by category and sorts total sales from highest to lowest.


javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$category",
      totalSalesAmount: {
        $sum: {
          $multiply: ["$price", "$quantity"]
        }
      }
    }
  },
  {
    $sort: { totalSalesAmount: -1 }
  }
])
📊 Aggregation Concepts Covered

Operator	Description
$match	Filters documents based on conditions
$project	Selects or excludes fields
$multiply	Multiplies numeric values
$group	Groups documents based on a field
$sum	Calculates sum or count
$sort	Sorts documents
$limit	Limits the number of documents
📈 Expected Results Summary
Based on the inserted sample data:


Customer	Total Orders	Total Sales
Rahul	3	₹105,500
Priya	3	₹112,500
Arjun	2	₹43,000
Total Sales Amount: ₹261,000

Category-wise Sales

Category	Total Sales
Electronics	₹240,000
Accessories	₹21,000
🎯 Learning Outcomes
By completing this project, you will learn:

How to create and use a MongoDB database.
How to insert multiple documents using insertMany().
How to retrieve collection names.
How to filter documents using $match.
How to select fields using $project.
How to perform calculations using $multiply.
How to group documents using $group.
How to calculate totals using $sum.
How to sort documents using $sort.
How to limit results using $limit.
How to perform customer-wise and category-wise sales analysis.

👨‍💻 Author : Yanala Sri Vinay Sai Manikanta

MongoDB Aggregation Practice Project

⭐ If you find this project useful, feel free to star the repository!
