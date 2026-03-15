 const { MongoClient ,ObjectId}= require("mongodb")
 const url="mongodb://localhost:27017"
 const client= new MongoClient( url)
 const dbname="userinfo"

 async function adduser() {
    try{ 
 await client.connect()
 console.log("connected Succefully")
 const db= client.db(dbname)
 const users= db.collection("users")
 const result=  await users.insertOne({
    name:"menna",
    age:22,
    city:"cairo"
 })
    console.log("id of new person",result.insertedId )
   await addoneuser (users)
   await addmanyuser (users)
   await countuseron (users)
     
     await count3user (users)
    await finduser (users,"69b6ea4521a047f434efe30b")
     await  countuserdoc (users)
await updateoneuser (users,"69b6ea4521a047f434efe30b")
 await updatemanyuser (users )
 await Deleteoneuser (users,"69b6ea4521a047f434efe30b" )
await  Deletealluser (users )
 }
 catch(error){
    console.log(error)
 }
}

  adduser()


  /////////////////////////////////////////////
 async function  addoneuser (users) {
    const result = await users.insertOne({
    name:"mai",
    age:29,
    city:"Alexandria"
 })
 console.log("id of new person",result.insertedId)
 }
 /////////////////////////////
async function  addmanyuser (users) {
    const result = await users.insertMany([  
{ name: "Mai", age: 29, city: "Alexandria" },
 { name: "Sara", age: 27, city: "Cairo" },
    { name: "Omar", age: 27, city: "Giza" },
    { name: "Laila", age: 27, city: "Alexandria" },
    { name: "Youssef", age: 27, city: "Cairo" },
    { name: "Nour", age: 27, city: "Giza" },
    { name: "Hana", age: 30, city: "Alexandria" },
    { name: "Ali", age: 28, city: "Cairo" },
    { name: "Mona", age: 25, city: "Giza" },
    { name: "Khaled", age: 32, city: "Alexandria" },

])
 console.log("number of new users",result.insertedCount )
 }
 //////////////////////////////////
 async function  countuseron (users) {
    const result = await users.find({age:27} ).toArray()
 console.log("  matched users are:",result  )
 }
 ///////////////////////////
 async function  count3user (users) {
    const result = await users.find({age:27}).limit(3).toArray()
 console.log(" matched is:",result )
 }
 ////////////////////////////
async function  finduser (users,id) {
    const result = await users.findOne({_id: new ObjectId(id)}) 
    if(result)
 console.log("founded  :",result )
    else
         console.log(" no founded  " )}
///////////////////////////////////////////
 async function  countuserdoc (users) {
    const result = await users.countDocuments({age:27})
 console.log("number of matched is:",result  )
 }
 ////////////////////////////
 async function  updateoneuser (users,id) {
    const result = await users.updateOne( {_id: new ObjectId(id)},
    { $set:{name:"Goda"} ,
    $inc:{age:100}
})
 console.log("updated:",result.modifiedCount  )
  
  }
  ////////////////////////////////////////////
  async function  updatemanyuser (users ) {
    const result = await users.updateMany( { },
    {  
    $inc:{age:5}
})
 console.log("updated:",result.modifiedCount  )
  
  }

  /////////////////////////
  async function  Deleteoneuser (users,id ) {
    const result = await users.deleteOne( { _id: new ObjectId(id)} )
 console.log("  number of deleted users is  :",result.deletedCount  )
  
  }
  ////////////////////////////////
   async function  Deletealluser (users ) {
    const result = await users.deleteMany( {age: 32} )
 console.log("  number of deleted users is  :",result.deletedCount  )
  
  }
  //   node app.js