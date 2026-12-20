const server = require("./server");

const port = process.env.PORT || 3000;

server.listen(port, () => {
  console.log(`Calculator app is running on port ${port}`);
});