import { useContext, useEffect, useState } from "react";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { Bell, AlertTriangle, CheckCircle } from "lucide-react";
import { db } from "../../services/firebase";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";

export default function Notifications() {
  const { user } = useContext(AuthContext);

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);

    const q = query(
      collection(db, "notifications"),
      where("userId", "in", [user.uid, "all"]), // personal + broadcast
      orderBy("createdAt", "desc")
    );

    const snap = await getDocs(q);

    setNotifications(
      snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );

    setLoading(false);
  };

  if (loading) {
    return <Loader text="Loading notifications..." />;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
        <Bell size={22} />
        Notifications
      </h1>

      {notifications.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
          No notifications available
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((n) => (
            <div
              key={n.id}
              className="bg-white rounded-xl shadow p-4 flex gap-4"
            >
              {/* Icon */}
              <div>
                {n.type === "warning" && (
                  <AlertTriangle className="text-red-500" />
                )}
                {n.type === "info" && (
                  <Bell className="text-blue-500" />
                )}
                {n.type === "success" && (
                  <CheckCircle className="text-emerald-500" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">
                  {n.title}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {n.message}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {n.createdAt?.toDate
                    ? n.createdAt.toDate().toLocaleString()
                    : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
