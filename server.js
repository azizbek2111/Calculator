const express = require("express");
const app = express();

app.use(express.json());

app.post("/calculate", (req, res) => {
  const { a, b, operation } = req.body;
  let result;

  switch (operation) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      result = b !== 0 ? a / b : "Nolga bo‘lish mumkin emas";
      break;
    default:
      result = "Noto‘g‘ri amal";
  }

  res.json({ result });
});

app.listen(2111, () => {
  console.log("Server 2111-portda ishlayapti");
});