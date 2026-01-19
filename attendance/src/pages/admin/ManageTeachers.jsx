import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import TeacherTable from "../../components/tables/TeacherTable";

export default function ManageTeachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState(null);

  useEffect(() => {
    fetchTeachers();
  }, []);

  // Fetch teachers
  const fetchTeachers = async () => {
    setLoading(true);
    const snap = await getDocs(collection(db, "teachers"));
    setTeachers(
      snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
    );
    setLoading(false);
  };

  // Approve teacher
  const approveTeacher = async (teacher) => {
    await updateDoc(doc(db, "teachers", teacher.id), {
      approved: true,
      active: true,
    });
    fetchTeachers();
  };

  // Block / Activate teacher
  const toggleActive = async (teacher) => {
    await updateDoc(doc(db, "teachers", teacher.id), {
      active: !teacher.active,
    });
    fetchTeachers();
  };

  // Delete teacher
  const handleDeleteTeacher = async () => {
    if (!deleteItem) return;
    await deleteDoc(doc(db, "teachers", deleteItem.id));
    setDeleteItem(null);
    fetchTeachers();
  };

  if (loading) {
    return <Loader text="Loading teachers..." />;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Manage Teachers
      </h1>

      <TeacherTable
        teachers={teachers}
        loading={false}
        onView={(t) => console.log("View teacher", t)}
        onEdit={(t) => console.log("Edit teacher", t)}
        onApprove={(t) => approveTeacher(t)}
        onDelete={(t) => setDeleteItem(t)}
      />

      {/* Block / Activate Buttons */}
      <div className="text-sm text-gray-600">
        Tip: You can <b>approve</b> pending teachers or <b>block</b> active ones
        by editing their status.
      </div>

      {/* Confirm Delete */}
      <ConfirmDialog
        open={!!deleteItem}
        title="Delete Teacher"
        message="Are you sure you want to delete this teacher? This action cannot be undone."
        confirmText="Delete"
        onConfirm={handleDeleteTeacher}
        onCancel={() => setDeleteItem(null)}
      />
    </div>
  );
}
