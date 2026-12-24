import { Box, Button, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";

function Header({ onAdd, onLogout }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 2,
        mb: 3,
      }}
    >
      <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
        Equipment Tracker
      </Typography>
      <Box sx={{ display: "flex", gap: 1 }}>
        <Button color="inherit" onClick={onLogout}>
          Log out
        </Button>
        <Button variant="contained" startIcon={<Add />} onClick={onAdd}>
          Add Item
        </Button>
      </Box>
    </Box>
  );
}

export default Header;
