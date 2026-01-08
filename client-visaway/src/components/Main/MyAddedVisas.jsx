import { Outlet } from "react-router-dom";
import ApprovedVisaCards from "./parts/MyAddedVisas/ApprovedVisaCards";

const MyAddedVisas = () => {
    return (
        <div>
            
            {/* <ApprovedVisaCards/> */}
            <Outlet/>

        </div>
    );
};

export default MyAddedVisas;