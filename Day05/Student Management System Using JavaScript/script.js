const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
];

// 1. Display all student records
students.forEach((e) => {
  console.log(
    `Id - ${e.id}, Name - ${e.name}, Email - ${e.email}, Course - ${e.course}, Marks - ${e.marks}, City - ${e.city}, Is Active - ${e.isActive}`,
  );
});

// 2. Display only the name, email and course of each student using the map() method.
const studentDetails = students.map((e) => {
  return {
    name: e.name,
    email: e.email,
    course: e.course,
  };
});
studentDetails.forEach((e) => console.log(e));

// 3. Display all students enrolled in the MERN Stack course using the filter() method.
students
  .filter((e) => {
    if (e.course === "MERN Stack") {
      return e;
    }
  })
  .forEach((e) => console.log(e));

//4. Display all students who have scored more than 75 marks using the filter() method
students
  .filter((e) => {
    if (e.marks > 75) {
      return e;
    }
  })
  .forEach((e) => console.log(e));

// 5. Find the student whose ID is 3 using the find() method.
let student = students.find((e) => e.id == 3);
console.log(student);

// 6. Sort students by their marks in descending order using the sort() method.
students.sort((a, b) => b.marks - a.marks).forEach((e) => console.log(e));

// 7. Display the names of all students in uppercase using the map() method.
students.map((e) => e.name.toUpperCase()).forEach((e) => console.log(e));
