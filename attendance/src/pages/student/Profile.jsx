import { useContext, useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { User, Mail, GraduationCap, Shield } from "lucide-react";
import { db } from "../../services/firebase";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";

export default function Profile() {
  const { user } = useContext(AuthContext);

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);

    const userRef = doc(db, "users", user.uid);
    const snap = await getDoc(userRef);

    if (snap.exists()) {
      setProfile(snap.data());
    }

    setLoading(false);
  };

  if (loading) {
    return <Loader text="Loading profile..." />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        My Profile
      </h1>

      <div className="bg-white rounded-xl shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Name */}
        <ProfileItem
          icon={<User className="text-emerald-600" />}
          label="Full Name"
          value={profile?.name || user.displayName || "-"}
        />

        {/* Email */}
        <ProfileItem
          icon={<Mail className="text-blue-600" />}
          label="Email"
          value={profile?.email || user.email}
        />

        {/* Role */}
        <ProfileItem
          icon={<Shield className="text-purple-600" />}
          label="Role"
          value={profile?.role}
          capitalize
        />

        {/* Status */}
        <ProfileItem
          icon={<GraduationCap className="text-orange-600" />}
          label="Account Status"
          value={profile?.active ? "Active" : "Blocked"}
          highlight={profile?.active}
        />
      </div>

      {/* Info Note */}
      <div className="text-sm text-gray-500">
        ℹ️ Profile details are managed by the admin.  
        Contact admin for any corrections.
      </div>
    </div>
  );
}

/* ---------- Reusable Item ---------- */

function ProfileItem({ icon, label, value, capitalize, highlight }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p
          className={`text-sm font-medium ${
            highlight === false
              ? "text-red-600"
              : "text-gray-800"
          }`}
        >
          {capitalize ? value?.toUpperCase() : value}
        </p>
      </div>
    </div>
  );
}
