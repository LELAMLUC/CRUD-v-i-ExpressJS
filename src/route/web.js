import express from "express";
import homeController from "../controller/homeController.js";

let router = express.Router(); // khởi tạo Router

let initWebRoutes = (app) => {
  // Cách 1: test nhanh
  router.get("/", (req, res) => {
    return res.send("Nguyễn Hữu Trung");
  });

  // Cách 2: gọi hàm trong controller
  router.get("/home", homeController.getHomePage);       // trang chủ
  router.get("/about", homeController.getAboutPage);     // trang about
  router.get("/crud", homeController.getCRUD);           // lấy form CRUD
  router.post("/post-crud", homeController.postCRUD);    // post CRUD
  router.get("/get-crud", homeController.getFindAllCRUD);// lấy danh sách
  router.get("/edit-crud", homeController.getEditCRUD);  // lấy form edit
  router.post("/put-crud", homeController.putCRUD);      // update CRUD
  router.get("/delete-crud", homeController.deleteCRUD); // xóa CRUD

  return app.use("/", router); // mount route
};

export default initWebRoutes;
