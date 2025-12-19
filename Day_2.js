const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let js = [
  { id: 1, name: "JavaScript", type: "Programming Language", year: 1995 },
  { id: 2, name: "TypeScript", type: "Programming Language", year: 2012 },
  { id: 3, name: "Node.js", type: "Runtime Environment", year: 2009 },
  { id: 4, name: "React", type: "Library", year: 2013 },
  { id: 5, name: "Angular", type: "Framework", year: 2010 }
];

app.get('/languages', (req, res) => {
  res.json({
    title: "Computer Languages",
    data: js
  });
});

app.get('/languages/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const data = js.find(item => item.id === id);

  if (!data) {
    return res.status(404).json({ message: "Item not found" });
  }
  res.json(data);
});

app.post('/languages', (req, res) => {
  const { name, type, year } = req.body;

  if (!name || !type || !year) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newItem = {
    id: js.length + 1,
    name,
    type,
    year
  };

  js.push(newItem);
  res.status(201).json({
    message: "New entry added",
    data: newItem
  });
});

app.delete('/languages/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = js.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  const deletedItem = js.splice(index, 1)[0];
  res.status(200).json({
    message: "Item deleted",
    data: deletedItem
  });
});

app.put('/languages/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const { name, type, year } = req.body;
  const index = js.findIndex(u => u.id === userId);

  // For PUT we expect all fields to be provided
  if (!name || !type || year === undefined) {
    return res.status(400).json({ message: "All fields are required" });
  }

  js[index] = {
    id: userId,
    name,
    type,
    year: year === "" ? null : parseInt(year)
  };

  res.status(200).json({
    message: "Item updated",
    data: js[index]
  });
});

/*app.delete('/languages/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = js.findIndex(item => item.id === id);


  const deletedItem = js.splice(index, 1);
  res.json({message: "Item deleted",
    data: deletedItem[0]
  });

});*/

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
