import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";

/* ==============================
   STUDENT PROFILE
================================ */

export const getStudentProfile = async (uid) => {
  const userSnap = await getDoc(doc(db, "users", uid));
  if (!userSnap.exists()) return null;
  return userSnap.data();
};

/* ==============================
   STUDENT ATTENDANCE (ALL)
================================ */

export const getStudentAttendance = async (studentId) => {
  const q = query(
    collection(db, "attendance"),
    where("studentId", "==", studentId),
    orderBy("date", "desc")
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/* ==============================
   SUBJECT-WISE REPORT
================================ */

export const getStudentAttendanceBySubject = async (studentId, subjectId) => {
  const q = query(
    collection(db, "attendance"),
    where("studentId", "==", studentId),
    where("subjectId", "==", subjectId)
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data());
};

/* ==============================
   ATTENDANCE SUMMARY
================================ */

export const getStudentAttendanceSummary = async (studentId) => {
  const snap = await getDocs(
    query(
      collection(db, "attendance"),
      where("studentId", "==", studentId)
    )
  );

  let total = 0;
  let present = 0;
  let absent = 0;
  let late = 0;

  snap.forEach((doc) => {
    total++;
    const status = doc.data().status;
    if (status === "present") present++;
    else if (status === "absent") absent++;
    else if (status === "late") late++;
  });

  const percentage = total
    ? Math.round((present / total) * 100)
    : 0;

  return {
    total,
    present,
    absent,
    late,
    percentage,
  };
};

/* ==============================
   STUDENT NOTIFICATIONS
================================ */

export const getStudentNotifications = async (studentId) => {
  const q = query(
    collection(db, "notifications"),
    where("userId", "in", [studentId, "all"]),
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};
