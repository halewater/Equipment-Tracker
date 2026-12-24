import { Box } from "@mui/material";
import SummaryCard from "./SummaryCard";
import { STATUSES } from "./EquipmentRow";

function StatusSummary({ items }) {
  const countOf = (status) =>
    items.filter((item) => item.status === status).length;

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
        gap: 3,
        mb: 3,
      }}
    >
      <SummaryCard
        title="Total Items"
        count={items.length}
        note="All equipment"
      />
      <SummaryCard
        title="Available"
        count={countOf("Available")}
        status={STATUSES.Available}
      />
      <SummaryCard
        title="In Use"
        count={countOf("In Use")}
        status={STATUSES["In Use"]}
      />
      <SummaryCard
        title="In Maintenance"
        count={countOf("Maintenance")}
        status={STATUSES.Maintenance}
      />
    </Box>
  );
}

export default StatusSummary;
