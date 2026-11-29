//aggregation means do some work in stages,$match , $project , $multiply ,$group ,$sum ,$sort ,$limit  == major aggregation functions 
// eg : tank - pipe model
use("Ecom")

db.getCollectionNames()

db.products.find()

// $match == approx equals to find 
db.products.aggregate([
    {$match: {
      "category":"Electronics"
    }}
])

// $project = show fields(show required fields) + total cost like that
db.products.aggregate([
    {$project: {
      "name":1,"brand":1,_id:0
    }}
])   // it returns required fields 

db.products.find()

db.products.aggregate([
    {$project: {
      "name":1,"category":1,"brand":1,_id:0,
      "actual cost after apply discount ":{$subtract:["$price","$discount"]}}
    }
])

// $group it groups by given condition like group by in sql

db.products.aggregate([
    {$group:{_id:"$category",
   "total price": {$sum:"$price"}
    }}  // assignment 
])


db.products.aggregate([
    {$match: {
    "category":"Electronics"
    },
},
{$project: {
  "name":1,"brand":1,_id:0,
  "actual cost after apply the discount":{$subtract:["$price","$discount"]}
}},

{$sort:{"actual cost after apply the discount":-1}},
{$limit:5}

])


