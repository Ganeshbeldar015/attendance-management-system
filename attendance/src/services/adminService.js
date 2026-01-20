import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

/* ==============================
   DASHBOARD
================================ */

export const getAdminStats = async () => {
  const students = await getDocs(collection(db, "students"));
  const teachers = await getDocs(collection(db, "teachers"));
  const classes = await getDocs(collection(db, "classes"));
  const attendance = await getDocs(collection(db, "attendance"));

  return {
    students: students.size,
    teachers: teachers.size,
    classes: classes.size,
    attendance: attendance.size,
  };
};

/* ==============================
   STUDENTS
================================ */

export const getStudents = async () => {
  const snap = await getDocs(collection(db, "students"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const addStudent = async (data) => {
  return await addDoc(collection(db, "students"), {
    ...data,
    active: true,
    createdAt: serverTimestamp(),
  });
};

export const deleteStudent = async (id) => {
  return await deleteDoc(doc(db, "students", id));
};

/* ==============================
   TEACHERS
================================ */

export const getTeachers = async () => {
  const snap = await getDocs(collection(db, "teachers"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const approveTeacher = async (id) => {
  return await updateDoc(doc(db, "teachers", id), {
    approved: true,
    active: true,
  });
};

export const toggleTeacherStatus = async (id, active) => {
  return await updateDoc(doc(db, "teachers", id), {
    active: !active,
  });
};

export const deleteTeacher = async (id) => {
  return await deleteDoc(doc(db, "teachers", id));
};

/* ==============================
   CLASSES
================================ */

export const getClasses = async () => {
  const snap = await getDocs(collection(db, "classes"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const addClass = async (name) => {
  return await addDoc(collection(db, "classes"), {
    name,
    createdAt: serverTimestamp(),
  });
};

export const deleteClass = async (id) => {
  return await deleteDoc(doc(db, "classes", id));
};

/* ==============================
   SUBJECTS
================================ */

export const getSubjects = async () => {
  const snap = await getDocs(collection(db, "subjects"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const addSubject = async (data) => {
  return await addDoc(collection(db, "subjects"), {
    ...data,
    createdAt: serverTimestamp(),
  });
};

export const deleteSubject = async (id) => {
  return await deleteDoc(doc(db, "subjects", id));
};

/* ==============================
   ACADEMIC YEAR
================================ */

export const getAcademicYears = async () => {
  const snap = await getDocs(collection(db, "academicYears"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const addAcademicYear = async (data) => {
  return await addDoc(collection(db, "academicYears"), {
    ...data,
    active: false,
    createdAt: serverTimestamp(),
  });
};

export const activateAcademicYear = async (id) => {
  const snap = await getDocs(collection(db, "academicYears"));

  // Deactivate all
  for (const docSnap of snap.docs) {
    await updateDoc(doc(db, "academicYears", docSnap.id), {
      active: docSnap.id === id,
    });
  }
};

export const deleteAcademicYear = async (id) => {
  return await deleteDoc(doc(db, "academicYears", id));
};

/* ==============================
   ASSIGN TEACHER
================================ */

export const assignTeacher = async (data) => {
  return await addDoc(collection(db, "teacherAssignments"), {
    ...data,
    createdAt: serverTimestamp(),
  });
};

export const getTeacherAssignments = async () => {
  const snap = await getDocs(collection(db, "teacherAssignments"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const deleteTeacherAssignment = async (id) => {
  return await deleteDoc(doc(db, "teacherAssignments", id));
};
