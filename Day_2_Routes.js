const express = require('express');
const app = express();
const router = express.Router();

function auth(req, res, next) {
  const isAuthenticated = false; // Replace with real authentication logic
    if (!isAuthenticated) {
        return res.status(401).send('Unauthorized');
    }  
    next();
}  

function getuser(req,res) {
    console.log("User data accessed");
    res.send("User data accessed");

}

router.get('/get',auth,getuser);
app.use('/', router);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
