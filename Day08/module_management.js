const db = require("./main");

async function getAllModules() {
  try {
    const [rows] = await db.execute("SELECT * FROM modules");
    return rows;
  } catch (error) {
    console.log("ERROR:", error);
    throw error;
  }
}

async function getModuleById(moduleId) {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM modules WHERE module_id = ?",
      [moduleId],
    );
    return rows[0] || null;
  } catch (error) {
    console.log("ERROR:", error);
    throw error;
  }
}

async function getModulesByCourse(courseId) {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM modules WHERE course_id = ?",
      [courseId],
    );
    return rows;
  } catch (error) {
    console.log("ERROR:", error);
    throw error;
  }
}

async function createModule(courseId, moduleName, description, plannedHours) {
  try {
    const [result] = await db.execute(
      "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)",
      [courseId, moduleName, description, plannedHours],
    );
    return result.insertId;
  } catch (error) {
    console.log("ERROR:", error);
    throw error;
  }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
  try {
    const [result] = await db.execute(
      "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?",
      [moduleName, description, plannedHours, moduleId],
    );
    return result.affectedRows;
  } catch (error) {
    console.log("ERROR:", error);
    throw error;
  }
}

async function updateModuleStatus(moduleId, status) {
  try {
    const [result] = await db.execute(
      "UPDATE modules SET status = ? WHERE module_id = ?",
      [status, moduleId],
    );
    return result.affectedRows;
  } catch (error) {
    console.log("ERROR:", error);
    throw error;
  }
}

async function deleteModule(moduleId) {
  try {
    const [result] = await db.execute(
      "DELETE FROM modules WHERE module_id = ?",
      [moduleId],
    );
    return result.affectedRows;
  } catch (error) {
    console.log("ERROR:", error);
    throw error;
  }
}

async function main() {
  try {
    console.log("1. What are all the modules?");
    const allModules = await getAllModules();
    console.log("Result:", allModules);

    console.log("2. What is the module with ID 1?");
    const module = await getModuleById(1);
    console.log("Result:", module);

    console.log("3. What modules belong to course ID 1?");
    const courseModules = await getModulesByCourse(1);
    console.log("Result:", courseModules);

    console.log("4. What is the ID of the newly created module?");
    const newModuleId = await createModule(
      1,
      "Introduction to Programming",
      "Programming fundamentals and basic problem solving",
      20,
    );
    console.log("Result:", newModuleId);

    console.log("5. How many rows were affected by updating the module?");
    const updatedRows = await updateModule(
      newModuleId,
      "Programming Fundamentals",
      "Programming basics, syntax, and problem solving",
      24,
    );
    console.log("Result:", updatedRows);

    console.log("6. How many rows were affected by updating module status?");
    const statusUpdatedRows = await updateModuleStatus(newModuleId, "active");
    console.log("Result:", statusUpdatedRows);

    console.log("7. How many rows were affected by deleting the module?");
    const deletedRows = await deleteModule(newModuleId);
    console.log("Result:", deletedRows);
  } catch (error) {
    console.log("ERROR:", error);
  } finally {
    await db.end();
  }
}
main();
