import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";

/* ==============================
   TEACHER ASSIGNMENTS
================================ */

export const getTeacherAssignments = async (teacherId) => {
  const q = query(
    collection(db, "teacherAssignments"),
    where("teacherId", "==", teacherId)
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/* ==============================
   STUDENTS BY CLASS
================================ */

export const getStudentsByClass = async (classId) => {
  const q = query(
    collection(db, "students"),
    where("classId", "==", classId),
    where("active", "==", true)
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/* ==============================
   SEARCH STUDENTS
================================ */

export const searchStudents = async (searchText) => {
  const snap = await getDocs(collection(db, "students"));

  const text = searchText.toLowerCase();

  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter(
      (s) =>
        s.name?.toLowerCase().includes(text) ||
        s.rollNo?.toLowerCase().includes(text)
    );
};

/* ==============================
   TEACHER ATTENDANCE (RECENT)
================================ */

export const getTeacherAttendance = async (
  teacherId,
  limitCount = 5
) => {
  const q = query(
    collection(db, "attendance"),
    where("teacherId", "==", teacherId),
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);
  return snap.docs
    .slice(0, limitCount)
    .map((d) => ({ id: d.id, ...d.data() }));
};
