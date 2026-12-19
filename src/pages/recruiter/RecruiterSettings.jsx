import { useState } from "react";
import {
  Bell,
  Lock,
  Mail,
  ShieldAlert,
  Save,
} from "lucide-react";
import BackToDashboard from "../../components/BackToDashboard";

function RecruiterSettings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [applicationNotifications, setApplicationNotifications] =
    useState(true);

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handlePasswordChange = (e) => {
    setPasswords({
      ...passwords,
      [e.target.name]: e.target.value,
    });
  };

  const handleSavePassword = (e) => {
    e.preventDefault();

    if (passwords.newPassword !== passwords.confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    console.log("Password update requested");

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    alert("Password updated successfully");
  };

  return (
    <div className="min-h-screen bg-slate-50">
        <BackToDashboard/>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div>
          <p className="text-sm font-semibold tracking-wider text-blue-600">
            ACCOUNT
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Settings
          </h1>

          <p className="mt-3 text-slate-600">
            Manage your account preferences and security settings.
          </p>
        </div>

        {/* Notifications */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <Bell size={20} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Notifications
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Control how you receive updates from HireFlow.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            
            {/* Email Notifications */}
            <div className="flex items-center justify-between gap-6">
              <div>
                <h3 className="font-medium text-slate-800">
                  Email Notifications
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Receive important account updates by email.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setEmailNotifications(!emailNotifications)
                }
                className={`relative h-7 w-12 rounded-full transition ${
                  emailNotifications
                    ? "bg-blue-600"
                    : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                    emailNotifications
                      ? "left-6"
                      : "left-1"
                  }`}
                />
              </button>
            </div>

            {/* Application Notifications */}
            <div className="flex items-center justify-between gap-6 border-t border-slate-100 pt-6">
              <div>
                <h3 className="font-medium text-slate-800">
                  Application Updates
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Get notified when candidates apply to your jobs.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setApplicationNotifications(
                    !applicationNotifications
                  )
                }
                className={`relative h-7 w-12 rounded-full transition ${
                  applicationNotifications
                    ? "bg-blue-600"
                    : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                    applicationNotifications
                      ? "left-6"
                      : "left-1"
                  }`}
                />
              </button>
            </div>

          </div>
        </section>

        {/* Change Password */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <Lock size={20} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Change Password
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Update your account password.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSavePassword}
            className="mt-8 space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Current Password
              </label>

              <input
                type="password"
                name="currentPassword"
                value={passwords.currentPassword}
                onChange={handlePasswordChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                New Password
              </label>

              <input
                type="password"
                name="newPassword"
                value={passwords.newPassword}
                onChange={handlePasswordChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Confirm New Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={passwords.confirmPassword}
                onChange={handlePasswordChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Save size={17} />
                Update Password
              </button>
            </div>
          </form>
        </section>

        {/* Danger Zone */}
        <section className="mt-6 rounded-2xl border border-red-200 bg-white p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-red-50 p-2 text-red-600">
              <ShieldAlert size={20} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-red-600">
                Danger Zone
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Deleting your account is permanent. All company data,
                job postings, and account information may be removed.
              </p>

              <button
                type="button"
                onClick={() =>
                  alert("Account deletion will be connected to the backend later.")
                }
                className="mt-5 rounded-lg border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                Delete Account
              </button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

export default RecruiterSettings;