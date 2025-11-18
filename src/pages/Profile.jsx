import React, { useContext, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name cannot be empty!");
      return;
    }

    updateProfile(user, { displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        toast.success("Profile updated successfully!");
        setEditing(false);
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-4">
      <div
        className="relative backdrop-blur-2xl bg-[#504B38] border border-white/20 
        shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] rounded-2xl p-8 text-center 
        w-full max-w-md transform transition hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 pointer-events-none"></div>

        <img
          src={user?.photoURL || "https://i.ibb.co/2YjKzK9/default-user.png"}
          alt="User"
          className="w-28 h-28 rounded-full mx-auto border-4 border-white/30 object-cover shadow-lg"
        />

        <h2 className="text-2xl font-semibold text-white mt-4 drop-shadow-md">
          {user?.displayName || "Unknown User"}
        </h2>
        <p className="text-gray-200 mb-6">{user?.email || "No email provided"}</p>

        {!editing ? (
          <button
            onClick={() => setEditing(true)}
            className="px-6 py-2 rounded-lg text-white font-medium 
            bg-gradient-to-r from-pink-500 to-indigo-500 
            hover:from-pink-400 hover:to-indigo-400 
            shadow-md hover:shadow-lg transition-all cursor-pointer duration-300"
          >
            Update Profile
          </button>
        ) : (
          <form onSubmit={handleUpdate} className="flex flex-col gap-3 mt-4 text-left">
            <label className="text-white">Name</label>
            <input
              type="text"
              className="input w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <label className="text-white">Photo URL</label>
            <input
              type="text"
              className="input w-full"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
            />
            <div className="flex justify-center gap-3 mt-4">
              <button
                type="submit"
                className="btn bg-green-600 hover:bg-green-500 text-white"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="btn bg-gray-500 hover:bg-gray-400 text-white"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
      <ToastContainer position="top-center" autoClose={1500} />
    </div>
  );
};

export default Profile;
