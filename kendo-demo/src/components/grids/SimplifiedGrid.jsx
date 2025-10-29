import React from "react";
import {
  Grid,
  GridColumn as Column,
  GridToolbar,
  GridSearchBox,
} from "@progress/kendo-react-grid";

const SimplifiedGrid = ({ data }) => {
  return (
    <div className="variant-wrap simple-grid">
      <Grid style={{ height: 400 }} data={data} sortable pageable>
        <GridToolbar>
          <GridSearchBox style={{ width: 220 }} />
        </GridToolbar>
        <Column field="full_name" title="Name" width={220} />
        <Column field="job_title" title="Job Title" />
        <Column field="country" title="Country" width={120} />
        <Column field="phone" title="Phone" />
      </Grid>
    </div>
  );
};

export default SimplifiedGrid;
