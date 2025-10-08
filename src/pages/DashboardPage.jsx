import LeftNavbar from "../components/LeftNavbar";
import "./dash.css";


export default function DashboardPage(){
    return (
        <div className="dashboard">
            <div className="leftNavbar">
                <LeftNavbar />
            </div>
         
            <h1 className="title">Dashboard</h1>
        </div>
    )
}