
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom"; import axios from "axios";
const API_URL=import.meta.env.VITE_API_URL;

const API = `${API_URL}/vendor`;

const categories = [
  "Decoration",
  "Photography",
  "Catering",
  "Florist",
  "Music",
  "Venue",
  "Event Planning",
  "Bakery and Cakes",
  "Beverages",
  "Live Band",
  "Dhol and Bhangra",
  "Singers",
  "Dance Performers",
  "Anchors and Emcees",
  "Magicians",
  "Sound System",
  "Invitation Cards",
  "Makeup Artist",
  "Mehndi Artist",
  "Hair Stylist",
  "Costume Rental",
  "Event Security",
  "Cleaning Services",
  "Lighting",
  "Tent and Furniture Rental",
  "Pandit and Granthi Services",
  "Fireworks",
  "Other",
];

interface Vendor {
  emailid: string;
  name: string;
  contact: string;
  business: string;
  area: string;
  address: string;
  city: string;
  estd: string;
  selcate: string[];
  website: string;
  insta: string;
}

const initialVendor: Vendor = {
  emailid: "",
  name: "",
  contact: "",
  business: "",
  area: "",
  address: "",
  city: "",
  estd: "",
  selcate: [],
  website: "",
  insta: "",
};

export default function VendorRegistration() {

  const location = useLocation();

  const editMode = new URLSearchParams(location.search).get("mode") === "edit";

  const [vendor, setVendor] = useState<Vendor>(initialVendor);
  const [shopPic, setShopPic] = useState<File | null>(null);
  const [certificate, setCertificate] = useState<File | null>(null);
  const [shopPreview, setShopPreview] = useState("");
  const [certPreview, setCertPreview] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [existing, setExisting] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setVendor((prev) => ({ ...prev, [name]: value }));
  };

  const addCategory = () => {
    if (!vendor.selcate.includes(category)) {
      setVendor((prev) => ({
        ...prev,
        selcate: [...prev.selcate, category],
      }));
    }
  };

  const removeCategory = (item: string) => {
    setVendor((prev) => ({
      ...prev,
      selcate: prev.selcate.filter((c) => c !== item),
    }));
  };

  const handleShopPic = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setShopPic(file);
      setShopPreview(URL.createObjectURL(file));
    }
  };

  const handleCertificate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCertificate(file);
      setCertPreview(URL.createObjectURL(file));
    }
  };

  const fetchVendor = async (emailOverride?: string) => {
    const email = emailOverride || vendor.emailid;

    if (!email.trim()) {
      setMessage("Vendor email address not found.");
      return;
    }

    const token = localStorage.getItem("token");

    setLoading(true);
    setMessage("");

    try {
      const res = await axios.get(`${API}/fetch`, {
        params: { emailid: email },
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (res.data.status && res.data.msg) {
        const data = res.data.msg;

        setVendor({
          ...initialVendor,
          ...data,
          selcate: Array.isArray(data.selcate)
            ? data.selcate
            : typeof data.selcate === "string"
              ? data.selcate.split(",").filter(Boolean)
              : [],
        });

        setShopPreview(data.shoppicurl || "");
        setCertPreview(data.certpicurl || "");
        setShopPic(null);
        setCertificate(null);
        setExisting(true);
        setMessage("Vendor details loaded successfully.");
      } else {
        setExisting(false);
        setMessage("No vendor found with this email address.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to fetch details. Please check the server.");
    } finally {
      setLoading(false);
    }
  };
  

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

        if (payload.utype !== "Vendor" || !payload.emailid) {
          setMessage("Please login using a vendor account.");
          return;
        }

        setVendor((prev) => ({
          ...prev,
          emailid: payload.emailid
        }));

        fetchVendor(payload.emailid);

      } catch (error) {
        console.log(error);
        setMessage("Unable to read login details. Please login again.");
      }
    
  }, [editMode]);
  
  

  const submitVendor = async (isUpdate: boolean) => {
    if (!vendor.emailid.trim() || !vendor.name.trim()) {
      setMessage("Email address and full name are required.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();

      formData.append("emailid", vendor.emailid);
      formData.append("name", vendor.name);
      formData.append("contact", vendor.contact);
      formData.append("business", vendor.business);
      formData.append("area", vendor.area);
      formData.append("address", vendor.address);
      formData.append("city", vendor.city);
      formData.append("estd", vendor.estd);
      formData.append("selcate", vendor.selcate.join(","));
      formData.append("website", vendor.website);
      formData.append("insta", vendor.insta);

      if (shopPic) formData.append("shoppic", shopPic);
      if (certificate) formData.append("certpic", certificate);

      const endpoint = isUpdate ? "/update" : "/save";
      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${API}${endpoint}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      if (res.data.status) {
        setMessage(
          isUpdate
            ? "Your vendor details have been updated successfully."
            : "Your vendor registration has been completed successfully."
        );
        setExisting(true);
      } else {
        setMessage(res.data.msg || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Website header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-sm">
              V
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                VendorHub
              </h1>
              <p className="text-xs text-slate-500">
                Business registration portal
              </p>
            </div>
          </div>

          <span className="hidden rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 sm:inline-flex">
            Vendor Registration
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Page introduction */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Join our network
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {editMode ? "Manage Business Profile" : "Register your business"}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Tell us about yourself and your business to create your vendor
            profile. Fields marked with * are required.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitVendor(existing);
          }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          {/* Section 1 */}
          <section className="p-5 sm:p-8">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-700">
                01
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Personal information
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your contact details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-3">
              <div className="md:col-span-2">
                <label className={labelClass}>
                  Email address <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputClass}
                  type="email"
                  name="emailid"
                  value={vendor.emailid}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  readOnly={editMode}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Full name <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputClass}
                  name="name"
                  value={vendor.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Contact number</label>
                <input
                  className={inputClass}
                  type="tel"
                  name="contact"
                  value={vendor.contact}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>
            </div>
          </section>

          <div className="border-t border-slate-100" />

          {/* Section 2 */}
          <section className="p-5 sm:p-8">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 font-bold text-indigo-700">
                02
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Business information
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Share your business name and location.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Business name</label>
                <input
                  className={inputClass}
                  name="business"
                  value={vendor.business}
                  onChange={handleChange}
                  placeholder="Your business name"
                />
              </div>

              <div>
                <label className={labelClass}>Business area</label>
                <input
                  className={inputClass}
                  name="area"
                  value={vendor.area}
                  onChange={handleChange}
                  placeholder="Neighbourhood or locality"
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Business address</label>
                <textarea
                  className={`${inputClass} min-h-24 resize-y`}
                  name="address"
                  value={vendor.address}
                  onChange={handleChange}
                  placeholder="Street, building, and other address details"
                  rows={3}
                />
              </div>

              <div>
                <label className={labelClass}>City</label>
                <input
                  className={inputClass}
                  name="city"
                  value={vendor.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                />
              </div>

              <div>
                <label className={labelClass}>Year established</label>
                <input
                  className={inputClass}
                  type="number"
                  name="estd"
                  value={vendor.estd}
                  onChange={handleChange}
                  placeholder="e.g. 2020"
                  min="1800"
                  max={new Date().getFullYear()}
                />
              </div>
            </div>
          </section>

          <div className="border-t border-slate-100" />

          {/* Section 3 */}
          <section className="p-5 sm:p-8">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 font-bold text-violet-700">
                03
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Services and categories
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Select all the services your business provides.
                </p>
              </div>
            </div>

            <label className={labelClass}>Business categories</label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <select
                className={inputClass}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={addCategory}
                className="shrink-0 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                + Add category
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Selected services
              </p>

              <div className="flex flex-wrap gap-2">
                {vendor.selcate.length === 0 ? (
                  <p className="text-sm text-slate-400">
                    No categories selected yet.
                  </p>
                ) : (
                  vendor.selcate.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-800"
                    >
                      {item}
                      <button
                        type="button"
                        onClick={() => removeCategory(item)}
                        className="text-lg leading-none text-blue-600 hover:text-red-600"
                        aria-label={`Remove ${item}`}
                      >
                        ×
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>
          </section>

          <div className="border-t border-slate-100" />

          {/* Section 4 */}
          <section className="p-5 sm:p-8">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 font-bold text-emerald-700">
                04
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Online presence
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Help customers discover your business online.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Website URL</label>
                <input
                  className={inputClass}
                  type="url"
                  name="website"
                  value={vendor.website}
                  onChange={handleChange}
                  placeholder="https://yourbusiness.com"
                />
              </div>

              <div>
                <label className={labelClass}>Instagram username</label>
                <input
                  className={inputClass}
                  name="insta"
                  value={vendor.insta}
                  onChange={handleChange}
                  placeholder="@yourbusiness"
                />
              </div>
            </div>
          </section>

          <div className="border-t border-slate-100" />

          {/* Section 5 */}
          <section className="p-5 sm:p-8">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 font-bold text-amber-700">
                05
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Business documents
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Upload a photo of your shop and an optional business
                  certificate.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Shop photo */}
              <div>
                <label className={labelClass}>Shop photo</label>
                <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 transition hover:border-blue-400 hover:bg-blue-50/40">
                  {shopPreview ? (
                    <img
                      src={shopPreview}
                      alt="Shop photo preview"
                      className="h-44 w-full rounded-lg object-cover"
                    />
                  ) : (
                    <>
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-2xl text-blue-600">
                        ↑
                      </div>
                      <span className="text-sm font-semibold text-slate-700">
                        Click to upload shop photo
                      </span>
                      <span className="mt-1 text-xs text-slate-400">
                        PNG, JPG or WEBP
                      </span>
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleShopPic}
                  />
                </label>

                {shopPic && (
                  <p className="mt-2 break-all text-xs text-slate-500">
                    Selected: {shopPic.name}
                  </p>
                )}
              </div>

              {/* Certificate */}
              <div>
                <label className={labelClass}>
                  Business certificate{" "}
                  <span className="font-normal text-slate-400">(optional)</span>
                </label>

                <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 transition hover:border-blue-400 hover:bg-blue-50/40">

                  {certPreview && (
                    certificate?.type.startsWith("image/") ||
                    (!certificate && !certPreview.toLowerCase().endsWith(".pdf"))
                  ) ? (
                    <img
                      src={certPreview}
                      alt="Certificate preview"
                      className="h-44 w-full rounded-lg object-contain"
                    />
                  ) : certificate ? (
                    <div className="text-center">
                      <div className="mb-3 text-3xl">📄</div>
                      <p className="break-all text-sm font-medium text-slate-700">
                        {certificate.name}
                      </p>
                    </div>
                  ) : certPreview ? (
                    <div className="text-center">
                      <div className="mb-3 text-3xl">📄</div>
                      <span className="text-sm font-medium text-slate-600">
                        Existing certificate uploaded
                      </span>
                      <a
                        href={certPreview}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-2 block text-sm text-blue-600 underline"
                      >
                        View certificate
                      </a>
                    </div>
                  ) : (
                    <>
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-2xl text-amber-700">
                        ↑
                      </div>
                      <span className="text-sm font-semibold text-slate-700">
                        Upload business certificate
                      </span>
                      <span className="mt-1 text-xs text-slate-400">
                        PDF, PNG or JPG
                      </span>
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/*,.pdf,application/pdf"
                    className="hidden"
                    onChange={handleCertificate}
                  />
                </label>

                {certificate && (
                  <p className="mt-2 break-all text-xs text-slate-500">
                    Selected: {certificate.name}
                  </p>
                )}
              </div>

            </div>
          </section>

          {/* Form actions */}
          <footer className="border-t border-slate-200 bg-slate-50 px-5 py-6 sm:px-8">
            {message && (
              <div
                role="status"
                className="mb-5 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800"
              >
                {message}
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              {!editMode && (
                <button
                  type="button"
                  onClick={() => {
                    setVendor(initialVendor);
                    setShopPic(null);
                    setCertificate(null);
                    setShopPreview("");
                    setCertPreview("");
                    setExisting(false);
                    setMessage("");
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700"
                >
                  Clear form
                </button>
              )}

              {!editMode && (
                <button
                  type="submit"
                  disabled={loading || existing}
                  className="rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Save registration"}
                </button>
              )}

              {(editMode || existing) && (
                <button
                  type="button"
                  disabled={loading || !existing}
                  onClick={() => submitVendor(true)}
                  className="rounded-lg bg-slate-900 px-8 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Update details"}
                </button>
              )}

            </div>
            <p className="mt-4 text-center text-xs text-slate-400">
              Please review your information before submitting.
            </p>
          </footer>
        </form>
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        VendorHub · Business Registration
      </footer>
    </div>
  );
}
