import React, { useRef } from "react";
import { Grid, GridColumn as Column } from "@progress/kendo-react-grid";
import { ExcelExport } from "@progress/kendo-react-excel-export";
import { GridPDFExport } from "@progress/kendo-react-pdf";
import { ButtonGroup, Button } from "@progress/kendo-react-buttons";

const ThemedGrid = ({ data }) => {
  const excelRef = useRef(null);
  const pdfRef = useRef(null);

  return (
    <div className="variant-wrap themed">
      <div className="toolbar">
        <span className="title">Team Performance</span>
        <ButtonGroup>
          <Button onClick={() => excelRef.current.save()}>Export Excel</Button>
          <Button onClick={() => pdfRef.current.save()}>Export PDF</Button>
        </ButtonGroup>
      </div>

      <ExcelExport data={data} ref={excelRef}>
        <GridPDFExport ref={pdfRef} margin="1cm">
          <Grid
            style={{ height: 420 }}
            data={data}
            sortable
            pageable
            groupable
            defaultSort={[{ field: "full_name", dir: "asc" }]}
          >
            <Column field="full_name" title="Name" width={220} />
            <Column field="job_title" title="Job Title" />
            <Column field="target" title="Engagement" width={140} />
            <Column field="budget" title="Budget" width={120} />
            <Column field="rating" title="Rating" width={120} />
          </Grid>
        </GridPDFExport>
      </ExcelExport>
    </div>
  );
};

export default ThemedGrid;
