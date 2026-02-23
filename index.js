let BASE_URL_API= "/api/v1"
let bodyParser=require("body-parser");
let PORT= process.env.PORT || 3000; 


const bodyParser = require("body-parser");
let express = require("express");
app.use(bodyParser.json());


const app = express();

app.use("/",express.static("./static"));

let contacts=[
  {
    name:"peter",
    phone:1235
  },{
    name:"jom",
    phone:2314
  }
];

app.get(BASE_URL_API+ "/contacts", (req,res)=>{
  res.send(JSON.stringify(contacts,null,2));

})
app.post(BASE_URL_API+ "/contacts", (req,res) => {
  let newContact= req.body;
  let jsonData= JSON.stringify(newContact,null,2);
  console.log(jsonData);
  contacts.push(newContact);
  res.sendStatus(201,"CREATED")
})

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
})
