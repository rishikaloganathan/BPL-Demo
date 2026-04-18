import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
const Users = () => {

  const jobs = [
    {
      jobId: "BJJ19072501",
      assignee: "Elvin Lewis",
      fgCode: "MECGGENX12I",
      assignedBy: "Jennifer Kathy Elvin Lewis",
      targetQty: 10,
      assignedOn: "11/12/2024",
      startDate: "21/07/2025",
      completed: 0,
      status: "Active",
      product: "UNIT ASSEMBLY-CARDIART GENX12i-QA CARDIART TEST",
      workstation: "ALL",
    },
  ];
  const [loadingId, setLoadingId] = useState(null);
  const [search, setSearch] = useState("");
  const [product, setProduct] = useState("ALL");
  const [workstation, setWorkstation] = useState("ALL");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("ALL");
  const [jobList, setJobList] = useState(jobs);
  const navigate = useNavigate();

const handleStart = (id) => {
  setLoadingId(id);

  setTimeout(() => {
    const updated = jobList.map((job) =>
      job.jobId === id
        ? {
            ...job,
            status:
              job.status === "Active"
                ? "In Progress"
                : "In Progress",
          }
        : job
    );

    setJobList(updated);
    setLoadingId(null);

    navigate(`/job/${id}`);
  }, 1000);
};
  const filteredJobs = jobList.filter((job) => {

    const searchMatch =
      job.jobId.toLowerCase().includes(search.toLowerCase()) ||
      job.assignee.toLowerCase().includes(search.toLowerCase()) ||
      job.fgCode.toLowerCase().includes(search.toLowerCase()) ||
      job.assignedBy.toLowerCase().includes(search.toLowerCase());

    const productMatch = product === "ALL" || job.product === product;

    const workstationMatch =
      workstation === "ALL" || job.workstation === workstation;

    const dateMatch =
      !date || job.startDate === date;

    const statusMatch =
      status === "ALL" || job.status === status;

    return (
      searchMatch &&
      productMatch &&
      workstationMatch &&
      dateMatch &&
      statusMatch
    );
  });

  const clearFilters = () => {
    setSearch("");
    setProduct("ALL");
    setWorkstation("ALL");
    setDate("");
    setStatus("Active");
  };

  return (
    <div className="bg-secondary-200 min-h-screen">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-10">

          <h2 className="text-2xl font-semibold text-primary-800 mt-10 mb-6">
            My Jobs
          </h2>

          <div className="p-5 shadow-sm flex items-center justify-between mb-6">

            {/* Search */}
            <div className="relative w-72">
              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-secondary-400 rounded-xl pl-4 pr-10 py-2 text-sml outline-none"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-5 text-blue" />
            </div>

            <div className="flex items-end gap-4">

              {/* Product */}
             <div className="flex flex-col">
  <label className="text-sml text-secondary-800 mb-1">
    Product
  </label>

  <select
    value={product}
    onChange={(e) => setProduct(e.target.value)}
    className="border border-secondary-400 rounded-full px-4 py-2 text-sml w-40"
  >
    <option value="ALL">ALL</option>
    <option value="Laptop">Laptop</option>
    <option value="Mobile">Mobile</option>
    <option value="Monitor">Monitor</option>
  </select>
</div>

              {/* Workstation */}
              <div className="flex flex-col">
  <label className="text-sml text-secondary-800 mb-1">
    WorkStation
  </label>

  <select
    value={workstation}
    onChange={(e) => setWorkstation(e.target.value)}
    className="border border-secondary-400 rounded-full px-4 py-2 text-sml w-40"
  >
    <option value="ALL">ALL</option>
    <option value="Assembly">Assembly</option>
    <option value="Packing">Packing</option>
    <option value="Testing">Testing</option>
  </select>
</div>

              {/* Date */}
              <div className="flex flex-col">
                <label className="text-sml text-secondary-800 mb-1">
                  Date
                </label>

                <div className="relative">
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="border border-secondary-400 rounded-full px-4 py-2 text-sml pr-8"
                  />
                </div>
              </div>

              {/* Status */}
              <div className="flex flex-col">
                <label className="text-sml text-secondary-800 mb-1">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="border border-secondary-400 rounded-full px-4 py-2 text-sml"
                >
                  <option>ALL</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <button
                onClick={clearFilters}
                className="border border-primary-400 bg-[#c5c5dd] text-primary-700 px-5 py-2 rounded-md text-sml"
              >
                Clear
              </button>

            </div>
          </div>

          {filteredJobs.map((job) => (
  <div
    key={job.jobId}
    className="bg-white p-6 rounded-xl shadow-sm border border-secondary-400 mb-6"
  >

    {/* Top Section */}
    <div className="flex justify-between items-center mb-6">

      {/* Left Side Details */}
      <div className="flex items-center gap-40">

        <div>
          <p className="text-sml text-tertiary-800">Job ID</p>
          <p className="font-semibold text-primary-800">{job.jobId}</p>
        </div>

        <div>
          <p className="text-sml text-tertiary-800">Assignee</p>
          <p className="font-semibold text-primary-800">{job.assignee}</p>
        </div>

        <div>
          <p className="text-sml text-tertiary-800">FG Code</p>
          <p className="font-semibold text-primary-800">{job.fgCode}</p>
        </div>

      </div>

      {/* Right Side Buttons */}
      <div className="flex items-center gap-4">

      <button
  onClick={() => handleStart(job.jobId)}
  disabled={loadingId === job.jobId}
  className={`px-6 py-1 rounded-md text-white flex items-center gap-2 ${
    job.status === "Active"
      ? "bg-green-600"
      : "bg-blue-600"
  }`}
>
  {loadingId === job.jobId ? (
    <>
      <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      Loading...
    </>
  ) : job.status === "Active" ? (
    "Start"
  ) : job.status === "In Progress" ? (
    "Resume"
  ) : (
    "Start"
  )}
</button>

       <div className="flex items-center gap-2 text-sml text-tertiary-800">
  <span
    className={`w-2 h-2 rounded-full ${
      job.status === "Active" ? "bg-red-500" : "bg-green-500"
    }`}
  ></span>

{job.status === "Active"
  ? "Not Start"
  : "Started"}
</div>

      </div>

    </div>

    {/* Job Details Grid */}
    <div className="flex flex-wrap gap-20 text-sml">

  <div>
    <p className="text-tertiary-800">SAP Production Order ID</p>
    <p className="font-semibold text-primary-800">{job.jobId}</p>
  </div>

  <div>
    <p className="text-tertiary-800">Product</p>
    <p className="font-semibold text-primary-800">{job.product}</p>
  </div>

  <div>
    <p className="text-tertiary-800">Assigned by</p>
    <p className="font-semibold text-primary-800">{job.assignedBy}</p>
  </div>

  <div>
    <p className="text-tertiary-800">Assigned On</p>
    <p className="font-semibold text-primary-800">{job.assignedOn}</p>
  </div>

  <div>
    <p className="text-tertiary-800">Target Qty</p>
    <p className="font-semibold text-primary-800">{job.targetQty}</p>
  </div>

  <div>
    <p className="text-tertiary-800">Start Date</p>
    <p className="font-semibold text-primary-800">{job.startDate}</p>
  </div>

  <div>
    <p className="text-tertiary-800 ml-30">Completed</p>
    <p className="font-semibold text-primary-800 ml-30">{job.completed}</p>
  </div>

</div>

  </div>
))}

        </div>
      </div>
    </div>
  );
};

export default Users;