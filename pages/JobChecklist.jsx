import React from "react";
import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";

const JobChecklist = () => {
  const job = {
    jobId: "BJJ21072501",
    orderId: "BOJ16072507",
    workstationId: "Approval-ECG",
    eta: "30 Mins",
    temp: "0°C",
    humidity: "0%",
    target: "0/05",
    tools: [
      { name: "Multimeter", serial: "N/A" },
      { name: "Screw driver", serial: "N/A" },
    ],
    consumables: [
      { name: "Screws 1.4", batch: "N/A", expiry: "N/A" },
      { name: "Adhesive Glue", batch: "N/A", expiry: "N/A" },
      { name: "ESD Wrist Strap", batch: "N/A", expiry: "N/A" },
    ],
  };

  return (
    <div className="bg-secondary-200 min-h-screen">
      <Navbar />
      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-8 mt-16">
          {/* Page Title */}
          <div className="flex items-center justify-between mb-6">

  {/* LEFT SIDE */}
  <h2 className="text-2xl font-semibold text-primary-800">
    UNIT ASSEMBLY-CARDIART GENX12i-QA TEST
  </h2>

  <div className="flex items-center gap-8">

    <div>
      <p className="text-tertiary-800">Temperature</p>
      <p className="font-semibold text-primary-800">{job.temp}</p>
    </div>

    <div>
      <p className="text-tertiary-800">Humidity</p>
      <p className="font-semibold text-primary-800">{job.humidity}</p>
    </div>

    

  </div>

</div>
<div className="flex flex-wrap gap-5 p-3 rounded-xl shadow-sm">

  <div className="flex items-center gap-2">
    <p className="text-tertiary-800">Job ID:</p>
    <p className="font-semibold text-primary-800">{job.jobId}</p>
  </div>

  <div className="flex items-center gap-2">
    <p className="text-tertiary-800">Order ID:</p>
    <p className="font-semibold text-primary-800">{job.orderId}</p>
  </div>

  <div className="flex items-center gap-2">
    <p className="text-tertiary-800">Workstation ID:</p>
    <p className="font-semibold text-primary-800">{job.workstationId}</p>
  </div>

  <div className="flex items-center gap-2">
    <p className="text-tertiary-800">ETA:</p>
    <p className="font-semibold text-primary-800">{job.eta}</p>
  </div>

  {/* TARGET FIXED */}
  <div className="flex items-end gap-2">
    <p className="text-tertiary-800">Target:</p>
    <p className="font-semibold text-primary-800">{job.target}</p>
  </div>

</div>
          {/* Job Info
          <div className="bg-white p-6 rounded-xl shadow-sm mb-6 grid grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-tertiary-800">Job ID</p>
              <p className="font-semibold text-primary-800">{job.jobId}</p>
            </div>
            <div>
              <p className="text-tertiary-800">Order ID</p>
              <p className="font-semibold text-primary-800">{job.orderId}</p>
            </div>
            <div>
              <p className="text-tertiary-800">Workstation ID</p>
              <p className="font-semibold text-primary-800">{job.workstationId}</p>
            </div>
            <div>
              <p className="text-tertiary-800">ETA</p>
              <p className="font-semibold text-primary-800">{job.eta}</p>
            </div>
            <div>
              <p className="text-tertiary-800">Temperature</p>
              <p className="font-semibold text-primary-800">{job.temp}</p>
            </div>
            <div>
              <p className="text-tertiary-800">Humidity</p>
              <p className="font-semibold text-primary-800">{job.humidity}</p>
            </div>
            <div>
              <p className="text-tertiary-800">Target</p>
              <p className="font-semibold text-primary-800">{job.target}</p>
            </div>
          </div> */}

          {/* Pre-Checklist */}
<h3 className="text-xl font-semibold text-primary-800 mb-4">
  Pre-Checklist
</h3>

<div className="flex flex-col lg:flex-row gap-6">

  {/* LEFT SIDE - TABLES (50%) */}
 <div className="w-full lg:w-1/2 flex flex-col gap-6">
  {/* TOOLS */}
  <div className="bg-white p-6 rounded-xl shadow-sm">
    <h4 className="text-lg font-semibold text-primary-800 mb-4">
      Tools Required
    </h4>
    <table className="w-full text-sml border">
      <thead>
        <tr className="bg-[#e5e5eb]">
          <th className="p-2 text-left">Yes</th>
          <th className="p-2 text-left">Tool Name</th>
          <th className="p-2 text-left">Serial No.</th>
        </tr>
      </thead>
      <tbody>
        <tr className="border-t">
          <td className="p-2"><input type="checkbox" /></td>
          <td className="p-2">Multimeter</td>
          <td className="p-2"></td>
        </tr>
        <tr className="border-t">
          <td className="p-2"><input type="checkbox" /></td>
          <td className="p-2">Screw driver</td>
          <td className="p-2">N/A</td>
        </tr>
      </tbody>
    </table>
  </div>

  {/* CONSUMABLES */}
  <div className="bg-white p-6 rounded-xl shadow-sm">
    <h4 className="text-lg font-semibold text-primary-800 mb-4">
      Consumables
    </h4>
    <table className="w-full text-sml border">
      <thead>
        <tr className="bg-[#e5e5eb]">
          <th className="p-2 text-left">Yes</th>
          <th className="p-2 text-left">Name</th>
          <th className="p-2 text-left">Batch No.</th>
          <th className="p-2 text-left">Expiry Date</th>
        </tr>
      </thead>
      <tbody>
        <tr className="border-t">
          <td className="p-2"><input type="checkbox" /></td>
          <td className="p-2">Screws 1.4</td>
          <td className="p-2"></td>
          <td className="p-2">N/A</td>
        </tr>
        <tr className="border-t">
          <td className="p-2"><input type="checkbox" /></td>
          <td className="p-2">Adhesive Glue</td>
          <td className="p-2">N/A</td>
          <td className="p-2"></td>
        </tr>
        
      </tbody>
      
    </table>
    {/* SEPARATE BOX (NOT INSIDE TABLE) */}
  <div className="mt-4 flex items-center gap-3 border  p-3 bg-secondary-100">
    <input type="checkbox" className="w-3.5 h-3.5" />
    <span className="text-sml font-medium text-primary-800">
      Electrostatic Discharge (ESD) Wrist Strap
    </span>
  </div>
  </div>
</div>


  {/* RIGHT SIDE - QR (50%) */}
  <div className="w-full lg:w-1/2">
    <div className="h-full min-h-[300px] border-2 border-dashed border-secondary-400 rounded-lg flex items-end justify-center text-secondary-600">
      Scan the QR/Barcode
    </div>
  </div>

</div>

          {/* QR Scan + Continue */}
          <div className="flex justify-end  items-center mt-10 ">

            <button className="bg-tertiary-800 text-white px-6 py-2  rounded-md text-sml">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobChecklist;
