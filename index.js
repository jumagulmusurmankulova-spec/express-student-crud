const express = require("express");//server yaratish
const app = express();//bizni server

app.use(express.json());//Json ma'lumotlarini o'qish uchun
//studentlar saqlanadigan joy hammasini ovolamiz
let students = [
  {
    id: 1,
    fullName: "Ali Karimov",
    course: 2,
    isActive: true
  },
  {
    id: 2,
    fullName: "Hasan Aliyev",
    course: 1,
    isActive: true
  },
  {
    id: 3,
    fullName: "Madina Rasulova",
    course: 3,
    isActive: false
  }
];

let currentId = 4;//id sanidi
app.get("/students", (req, res) => {
  res.json(students);
});

//idni olish
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json(student);
});

//student yaratish
app.post("/students", (req, res) => {
  const { fullName, course, isActive } = req.body;
//yangi student obyekt yaratadi
  const newStudent = {
    id: currentId++,
    fullName,
    course,
    isActive
  };

  students.push(newStudent);//array ichiga qoshildi
  res.status(201).json(newStudent);
});

// UPDATE student qilish
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { fullName, course, isActive } = req.body;//yangi qiymatlar olish

  student.fullName = fullName ?? student.fullName;
  student.course = course ?? student.course;
  student.isActive = isActive ?? student.isActive;

  res.json(student);
});

//  student ochirish
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }
//topilmasa error bolib splice orqali ochiriladi
  students.splice(index, 1);
  res.json({ message: "Student deleted" });
});

app.listen(3000, () => {
  console.log("Server 3000 portda ishlayabdi");
});

