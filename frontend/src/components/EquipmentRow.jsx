import { Chip, IconButton, TableCell, TableRow } from "@mui/material";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";

export const STATUSES = {
  Available: { label: "Available", color: "success" },
  "In Use": { label: "In use", color: "primary" },
  Maintenance: { label: "In maintenance", color: "warning" },
};

function EquipmentRow({ item, onEdit, onDelete }) {
  return (
    <TableRow hover>
      <TableCell sx={{ fontWeight: 700 }}>{item.name}</TableCell>
      <TableCell sx={{ display: { xs: "none", sm: "table-cell" } }}>
        {item.type}
      </TableCell>
      <TableCell>
        <Chip
          label={STATUSES[item.status].label}
          color={STATUSES[item.status].color}
        />
      </TableCell>
      <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
        <IconButton aria-label="Edit" onClick={() => onEdit(item)}>
          <EditOutlined />
        </IconButton>
        <IconButton aria-label="Delete" onClick={() => onDelete(item)}>
          <DeleteOutlined />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}

export default EquipmentRow;
