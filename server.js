require("dotenv").config();
const app = require("./app");
const sequelize = require("./config/db.config");
const { Server } = require("socket.io");
const http = require("http");
const notificationController = require("./controllers/Notification/Notification");
const server = http.createServer(app);

const initServer = async () => {
  // Start server
  server.listen(process.env.PORT, () => {
    console.log("Server is running at port " + process.env.PORT || 8000);
  });

  // Check DB connection
  try {
    await sequelize.authenticate();
    console.log("Database connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }

  try {
    //Uncomment for resetting the DB in dev environment
    // await sequelize.sync({ force: true });
    // await sequelize.sync({ alter: true });
  } catch (error) {
    console.error("Error with syncing database:", error);
  }
};

initServer();

//  Socket io integration
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  socket.on("sendAdminNotification", ({ firstName, lastName, type }) => {
    const message = `${firstName} ${lastName} send ${type}`;
    io.emit("getAdminNotification", {
      message,
      type,
    });
    notificationController.createAdminNotification({
      message,
      type,
    });
  });
  socket.on("sendAttendanceNotification", ({ type, userId, status }) => {
    const notificationData = {
      read: false,
      message: `Admin ${status} your ${type}`,
    };
    io.emit(`getAttendanceNotification_${userId}`, {
      notificationData,
      type,
    });
    notificationController.createEmployeeNotification({
      notificationData,
      userId,
    });
  });
  socket.on("disconnect", () => {
    console.log(`${socket?.id}: User Disconnected`);
  });
});
