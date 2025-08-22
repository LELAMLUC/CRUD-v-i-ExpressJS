import db from '../models/index'; // import database
import CRUDService from '../services/CRUDService'; // import service

// Hàm getHomePage
let getHomePage = async (req, res) => {
  try {
    let data = await db.User.findAll(); // lấy dữ liệu từ models/index
    console.log('..................');
    console.log(data);
    console.log('..................');
    return res.render('homepage.ejs', {
      data: JSON.stringify(data), // trả dữ liệu data về view
    });
  } catch (e) {
    console.log(e);
  }
};

// Hàm getAboutPage
let getAboutPage = (req, res) => {
  return res.render('test/about.ejs');
};

// Hàm CRUD (render form CRUD)
let getCRUD = (req, res) => {
  return res.render('crud.ejs');
};

// Hàm lấy toàn bộ user (FindAll)
let getFindAllCrud = async (req, res) => {
  let data = await CRUDService.getAllUser();

  return res.render('users/findAllUser.ejs', {
    datalist: data, // truyền dữ liệu ra view
  });
};

// Hàm post CRUD (thêm user mới)
let postCRUD = async (req, res) => {
  let message = await CRUDService.createNewUser(req.body); // gọi service
  console.log(message);
  return res.send('Post crud to server');
};

// Hàm lấy dữ liệu để edit
let getEditCRUD = async (req, res) => {
  let userId = req.query.id;
  if (userId) {
    let userData = await CRUDService.getUserInfoById(userId);
    return res.render('users/editUser.ejs', {
      data: userData,
    });
  } else {
    return res.send('Không lấy được id');
  }
};

// Hàm update user (put CRUD)
let putCRUD = async (req, res) => {
  let data = req.body;
  let data1 = await CRUDService.updateUser(data); // update rồi hiển thị lại danh sách user

  return res.render('users/findAllUser.ejs', {
    datalist: data1,
  });
};

// Hàm delete user
let deleteCRUD = async (req, res) => {
  let id = req.query.id; // ví dụ: /delete-user?id=1
  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send('Deleted!');
  } else {
    return res.send('Not find user');
  }
};

// Export ra object
module.exports = {
  getHomePage: getHomePage,
  getAboutPage: getAboutPage,
  getCRUD: getCRUD,
  postCRUD: postCRUD,
  getFindAllCrud: getFindAllCrud,
  getEditCRUD: getEditCRUD,
  putCRUD: putCRUD,
  deleteCRUD: deleteCRUD,
};
