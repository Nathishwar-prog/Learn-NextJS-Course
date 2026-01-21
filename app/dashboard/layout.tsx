import React from "react";

interface LayoutProps {
  children: React.ReactNode;
  activity: React.ReactNode;
  notifications: React.ReactNode;
  users: React.ReactNode;
}
const Layout = ({ children, users, activity, notifications }: LayoutProps) => {
  return (
    <div>
      {children}
      <main className="min-h-screen bg-gray-700 flex items-center justify-center p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl">
          {/* Left column with two stacked cards */}
          <div className="flex flex-col gap-6">
            <div className="bg-white shadow-md h-75 rounded-lg p-6 text-black">
              {users}
            </div>
            <div className="bg-white shadow-md h-75 rounded-lg p-6 text-black">
              {activity}
            </div>
          </div>

          {/* Right column full-height card */}
          <div className="bg-white shadow-md rounded-lg p-6 flex flex-col justify-center h-150 text-black">
            {notifications}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
