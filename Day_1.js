const express = require('express');
const app = express();
const port = 3000; 

const js=[{
    name:"JavaScript",
    type:"Programming Language",
    year:1995
},
{
    name:"TypeScript",
    type:"Programming Language",
    year:2012

},
{
    name:"Node.js",
    type:"Runtime Environment",
    year:2009   
},
{
    name:"React",
    type:"Library",
    year:2013   
},
{
    name:"Angular",
    type:"Framework",
    year:2010
}];


app.get('/', (req, res) => {
  res.json({Title:"Computer Languages",js});
});

/*app.get('/', (req, res) => {
  res.send(`http://localhost:${port}`);
});*/

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});