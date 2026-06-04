const express = require('express');
const app = express();
const cors = require('cors')
const port = process.env.PORT || 8000;


// middleware
app.use(cors());
app.use(express.json());


app.get('/', (req, res) =>{
    res.send("hello world!")
})

const users = [
  {
    id: 1,
    name: "Sadia Islam",
    email: "sadia@example.com",
    age: 22,
    role: "Admin"
  },
  {
    id: 2,
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    age: 25,
    role: "User"
  },
  {
    id: 3,
    name: "Karim Hasan",
    email: "karim@example.com",
    age: 28,
    role: "Moderator"
  },
  {
    id: 4,
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    age: 21,
    role: "User"
  },
  {
    id: 5,
    name: "Tanvir Hossain",
    email: "tanvir@example.com",
    age: 30,
    role: "Admin"
  }
];


app.get('/users', (req, res) =>{
    res.send(users)
})

app.post('/users', (req, res) =>{
  console.log('data in the request', req.body);

  const newUser = req.body;
  newUser.id = users.length + 1;
  users.push(newUser);
  res.send({success: true, data: newUser, message: 'user added SuccessFully'})
})

app.get('/products', (req, res) => {
    res.send("apple")
})

app.get('/username', (req, res) =>{
    res.send("eva")
})

app.listen(port, () =>{
    console.log(`Example app listening on port ${port}`)
})