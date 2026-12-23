
import { useEffect, useState } from "react";
import axios from "axios";
const API_URL=import.meta.env.VITE_API_URL;

interface ServiceResult {
  _id: string;
  business?: string;
  name?: string;
  contact?: string;
  emailid?: string;
  area?: string;
  address?: string;
  city?: string;
  estd?: string;
  selcate?: string[];
  website?: string;
  insta?: string;
  shoppicurl?: string;
  certpicurl?: string;

}
function SearchServices() {

  const [cities, setCities] = useState<string[]>([]);
  const [events, setEvents] = useState<string[]>([]);    //events stores all event names fetched from MongoDB.
  //setEvents() updates the list. Initially [] means arry was empty.
  const [services, setServices] = useState<string[]>([]);

  const [city, setCity] = useState("");
  const [event, setEvent] = useState("");           // event stores the single event selected by the user.
  // setEvent() updates the selection
  const [service, setService] = useState("");

  const [results, setResults] = useState<ServiceResult[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  let [vendorRatings, setVendorRatings] = useState<{
    [key: string]: {
      averageRating: number;
      totalRatings: number;
    }
  }>({});

  useEffect(() => {
      axios.get(`${API_URL}/search-events/vendors`, {
      params: { city, service }
    })

    axios.get(`${API_URL}/search-city/show-cities`)
      .then((res) => {
        if (res.data.status) setCities(res.data.msg);
      })
      .catch(() => setMessage("Unable to load cities."));

    axios.get(`${API_URL}/search-events/show-events`)
      .then((res) => {
        if (res.data.status) setEvents(res.data.msg);
      })
      .catch(() => setMessage("Unable to load events."));
  }, []);

  useEffect(() => {
    setServices([]);
    setService("");

    if (!event) return;

    axios.get(`${API_URL}/search-events/show-services`, {
      params: { event: event }
    })
      .then((res) => {
        console.log("Services response:", res.data);

        if (res.data.status) {
          setServices(res.data.msg);
        } else {
          setMessage("Unable to load services for this event.");
        }
      })
      .catch((err) => {
        console.log("Services fetch error:", err);
        setMessage("Unable to load services.");
      });
  }, [event]);
    
    function doSearch() {
      
    if (!city || !event || !service) {
      setMessage("Please select City, Event and Services.");
      return;
    }

    setLoading(true);
    setMessage("");
    setResults([]);
    
    let token = localStorage.getItem("token");
    console.log("Token:", token);

    axios.get(`${API_URL}/search-events/vendors`, {
      params: { city, service }, headers: {Authorization: `Bearer ${token}` }
    })
      .then((res) => {
        if (res.data.status) {
          setResults(res.data.msg);
          if (res.data.msg.length === 0) {
            setMessage("No matching services found.");
          }
          res.data.msg.forEach((item: ServiceResult) => {
            if (item.emailid) {
              fetchRating(item.emailid);
            }
          });


        } else {
          setMessage(res.data.msg || "No results found.");
        }
      })
      .catch(() => setMessage("Unable to fetch results."))
      .finally(() => setLoading(false));
  }

  function handleLike(vendoremail?: string) {

    if (!vendoremail) {
        alert("Vendor email is not available.");
        return;
    }

    let token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first.");
        return;
    }

    axios.post(
        `${API_URL}/favs/add-fav`,
        {
            vendoremail: vendoremail
        },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    .then((res) => {
        alert(res.data.msg);
    })
    .catch((err) => {
        console.log("Add favourite error:", err);
        alert("Error while adding favourite. Please login again.");
    });
}

  const fetchRating = (vendoremail: string) => {
    axios.get(`${API_URL}/ratings/show-rating`, {
      params: {
        vendoremail: vendoremail
      }
    })
      .then((res) => {
        if (res.data.status) {
          setVendorRatings((prev) => ({
            ...prev,
            [vendoremail]: res.data.msg
          }));
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const selectClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-slate-700 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:flex-row">

        {/* Filter sidebar */}
        <aside className="w-full border-b border-slate-200 bg-white p-6 md:w-72 md:shrink-0 md:border-b-0 md:border-r">
          <h1 className="mb-2 text-2xl font-bold text-slate-800">
            Find Services
          </h1>
          <p className="mb-8 text-sm text-slate-500">
            Select your preferences to find vendors.
          </p>

          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              City
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={selectClass}
            >
              <option value="">Select City</option>
              {cities.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Sel.Event
            </label>
            <select
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className={selectClass}
            >
              <option value="">Select Event</option>
              {events.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="mb-7">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Services
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={selectClass}
              disabled={!event} //the dropdown will remain disabled until an event is selected.

            >
              <option value="">Select Service</option>
              {services.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <button
            onClick={doSearch}
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 hover:from-blue-700 hover:via-blue-800 hover:to-purple-700 text-white text-xl font-bold py-3 shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </aside>

        {/* Results section */}
        <main className="min-w-0 flex-1 bg-slate-50 p-6 md:p-8">
          
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              Available Vendors
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore vendors matching your selection.
            </p>
          </div>

          {message && (
            <p className="mb-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
              {message}
            </p>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((item) => (

              <div
                key={item._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Shop image */}
                {item.shoppicurl ? (
                  <img
                    src={item.shoppicurl}
                    alt={item.business || "Vendor"}
                    className="h-44 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-44 items-center justify-center bg-slate-100 text-sm text-slate-400">
                    No shop image available
                  </div>
                )}

                <div className="p-5">
                  <h3 className="text-xl font-bold text-slate-800">
                    {item.business || "Business"}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Owner: {item.name || "Not provided"}
                  </p>

                  <p className="mt-3 text-sm text-slate-600">
                    📍 {[item.area, item.city].filter(Boolean).join(", ")}
                  </p>

                  {item.address && (
                    <p className="mt-1 text-sm text-slate-500">
                      {item.address}
                    </p>
                  )}

                  {item.estd && (
                    <p className="mt-2 text-sm text-slate-500">
                      Established: {item.estd}
                    </p>
                  )}

                  {/* Average Rating */}
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xl text-yellow-400">★</span>

                    <span className="font-semibold text-slate-700">
                      {vendorRatings[item.emailid || ""]
                        ? vendorRatings[item.emailid || ""].averageRating.toFixed(1)
                        : "No ratings"}
                    </span>

                    {vendorRatings[item.emailid || ""] && (
                      <span className="text-sm text-slate-500">
                        ({vendorRatings[item.emailid || ""].totalRatings} ratings)
                      </span>
                    )}
                  </div>

                  {/* Categories */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {Array.isArray(item.selcate) &&
                      item.selcate.map((category) => (
                        <span
                          key={category}
                          className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                        >
                          {category}
                        </span>
                      ))}
                  </div>

                  {/* Contact details */}
                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                    {item.contact && <p>☎ {item.contact}</p>}

                    {item.emailid && (
                      <p className="break-all">✉ {item.emailid}</p>
                    )}

                    {item.website && (
                      <a
                        href={
                          item.website.startsWith("http")
                            ? item.website
                            : `https://${item.website}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="block break-all text-blue-600 hover:underline"
                      >
                        Visit Website ↗
                      </a>
                    )}

                    {item.insta && (
                      <p className="text-sm text-slate-600">
                        Instagram: <span className="font-medium text-pink-600">
                          {item.insta.startsWith("http")
                            ? item.insta.split("/").filter(Boolean).pop()
                            : item.insta}
                        </span>
                      </p>
                    )}

                    {item.certpicurl && (
                      <a
                        href={item.certpicurl}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-emerald-700 hover:underline"
                      >
                        View Certificate ↗
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleLike(item.emailid)}
                      className="mt-3 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      ♥ Like
                    </button>

                  </div>
                </div>

              </div>

            ))}

          </div>

          {results.length === 0 && !message && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <h3 className="font-semibold text-slate-700">
                Find your ideal vendor
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Select a city, event and service to see matching vendors.
              </p>
            </div>

          )}
        </main>


      </div>
    </div>
  );
}

export default SearchServices;
