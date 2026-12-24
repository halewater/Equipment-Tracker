import { Box, Paper, Typography } from "@mui/material";

function SummaryCard({ title, count, note, status }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, minHeight: 112 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Typography color="text.secondary">{title}</Typography>
        {status && (
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              bgcolor: `${status.color}.main`,
            }}
          />
        )}
      </Box>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        {count}
      </Typography>
      {note && <Typography color="text.secondary">{note}</Typography>}
    </Paper>
  );
}

export default SummaryCard;
