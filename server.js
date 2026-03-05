const express = require("express");
const app = express();

const userRouter = require("./router/UserRouter");
const roleRouter = require("./router/RoleRouter");

const port = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/roles", roleRouter);


app.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${port}`);
});