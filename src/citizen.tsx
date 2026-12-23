
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
const API_URL=import.meta.env.VITE_API_URL;

const API = `${API_URL}/citizen`;

interface Citizen {
  emailid: string;
  acardno: string;
  name: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  contact: string;
}

const initialCitizen: Citizen = {
  emailid: "",
  acardno: "",
  name: "",
  dob: "",
  gender: "",
  address: "",
  city: "",
  contact: "",
};


function CitizenForm() {
  const [citizen, setCitizen] = useState<Citizen>(initialCitizen);

  const [frontPic, setFrontPic] = useState<File | null>(null);
  const [backPic, setBackPic] = useState<File | null>(null);

  const [frontPreview, setFrontPreview] = useState("");
  const [backPreview, setBackPreview] = useState("");

  const [existing, setExisting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const inputClass =
    "w-full rounded-md border border-blue-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const readOnlyClass =
    "w-full rounded-md border border-slate-200 bg-slate-100 px-3 py-2.5 text-sm text-slate-700 outline-none cursor-not-allowed";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-600";

    const location = useLocation();

useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
        setMessage("Please login again.");
        return;
    }

    try {
        const payload = JSON.parse(
            atob(
                token.split(".")[1]
                    .replace(/-/g, "+")
                    .replace(/_/g, "/")
            )
        );

        if (payload.utype !== "Citizen" || !payload.emailid) {
            setMessage("Please login using a Citizen account.");
            return;
        }

        setCitizen((prev) => ({
            ...prev,
            emailid: payload.emailid
        }));

    } catch (error) {
        console.log(error);
        setMessage("Unable to read login details. Please login again.");
    }

}, []);
  const updateField = (field: keyof Citizen, value: string) => {
    setCitizen((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFrontPic = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      setFrontPic(file);
      setFrontPreview(URL.createObjectURL(file));
      setMessage("");
    }
  };

  const handleBackPic = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      setBackPic(file);
      setBackPreview(URL.createObjectURL(file));
      setMessage("");
    }
  };

  // Read Aadhaar details using GenAI
  const readAadhaar = async () => {
    if (!frontPic || !backPic) {
      setMessage("Please upload both Aadhaar images.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("frontpic", frontPic);
      formData.append("backpic", backPic);

      const res = await axios.post(
        `${API}/read-card`,
        formData
      );

      if (res.data.status && res.data.msg) {
        const data = res.data.msg;

        // Convert DD/MM/YYYY to YYYY-MM-DD
        const rawDob = String(data.dob || "").trim();       //.trim() removes extra spaces from the beginning and end.
        let formattedDob = rawDob;

        if (/^\d{2}\/\d{2}\/\d{4}$/.test(rawDob)) {              //^ Start of the string,\d{2} Exactly 2 digits,$ End of the string,.test()	Checks whether the string matches the pattern
          const [day, month, year] = rawDob.split("/");
          formattedDob = `${year}-${month}-${day}`;
        }

        // Match gender with displayed value
        const rawGender = String(data.gender || "")
          .trim()
          .toLowerCase();

        let formattedGender = "";

        if (rawGender === "male") {
          formattedGender = "Male";
        } else if (rawGender === "female") {
          formattedGender = "Female";
        } else if (rawGender) {
          formattedGender = "Other";
        }

        setCitizen((prev) => ({
          ...prev,
          acardno: data.acardno || "",
          name: data.name || "",
          dob: formattedDob,
          gender: formattedGender,
          address: data.address || "",
          city: data.city || "",
        }));

        setMessage(
          "Aadhaar details extracted. Please verify the details."
        );
      } else {
        setMessage(
          res.data.msg || "Unable to read Aadhaar details."
        );
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to read Aadhaar images. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch existing citizen using email ID
  const fetchCitizen = async () => {
    if (!citizen.emailid.trim()) {
      setMessage("Please enter your email ID.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await axios.get(`${API}/fetch`, {
        params: { emailid: citizen.emailid },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      if (res.data.status && res.data.msg) {
        const data = res.data.msg;

        let formattedDob = String(data.dob || "").trim();

        if (/^\d{2}\/\d{2}\/\d{4}$/.test(formattedDob)) {
          const [day, month, year] = formattedDob.split("/");
          formattedDob = `${year}-${month}-${day}`;
        }

        const rawGender = String(data.gender || "")
          .trim()
          .toLowerCase();

        const formattedGender =
          rawGender === "male"
            ? "Male"
            : rawGender === "female"
              ? "Female"
              : rawGender
                ? "Other"
                : "";

        setCitizen({
          ...initialCitizen,
          emailid: data.emailid || citizen.emailid,
          acardno: data.acardno || "",
          name: data.name || "",
          dob: formattedDob,
          gender: formattedGender,
          address: data.address || "",
          city: data.city || "",
          contact: data.contact || "",
        });

        setExisting(true);
        setMessage("Citizen details fetched successfully.");
      } else {
        setExisting(false);
        setMessage("No citizen found with this email ID.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to fetch citizen details.");
    } finally {
      setLoading(false);
    }
  };

  // Save or update citizen details
  const submitCitizen = async (isUpdate: boolean) => {
    if (!citizen.emailid.trim() || !citizen.contact.trim()) {
      setMessage("Email ID and contact number are required.");
      return;
    }

    if (!isUpdate && (!frontPic || !backPic)) {
      setMessage("Please upload both Aadhaar images.");
      return;
    }

    if (!citizen.acardno || !citizen.name || !citizen.dob ||
      !citizen.gender || !citizen.address || !citizen.city) {
      setMessage("Please read the Aadhaar images before saving.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();

      formData.append("emailid", citizen.emailid);
      formData.append("acardno", citizen.acardno);
      formData.append("name", citizen.name);
      formData.append("dob", citizen.dob);
      formData.append("gender", citizen.gender);
      formData.append("address", citizen.address);
      formData.append("city", citizen.city);
      formData.append("contact", citizen.contact);

      if (frontPic) {
        formData.append("frontpic", frontPic);
      }

      if (backPic) {
        formData.append("backpic", backPic);
      }

      const endpoint = isUpdate ? "/update" : "/save";

      const res = await axios.post(
        `${API}${endpoint}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      if (res.data.status) {
        setExisting(true);
        setMessage(
          isUpdate
            ? "Citizen details modified successfully."
            : "Citizen data uploaded successfully."
        );
      } else {
        setMessage(
          res.data.msg || "Unable to save citizen details."
        );
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-xl">

        <div className="h-3 bg-gradient-to-r from-blue-700 via-blue-500 to-sky-400" />

        <div className="px-5 py-7 sm:px-8">
          <h1 className="mb-7 text-center text-2xl font-bold text-blue-800">
            Citizen Registration
          </h1>

          {/* Email ID and Fetch */}
          <div className="mb-8 grid grid-cols-1 items-end gap-3 sm:grid-cols-[130px_1fr_150px]">
            <label className="text-sm font-semibold text-slate-600">
              Email ID
            </label>

            <input
              type="email"
              className={inputClass}
              placeholder="Enter email ID"
              value={citizen.emailid}
               readOnly/>

            <button
              type="button"
              onClick={fetchCitizen}
              disabled={loading}
              className="rounded-md disabled:opacity-50 px-7 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 hover:from-blue-700 hover:via-blue-800 hover:to-purple-700 text-white text-l font-bold py-3 rounded-2xl shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 "
            >
              Fetch
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-[0.85fr_1.3fr]">

            {/* Aadhaar Upload Panel */}
            <section className="rounded-xl border-2 border-blue-200 p-4 sm:p-5">
              <h2 className="mb-5 text-center font-semibold text-blue-800">
                Upload Aadhaar Card
              </h2>

              <div className="mb-6">
                <label className={labelClass}>Front Side</label>

                <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-blue-300 bg-slate-50 p-3 hover:bg-blue-50">
                  {frontPreview ? (
                    <img
                      src={frontPreview}
                      alt="Aadhaar front"
                      className="h-40 w-full object-contain"
                    />
                  ) : (
                    <>
                      <span className="text-4xl text-blue-500">↑</span>
                      <span className="mt-2 text-sm text-slate-600">
                        Choose front image
                      </span>
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFrontPic}
                  />
                </label>
              </div>

              <div>
                <label className={labelClass}>Back Side</label>

                <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-blue-300 bg-slate-50 p-3 hover:bg-blue-50">
                  {backPreview ? (
                    <img
                      src={backPreview}
                      alt="Aadhaar back"
                      className="h-40 w-full object-contain"
                    />
                  ) : (
                    <>
                      <span className="text-4xl text-blue-500">↑</span>
                      <span className="mt-2 text-sm text-slate-600">
                        Choose back image
                      </span>
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleBackPic}
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={readAadhaar}
                disabled={loading}
                className="mt-5 w-full bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 hover:from-blue-700 hover:via-blue-800 hover:to-purple-700 text-white text-l font-bold py-2 rounded-2xl shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1"
              >
                {loading ? "Please wait..." : "Read Details Using AI"}
              </button>
            </section>

            {/* Citizen Details */}
            <div className="space-y-5">

              <section className="rounded-xl border-2 border-blue-200 p-4 sm:p-5">
                <h2 className="mb-5 font-semibold text-blue-800">
                  Aadhaar Details
                </h2>

                <div className="mb-4">
                  <label className={labelClass}>Aadhaar Card Number</label>
                  <input
                    className={readOnlyClass}
                    value={citizen.acardno}
                    readOnly
                    placeholder="Read from Aadhaar card"
                  />
                </div>

                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Name</label>
                    <input
                      className={readOnlyClass}
                      value={citizen.name}
                      readOnly
                      placeholder="Read from Aadhaar card"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>DOB</label>
                    <input
                      type="date"
                      className={readOnlyClass}
                      value={citizen.dob}
                      readOnly
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Gender</label>
                  <input
                    className={readOnlyClass}
                    value={citizen.gender}
                    readOnly
                    placeholder="Read from Aadhaar card"
                  />
                </div>
              </section>

              <section className="rounded-xl border-2 border-blue-200 p-4 sm:p-5">
                <h2 className="mb-5 font-semibold text-blue-800">
                  Contact and Address
                </h2>

                <div className="mb-4">
                  <label className={labelClass}>Address</label>
                  <textarea
                    rows={3}
                    className={`${readOnlyClass} resize-none`}
                    value={citizen.address}
                    readOnly
                    placeholder="Read from Aadhaar card"
                  />
                </div>

                <div className="mb-4">
                  <label className={labelClass}>City</label>
                  <input
                    className={readOnlyClass}
                    value={citizen.city}
                    readOnly
                    placeholder="Read from Aadhaar card"
                  />
                </div>

                <div>
                  <label className={labelClass}>Contact Number</label>
                  <input
                    type="tel"
                    className={inputClass}
                    value={citizen.contact}
                    onChange={(e) =>
                      updateField("contact", e.target.value)
                    }
                    placeholder="Enter contact number"
                  />
                </div>
              </section>
            </div>
          </div>

          {message && (
            <div
              role="status"
              className="mt-5 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800"
            >
              {message}
            </div>
          )}

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => submitCitizen(false)}
              disabled={loading}
              className="rounded-md px-7 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 hover:from-blue-700 hover:via-blue-800 hover:to-purple-700 text-white text-l font-bold py-3 rounded-2xl shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1"
            >
              Upload Data
            </button>

            <button
              type="button"
              onClick={() => submitCitizen(true)}
              disabled={loading || !existing}
              className="rounded-md disabled:opacity-50 px-7 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 hover:from-blue-700 hover:via-blue-800 hover:to-purple-700 text-white text-l font-bold py-3 rounded-2xl shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1"
            >
              Modify
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CitizenForm;
