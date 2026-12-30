const mongoose = require("mongoose")


function connectToDB() {
  mongoose.connect(process.env.MONGO_URL)
  .then(()=> {
    console.log("Server is connected to DB successfully")
  })
  .catch(err => {
    console.log("Error on connecting db", err.message);
    process.exit(1)
  })
}

module.exports = connectToDB

