const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
      <h1>🚀 Young DevOps Project Live Aahe!</h1>
      <p>GitHub Actions + Docker + AWS EC2 Pipeline Yashasvi Zali.</p>
    </div>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});