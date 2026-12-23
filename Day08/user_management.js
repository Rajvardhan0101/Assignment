const db = require("./main");

async function getAllUsers() {
  try {
    const [rows] = await db.execute("SELECT * FROM users");
    return rows;
  } catch (error) {
    console.log("ERROR :", error);
  }
}
async function getUserById(userId) {
  try {
    const sql = "SELECT * FROM users WHERE user_id = ?";
    const [rows] = await db.execute(sql, [userId]);
    return rows[0] || null;
  } catch (error) {
    console.log("ERROR :", error);
  }
}
async function getUserByEmail(email) {
  try {
    const sql = "SELECT * FROM users WHERE email = ?";
    const [row] = await db.execute(sql, [email]);
    return row || null;
  } catch (error) {
    console.log("ERROR :", error);
  }
}
async function createUser(name, email, password, phone, designation, role) {
  try {
    const sql =
      "INSERT INTO users(name,email,password,phone,designation,role) VALUES(?,?,?,?,?,?)";
    const [rowsAffected] = await db.execute(sql, [
      name,
      email,
      password,
      phone,
      designation,
      role,
    ]);
    return rowsAffected.insertId;
  } catch (error) {
    console.log("ERROR :", error);
  }
}
async function updateUser(user_id, phone) {
  try {
    const sql = "UPDATE users SET phone = ? WHERE user_id = ?";
    const [rowsAffected] = await db.execute(sql, [phone, user_id]);
    return rowsAffected.affectedRows;
  } catch (error) {
    console.log("ERROR :", error);
  }
}
async function updateUserStatus(user_id, status) {
  try {
    const sql = "UPDATE users SET status = ? WHERE user_id = ?";
    const [rowsAffected] = await db.execute(sql, [status, user_id]);
    return rowsAffected.affectedRows;
  } catch (error) {
    console.log("ERROR :", error);
  }
}
async function deleteUser(user_id) {
  try {
    const sql = "DELETE FROM users WHERE user_id = ?";
    const [rowsAffected] = await db.execute(sql, [user_id]);
    return rowsAffected.affectedRows;
  } catch (error) {
    console.log("ERROR :", error);
  }
}

async function main() {
  try {
    // 1.Get all Users
    // const result = await getAllUsers();
    // console.log(result);
    // 2.Get user by user_id
    // const result = await getUserById(10000);
    // console.log(result);
    // 3.Get user by email
    // const result = await getUserByEmail("amit@example.com");
    // console.log(result);
    // 4. Create a user
    //     const result = await createUser(
    //       "Raj",
    //       "raj@gmail.com",
    //       "R123",
    //       "9975275604",
    //       "CEO",
    //       "Admin",
    //     );
    //     console.log(result);
    //   } catch (error) {
    //     console.log("Error :", error);
    // 5. Update user
    // const result = await updateUser(9, "9900275604");
    // console.log(result);
    // 6.Update user status
    // const result = await updateUserStatus(9, "Active");
    // console.log(result);
    // 7. Delete user
    // const result = await deleteUser(9);
    // console.log(result);
  } finally {
    db.end();
  }
}
main();
