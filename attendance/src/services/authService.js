import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";

/* ==============================
   LOGIN
================================ */

export const loginUser = async (email, password) => {
  const res = await signInWithEmailAndPassword(auth, email, password);

  const userRef = doc(db, "users", res.user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    throw new Error("User role not found");
  }

  const userData = userSnap.data();

  if (userData.active === false) {
    throw new Error("Account is blocked. Contact admin.");
  }

  return {
    user: res.user,
    role: userData.role,
  };
};

/* ==============================
   REGISTER
================================ */

export const registerUser = async ({
  name,
  email,
  password,
  role, // student | teacher
}) => {
  const res = await createUserWithEmailAndPassword(auth, email, password);

  // Set display name
  await updateProfile(res.user, {
    displayName: name,
  });

  // Save to users collection
  await setDoc(doc(db, "users", res.user.uid), {
    name,
    email,
    role,
    active: role === "student",
    approved: role === "student",
    createdAt: serverTimestamp(),
  });

  // Role-based collections
  if (role === "student") {
    await setDoc(doc(db, "students", res.user.uid), {
      name,
      email,
      active: true,
      createdAt: serverTimestamp(),
    });
  }

  if (role === "teacher") {
    await setDoc(doc(db, "teachers", res.user.uid), {
      name,
      email,
      approved: false,
      active: false,
      createdAt: serverTimestamp(),
    });
  }

  return res.user;
};

/* ==============================
   LOGOUT
================================ */

export const logoutUser = async () => {
  return await signOut(auth);
};

/* ==============================
   FORGOT PASSWORD
================================ */

export const resetPassword = async (email) => {
  return await sendPasswordResetEmail(auth, email);
};

/* ==============================
   GET CURRENT USER ROLE
================================ */

export const getUserRole = async (uid) => {
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  return snap.data().role;
};
