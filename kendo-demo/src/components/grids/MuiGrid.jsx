import React from "react";
import { DataGrid } from "@mui/x-data-grid";

const MuiGrid = ({ data }) => {
  const rows = data.map((d) => ({
    id: d.id,
    name: d.full_name,
    job: d.job_title,
    country: d.country,
    phone: d.phone,
  }));

  const columns = [
    { field: "name", headerName: "Name", width: 220 },
    { field: "job", headerName: "Job Title", width: 180 },
    { field: "country", headerName: "Country", width: 120 },
    { field: "phone", headerName: "Phone", width: 150 },
  ];

  return (
    <div className="variant-wrap" style={{ height: 420 }}>
      <DataGrid rows={rows} columns={columns} pageSize={5} />
    </div>
  );
};

export default MuiGrid;
