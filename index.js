//const cool = require("cool-ascii-faces");
let express = require("express");

let BASE_URL_API="/api/v1";

const app = express();

app.use("/faces", express.static("./static"));

let contacts= [
  {
    name: "peter", 
    phone:123456
  },{
    name: "John",
    phone:23455
  }
];


app.get(BASE_URL_API + " /contacts ", (req,res) => {
  let jsonData=res.send(JSON.stringify(contacts,null,2));
  console.log("JSON DATA : "$(jsonData))
  res.send(jsonData)
})
app.post(BASE_URL_API+ "/contacts" )
/*app.get("/faces", (req, res) => {
  res.send(`
    <html>
      <body>
        <h1>${cool()}</h1>
      </body>
    </html>
  `);
});
*/
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});