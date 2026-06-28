import { useState,useEffect } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";



import {
  updateWorkerProfile,
  getWorkerProfile,
} from "../../services/workerService";

const WorkerProfile = () => {

  const [profile,
    setProfile] =
    useState({
      name: "",
      skill: "",
      location: "",
      experience: "",
      expectedSalary: "",
      availability: "Available",
    });
    useEffect(() => {

  const fetchProfile =
    async () => {

      try {

        const data =
          await getWorkerProfile();

        setProfile({
          name:
            data.worker?.name || "",
          skill:
            data.worker?.skill || "",
          location:
            data.worker?.location || "",
          experience:
            data.worker?.experience || "",
          expectedSalary:
            data.worker?.expectedSalary || "",
          availability:
            data.worker?.availability ||
            "Available",
        });

      } catch (error) {

        console.log(error);

      }

    };

  fetchProfile();

}, []);

  const handleChange =
    (e) => {

      setProfile({
        ...profile,
        [e.target.name]:
          e.target.value,
      });

    };

  const handleSubmit =
    async () => {

      try {

        const data =
          await updateWorkerProfile(
            profile
          );

        console.log(data);

        alert(
          "Profile Updated Successfully"
        );

      } catch (error) {

        console.log(
          error.response?.data
        );

      }

    };

  return (
  <DashboardLayout role="worker">
    <div className="max-w-5xl mx-auto py-8 px-4">

      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-2xl p-8 text-white shadow-lg">

        <div className="flex flex-col md:flex-row items-center gap-6">

          <div className="w-24 h-24 rounded-full bg-white text-teal-700 flex items-center justify-center text-4xl font-bold shadow-lg">
            {profile.name ? profile.name.charAt(0).toUpperCase() : "W"}
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold">
              {profile.name || "Worker Name"}
            </h1>

            <p className="mt-2 text-teal-100">
              {profile.skill || "Professional Worker"}
            </p>

            <span className="inline-block mt-3 px-4 py-1 bg-white/20 rounded-full text-sm">
              {profile.availability}
            </span>
          </div>

        </div>

      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">

        <div className="bg-white rounded-xl shadow p-5 text-center">
          <p className="text-gray-500 text-sm">Experience</p>
          <h2 className="text-2xl font-bold text-teal-600">
            {profile.experience || 0}
          </h2>
          <p className="text-sm">Years</p>
        </div>

        <div className="bg-white rounded-xl shadow p-5 text-center">
          <p className="text-gray-500 text-sm">Salary</p>
          <h2 className="text-2xl font-bold text-teal-600">
            ₹{profile.expectedSalary || 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5 text-center">
          <p className="text-gray-500 text-sm">Skill</p>
          <h2 className="font-semibold">
            {profile.skill || "-"}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5 text-center">
          <p className="text-gray-500 text-sm">Location</p>
          <h2 className="font-semibold">
            {profile.location || "-"}
          </h2>
        </div>

      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

        <h2 className="text-2xl font-bold mb-6">
          Edit Profile
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={profile.name}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none"
          />

          <input
            type="text"
            name="skill"
            placeholder="Skill"
            value={profile.skill}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={profile.location}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none"
          />

          <input
            type="number"
            name="experience"
            placeholder="Experience"
            value={profile.experience}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none"
          />

          <input
            type="number"
            name="expectedSalary"
            placeholder="Expected Salary"
            value={profile.expectedSalary}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none"
          />

          <select
            name="availability"
            value={profile.availability}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none"
          >
            <option>Available</option>
            <option>Busy</option>
          </select>

        </div>

        <button
          onClick={handleSubmit}
          className="mt-8 w-full md:w-auto px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold transition"
        >
          Save Profile
        </button>

      </div>

    </div>
  </DashboardLayout>
);
};

export default WorkerProfile;