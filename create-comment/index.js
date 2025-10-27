const express = require('express');
const app = express();
const commentRouter = require('./routes/comment');

app.use(express.json()); 
app.use('/comments', commentRouter); 

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Create-comment service corriendo en http://localhost:${PORT}`);
});