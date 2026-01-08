import { useLoaderData, useNavigate } from "react-router-dom";

const ViewDetails = () => {
  const navigate = useNavigate()
  const loadData = useLoaderData()

  const { countryImage,countryName,visaType, processingTime,description,ageRestriction,fee,validity,createdAt,updatedAt,visaStatus} = loadData.data

  const handleNavigate = () => {
    navigate("/all_visas")
  }
  // return
  return (
    <div>
      <div className="card card-compact bg-base-100  shadow-xl max-w-4xl mx-auto">
        <figure>
          <img
          className="h-[400px] w-full object-cover"
            src={countryImage}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <div className="px-5">
          <div className="flex flex-col-reverse justify-start">
            <h2 className="text-4xl font-bold mt-2">{countryName}</h2>
            <div>
            {
              visaStatus == "pending" ? <p className="bg-red-600 w-fit h-fit py-[2px] px-5 rounded-full text-white font-bold">{visaStatus}</p> : <p className="bg-green-600 w-fit py-[2px] px-5 rounded-full text-white font-bold">{visaStatus}</p>
            }
            </div>

          </div>
          <p className="text-gray-500">{description}</p>
          <hr className="mb-5" />
          <div className="flex flex-col gap-1 mb-5">
          <p><span className="font-bold">Visa Type: </span>{visaType}</p>
          <p><span className="font-bold">Processing Time: </span>{processingTime}</p>
          <p><span className="font-bold">Age Restriction: </span>{ageRestriction}</p>
          <p><span className="font-bold">Validity: </span>{validity}</p>
          <p><span className="font-bold">Fee<span className="font-medium">(paid)</span>: </span>{fee}</p>
          </div>
          
          <div className="flex flex-col justify-start text-xs text-gray-400">
          <p>Posted at {createdAt}</p>
          <p>Updated at {updatedAt}</p>
          </div>
          </div>

          <div className="card-actions w-full mt-5">
            <button onClick={handleNavigate} className="btn btn-primary w-full">Return to All Visas</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetails;
