import express from "express"; // cú pháp ES6

let configViewEngine = (app) => {
  // Thiết lập thư mục public chứa file tĩnh (CSS, JS, images, ...)
  app.use(express.static("./src/public"));

  // Thiết lập view engine là ejs
  app.set("view engine", "ejs");

  // Chỉ định thư mục chứa các file view
  app.set("views", "./src/views");
};

module.exports = configViewEngine; // xuất hàm ra ngoài
