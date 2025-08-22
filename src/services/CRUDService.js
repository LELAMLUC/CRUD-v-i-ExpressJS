import bcrypt from "bcryptjs";            // để hash password
import db from "../models/index.js";      // import database (sequelize models)
import { where } from "sequelize";        // có thể dùng sau khi query

const salt = bcrypt.genSaltSync(10);      // số vòng để tạo salt

// Hàm tạo user mới
let createNewUser = async (data) => {
  return new Promise(async (resolve, reject) => {
    try {
      let hashPasswordFromBcrypt = await hashUserPassword(data.password);

      await db.User.create({
        email: data.email,
        password: hashPasswordFromBcrypt,
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        phoneNumber: data.phoneNumber,
        gender: data.gender === "1" ? true : false,
        roleId: data.roleId,
      });

      resolve("✅ Create a new user successfully");
    } catch (e) {
      reject(e);
    }
  });
};

// Hàm hash password (Promise style)
let hashUserPassword = (password) => {
  return new Promise(async (resolve, reject) => {
    try {
      let hashPassword = await bcrypt.hashSync(password, salt);
      resolve(hashPassword);
    } catch (e) {
      reject(e);
    }
  });
};

// Hàm lấy tất cả user (findAll)
let getAllUser = () => {
  return new Promise(async (resolve, reject) => {
    try {
      let users = await db.User.findAll({
        raw: true, // lấy dữ liệu gốc (plain object)
      });
      resolve(users);
    } catch (e) {
      reject(e);
    }
  });
};

let getUserInfoById = (userId) => {
  return new Promise(async (resolve, reject) => {
    try {
      let user = await db.User.findOne({
        where: { id: userId }, // query theo id
        raw: true
      });

      if (user) {
        resolve(user);   // trả về user nếu có
      } else {
        resolve([]);     // trả về mảng rỗng nếu không tìm thấy
      }
    } catch (e) {
      reject(e);
    }
  });
};

let updateUser = (data) => {
  return new Promise(async (resolve, reject) => {
    try {
      let user = await db.User.findOne({
        where: { id: data.id },   // tìm user theo id
      });

      if (user) {
        user.firstName = data.firstName;
        user.lastName = data.lastName;
        user.address = data.address;

        await user.save();   // lưu thay đổi vào DB

        // Lấy lại danh sách user sau khi update
        let allUsers = await db.User.findAll({ raw: true });
        resolve(allUsers);
      } else {
        resolve();  // không tìm thấy user
      }
    } catch (e) {
      reject(e);
    }
  });
};
export default {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
};