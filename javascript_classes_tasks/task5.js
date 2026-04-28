"use strict";
function isValidGrade(grade) {
  return (
    typeof grade === "number" &&
    Number.isFinite(grade) &&
    grade >= 0 &&
    grade <= 100
  );
}

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  constructor(name, age) {
    super(name, age);
    this.grades = [];
  }

  addGrade(grade) {
    if (!isValidGrade(grade)) {
      throw new Error("grade must be a number between 0 - 100");
    }

    this.grades.push(grade);
  }

  getAverage() {
    return this.grades.reduce((sum, curr) => sum + curr) / this.grades.length;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
    this.students = [];
  }

  assignGrade(student, grade) {
    if (!(student instanceof Student)) {
      throw new Error("student must be an instance of Student");
    }
    if (!this.students.includes(student)) {
      throw new Error("Teacher doesn't teach this student");
    }
    student.addGrade(grade);
  }
}

const student1 = new Student("Bob", 12);
const student2 = new Student("Rob", 13);
const teacher = new Teacher("Mark", 40, "Math");

teacher.students.push(student1);

teacher.assignGrade(student1, 60);
teacher.assignGrade(student1, 30);
console.log(student1.getAverage());

teacher.assignGrade(student2, 77);
