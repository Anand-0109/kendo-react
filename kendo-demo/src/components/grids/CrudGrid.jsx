import React, { useState } from "react";
import { Grid, GridColumn as Column } from "@progress/kendo-react-grid";

const CrudGrid = ({ initial }) => {
  const [rows, setRows] = useState(initial);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    full_name: "",
    job_title: "",
    country: "",
    phone: "",
  });

  const startAdd = () => {
    setEditingId("new");
    setForm({ full_name: "", job_title: "", country: "", phone: "" });
  };

  const startEdit = (id) => {
    const row = rows.find((r) => r.id === id);
    setEditingId(id);
    setForm({ ...row });
  };

  const save = () => {
    if (editingId === "new") {
      const nextId = Math.max(0, ...rows.map((r) => r.id)) + 1;
      setRows([...rows, { ...form, id: nextId }]);
    } else {
      setRows(rows.map((r) => (r.id === editingId ? { ...r, ...form } : r)));
    }
    setEditingId(null);
  };

  const remove = (id) => {
    setRows(rows.filter((r) => r.id !== id));
  };

  return (
    <div className="variant-wrap">
      <div className="crud-toolbar">
        <button className="btn" onClick={startAdd}>
          Add Row
        </button>
      </div>

      {editingId && (
        <div className="edit-form">
          <input
            placeholder="Name"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          />
          <input
            placeholder="Job"
            value={form.job_title}
            onChange={(e) => setForm({ ...form, job_title: e.target.value })}
          />
          <input
            placeholder="Country"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
          />
          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <button className="btn" onClick={save}>
            Save
          </button>
          <button className="btn" onClick={() => setEditingId(null)}>
            Cancel
          </button>
        </div>
      )}

      <Grid style={{ height: 360 }} data={rows} pageable>
        <Column field="full_name" title="Name" width={200} />
        <Column field="job_title" title="Job" />
        <Column field="country" title="Country" width={120} />
        <Column field="phone" title="Phone" width={150} />
        <Column
          title="Actions"
          width={160}
          cell={(props) => {
            const row = props.dataItem;
            return (
              <td>
                <button className="btn" onClick={() => startEdit(row.id)}>
                  Edit
                </button>
                <button className="btn" onClick={() => remove(row.id)}>
                  Delete
                </button>
              </td>
            );
          }}
        />
      </Grid>
    </div>
  );
};

export default CrudGrid;
