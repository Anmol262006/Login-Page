const mongoose = require("mongoose");
const config = require("config");
const dbgr = require("debug")("development:mongoose");
dbgr.enabled = true;

mongoose.connect(`${config.get("MONGODB_URI")}/bag-shop`, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    
    dbgr("connection successful");
}).catch((err) => {
    
    dbgr(err);
});

module.exports = mongoose.connection ; 