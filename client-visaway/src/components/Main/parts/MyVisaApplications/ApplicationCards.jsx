import { useContext, useEffect, useState } from "react";
import axiosInstance from "../../../../lib/axiosInstance";
import { AuthContext } from "../../../../Firebase/AuthProvider";
import { Search } from "lucide-react";
import SearchInput from "./Search";

const ApplicationCards = () => {
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (!user) return;

    const fetchVisaData = async () => {
      try {
        const response = await axiosInstance.get(`/users/${user.uid}`);
        setTableData(response.data || []);
        console.log(response.data);
      } catch (err) {
        setError("Failed to load visa data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchVisaData();
  }, [user]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  if (tableData.length === 0) {
    return <div>No visa data available.</div>;
  }

// Search
const handleInputChange = (event) => {
  setQuery(event.target.value);
};

  return (
    <div>
      {/* Search */}
      <form className="flex justify-center items-center mt-10 mb-5 max-w-4xl mx-auto relative">
      <input
        type="text"
        placeholder="Search for the visa you want to see..."
        value={query}
        onChange={handleInputChange}
        className="px-10 py-2 max-w-4xl w-full border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
      />
      <button
        // onClick={handleSearch}
        className="ml-3 px-4 py-2 rounded-full hover:text-blue-700 text-lg absolute right-1 hover:bg-gray-300"
      >
        <Search />
      </button>
    </form>
      {/* Cards */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
        {tableData.filter((item) => {
          return query.toLowerCase() === '' ? item : item.countryName.toLowerCase().includes(query) || item.visaStatus.toLowerCase().includes(query) || item.visaType.toLowerCase().includes(query) || item.applicationMethod.toLowerCase().includes(query) || item.processingTime.toLowerCase().includes(query)
        }).map((item) => (
          <div key={item._id} className="card rounded-3xl bg-base-100 shadow-xl">
            <figure>
              <img
                className="w-full h-[300px] object-cover"
                src={item.countryImage}
              />
            </figure>
            <div className="card-body">
              <h2 className="text-4xl font-bold">{item.countryName}</h2>
              <p className="text-gray-400 mt-[-12px] mb-2">
                Visa approval {item.visaStatus}...
              </p>
              <p>
                <span className="font-semibold">Visa-type:</span>{" "}
                {item.visaType}
              </p>
              <p>
                <span className="font-semibold">Processing Time:</span>{" "}
                {item.processingTime}
              </p>
              <p>
                <span className="font-semibold">Fee:</span> {item.fee}
              </p>
              <p>
                <span className="font-semibold">Validity:</span> {item.validity}
              </p>
              <p>
                <span className="font-semibold">Application Method:</span>{" "}
                {item.applicationMethod}
              </p>
              <h6 className="text-lg font-bold mt-3 ">User Info</h6>
              <p>
                <span className="font-semibold">Applied Date & Time:</span>
                <br /> {item.createdAt}
              </p>
              <p>
                <span className="font-semibold">Applicant's Name:</span> xyz
              </p>
              <p>
                <span className="font-semibold">Applicant's Email:</span>{" "}
                xyz@gmail.com
              </p>
              <div className="w-full mt-5">
                <button className="btn bg-red-300 hover:bg-red-500 hover:text-white text-lg w-full">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApplicationCards;
