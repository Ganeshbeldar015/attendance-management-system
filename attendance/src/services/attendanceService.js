import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

/* ==============================
   MARK ATTENDANCE (Teacher)
================================ */

export const markAttendance = async ({
  records,
  classId,
  subjectId,
  teacherId,
  date,
}) => {
  const attendanceRef = collection(db, "attendance");

  for (const record of records) {
    await addDoc(attendanceRef, {
      ...record,
      classId,
      subjectId,
      teacherId,
      date,
      createdAt: serverTimestamp(),
    });
  }
};

/* ==============================
   CHECK DUPLICATE ATTENDANCE
================================ */

export const checkAttendanceExists = async ({
  classId,
  subjectId,
  date,
}) => {
  const q = query(
    collection(db, "attendance"),
    where("classId", "==", classId),
    where("subjectId", "==", subjectId),
    where("date", "==", date)
  );

  const snap = await getDocs(q);
  return !snap.empty;
};

/* ==============================
   EDIT ATTENDANCE (Same Day)
================================ */

export const updateAttendanceStatus = async (id, status) => {
  return await updateDoc(doc(db, "attendance", id), {
    status,
  });
};

/* ==============================
   FETCH ATTENDANCE (COMMON)
================================ */

export const getAttendanceByFilter = async (filters = {}) => {
  let q = collection(db, "attendance");
  const conditions = [];

  if (filters.studentId)
    conditions.push(where("studentId", "==", filters.studentId));

  if (filters.teacherId)
    conditions.push(where("teacherId", "==", filters.teacherId));

  if (filters.classId)
    conditions.push(where("classId", "==", filters.classId));

  if (filters.subjectId)
    conditions.push(where("subjectId", "==", filters.subjectId));

  if (filters.date)
    conditions.push(where("date", "==", filters.date));

  if (conditions.length > 0) {
    q = query(q, ...conditions);
  }

  if (filters.orderByDate) {
    q = query(q, orderBy("date", filters.orderByDate));
  }

  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

/* ==============================
   STUDENT REPORT
================================ */

export const getStudentAttendanceReport = async (studentId) => {
  const q = query(
    collection(db, "attendance"),
    where("studentId", "==", studentId)
  );

  const snap = await getDocs(q);
  return snap.docs.map(d => d.data());
};

/* ==============================
   CLASS REPORT (Teacher/Admin)
================================ */

export const getClassAttendanceReport = async ({
  classId,
  subjectId,
  date,
}) => {
  let q = collection(db, "attendance");
  const filters = [];

  if (classId) filters.push(where("classId", "==", classId));
  if (subjectId) filters.push(where("subjectId", "==", subjectId));
  if (date) filters.push(where("date", "==", date));

  if (filters.length > 0) {
    q = query(q, ...filters);
  }

  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

/* ==============================
   DELETE ATTENDANCE (Admin)
================================ */

export const deleteAttendance = async (id) => {
  return await deleteDoc(doc(db, "attendance", id));
};
