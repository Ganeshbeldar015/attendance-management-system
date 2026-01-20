import { useContext, useEffect, useState } from "react";
import { Bell, AlertTriangle, CheckCircle, Info } from "lucide-react";

import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loader";
import { getStudentNotifications } from "../../services/studentService";

export default function Notifications() {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    setLoading(true);
    const data = await getStudentNotifications(user.uid);
    setNotifications(data);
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
            <NotificationCard key={n.id} notification={n} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- NOTIFICATION CARD ---------------- */

function NotificationCard({ notification }) {
  const { title, message, type, createdAt } = notification;

  const icons = {
    warning: <AlertTriangle className="text-red-500" />,
    success: <CheckCircle className="text-emerald-500" />,
    info: <Info className="text-blue-500" />,
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 flex gap-4">
      <div className="mt-1">
        {icons[type] || icons.info}
      </div>

      <div className="flex-1">
        <p className="text-sm font-medium text-gray-800">
          {title}
        </p>
        <p className="text-sm text-gray-600 mt-1">
          {message}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          {createdAt?.toDate
            ? createdAt.toDate().toLocaleString()
            : ""}
        </p>
      </div>
    </div>
  );
}
