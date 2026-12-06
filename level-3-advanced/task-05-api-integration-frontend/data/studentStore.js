const ALLOWED_COURSES = [
  'B.Tech Computer Science',
  'Bachelor of Computer Applications (BCA)',
  'B.Sc Information Technology',
  'Master of Computer Applications (MCA)',
  'Full Stack Web Development',
  'Data Science & AI'
];

// Temporary in-memory student records store.
// All changes reset when the Node.js server restarts.
let nextId = 3;

const students = [
  {
    id: 1,
    fullName: 'Chandini Sharma',
    email: 'chandini.sharma@example.com',
    phone: '9876543210',
    college: 'National Institute of Technology',
    course: 'Full Stack Web Development',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 2,
    fullName: 'Aarav Patel',
    email: 'aarav.patel@example.edu',
    phone: '9123456789',
    college: 'IIIT Hyderabad',
    course: 'Data Science & AI',
    createdAt: '2026-12-02T10:30:00.000Z',
    updatedAt: '2026-12-02T10:30:00.000Z'
  }
];

function getAllStudents({ search = '', course = '' } = {}) {
  const searchTerm = search.trim().toLowerCase();
  const courseFilter = course.trim();

  return students.filter((student) => {
    const matchesSearch =
      !searchTerm ||
      student.fullName.toLowerCase().includes(searchTerm) ||
      student.email.toLowerCase().includes(searchTerm);

    const matchesCourse = !courseFilter || student.course === courseFilter;

    return matchesSearch && matchesCourse;
  });
}

function getStudentById(id) {
  return students.find((student) => student.id === id) || null;
}

function findStudentByEmail(email, excludeId = null) {
  const normalized = email.trim().toLowerCase();
  return (
    students.find(
      (student) => student.email.toLowerCase() === normalized && student.id !== excludeId
    ) || null
  );
}

function createStudent({ fullName, email, phone, college, course }) {
  const now = new Date().toISOString();
  const newStudent = {
    id: nextId,
    fullName,
    email,
    phone,
    college,
    course,
    createdAt: now,
    updatedAt: now
  };
  nextId += 1;
  students.push(newStudent);
  return newStudent;
}

function updateStudent(id, { fullName, email, phone, college, course }) {
  const index = students.findIndex((student) => student.id === id);
  if (index === -1) return null;

  const updated = {
    ...students[index],
    fullName,
    email,
    phone,
    college,
    course,
    updatedAt: new Date().toISOString()
  };

  students[index] = updated;
  return updated;
}

function deleteStudent(id) {
  const index = students.findIndex((student) => student.id === id);
  if (index === -1) return null;

  const [removed] = students.splice(index, 1);
  return removed;
}

module.exports = {
  ALLOWED_COURSES,
  getAllStudents,
  getStudentById,
  findStudentByEmail,
  createStudent,
  updateStudent,
  deleteStudent
};
