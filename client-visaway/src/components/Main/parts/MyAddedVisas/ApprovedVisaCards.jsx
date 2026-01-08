import { useContext, useEffect, useState } from "react";
import axiosInstance from "../../../../lib/axiosInstance";
import { AuthContext } from "../../../../Firebase/AuthProvider";
import { useLoaderData, useNavigate } from "react-router-dom";
import axios from "axios";

const ApprovedVisaCards = () => {
  const navigate = useNavigate();
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user } = useContext(AuthContext);
  console.log(tableData)
  const dataLoader = useLoaderData()
  // console.log(dataLoader)

  useEffect(() => {
    if (!user) return;

    const fetchVisaData = async () => {
      try {
        const response = await axiosInstance.get(`/accepted/${user.uid}`);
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
    return <div>No visa data available...</div>;
  }

  //   Handle Update
  const handleUpdate = (id) => {
    navigate(`${id}`);
  };



  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
      {tableData.map((item, index) => (
        <div className="card w-full bg-base-100 image-full shadow-xl">
          <figure>
            <img src={item.countryImage} alt="Shoes" />
          </figure>
          <div className="card-body">
            <div className="flex items-center">
              <h2 className="card-title text-4xl w-full">{item.countryName}</h2>
              <p className="text-xs font-semibold text-green-600 bg-green-50 rounded h-fit py-1.5 px-5 hover:bg-green-600 hover:text-white flex items-center justify-center gap-1">
                {" "}
                <span>Visa</span> <span>{item.visaStatus}</span>{" "}
              </p>
            </div>
            <hr className="mb-3 border-1 border-gray-400" />
            <p>
              <span className="font-bold">Visa-type: </span>
              {item.visaType}
            </p>
            <p>
              <span className="font-bold">Processing time: </span>
              {item.processingTime}
            </p>
            <p>
              <span className="font-bold">Fee: </span>
              {item.fee}
            </p>
            <p>
              <span className="font-bold">Validity: </span>
              {item.validity}
            </p>
            <p>
              <span className="font-bold">Application Method: </span>
              {item.applicationMethod}
            </p>

            <div className="card-actions justify-end mt-5">
              <button
                onClick={() => handleUpdate(item._id)}
                className="btn btn-primary"
              >
                Update
              </button>
              <button 
              className="btn btn-primary">Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ApprovedVisaCards;
