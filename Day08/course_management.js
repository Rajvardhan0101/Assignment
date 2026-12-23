const db = require("./main");

async function getAllCourses() {
  try {
    const sql = "SELECT * FROM courses";
    const [result] = await db.execute(sql);
    return result;
  } catch (error) {
    console.log("Error :", error);
  }
}

async function getCourseById(course_id) {
  try {
    const sql = "SELECT * FROM courses WHERE course_id = ?";
    const [row] = await db.execute(sql, [course_id]);
    return row[0] || null;
  } catch (error) {
    console.log("Error :", error);
  }
}
async function createCourse(
  courseName,
  description,
  startDate,
  endDate,
  totalPlannedHours,
) {
  try {
    const sql =
      "INSERT INTO courses(course_name, description, start_date,end_date, total_Planned_Hours) values(?,?,?,?,?)";
    const [rowsAffected] = await db.execute(sql, [
      courseName,
      description,
      startDate,
      endDate,
      totalPlannedHours,
    ]);

    return rowsAffected.insertId;
  } catch (error) {
    console.log("Error :", error);
  }
}
async function updateCourse(
  course_id,
  course_name,
  description,
  start_date,
  end_date,
  total_Planned_Hours,
) {
  try {
    const sql = `
      UPDATE courses
      SET course_name = ?,
          description = ?,
          start_Date = ?,
          end_Date = ?,
          total_Planned_Hours = ?
      WHERE course_id = ?
    `;

    const [result] = await db.execute(sql, [
      course_name,
      description,
      start_date,
      end_date,
      total_Planned_Hours,
      course_id,
    ]);

    return result.affectedRows;
  } catch (error) {
    console.log("Error:", error);
    throw error;
  }
}
async function deleteCourse(course_id) {
  try {
    const sql = "DELETE FROM courses WHERE course_id = ?";
    const [result] = await db.execute(sql, [course_id]);
    return result.affectedRows;
  } catch (error) {
    console.log("Error:", error);
    throw error;
  }
}
async function getCoursesByStatus(status) {
  try {
    const sql = "SELECT * FROM courses WHERE status = ?";
    const [result] = await db.execute(sql, [status]);
    return result;
  } catch (error) {
    console.log("Error:", error);
    throw error;
  }
}

async function main() {
  try {
    // 1. Get all courses
    const result1 = await getAllCourses();
    console.log(result1);
    // 2.Get course by id
    const result2 = await getCourseById(1);
    console.log(result2);
    //  3.Create course
    const result3 = await createCourse(
      "OOP",
      "Object oriented programming",
      "2027-01-01",
      "2027-02-01",
      100.0,
    );
    console.log(result3);
    //4. Update course
    const result4 = await updateCourse(
      "5",
      "Data Structures and Algorithms",
      "Problem solving and placement preparation using DSA",
      "2027-01-10",
      "2027-03-10",
      150.0,
    );
    console.log(result4);
    //5.Update course status
    const result5 = await updateCourse(
      "5",
      "Data Structures and Algorithms",
      "Problem solving and placement preparation using DSA",
      "2027-01-10",
      "2027-03-10",
      150.0,
    );
    console.log(result5);
    // 6. Delete course
    const result6 = await deleteCourse(5);
    console.log(result6);
    // 7. Get course by status
    const result7 = await getCoursesByStatus("completed");
    console.log(result7);
  } catch (error) {
    console.log("ERROR :", error);
  } finally {
    db.end();
  }
}
main();
