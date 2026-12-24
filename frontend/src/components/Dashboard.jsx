import { useEffect, useState } from "react";
import { Alert, AlertTitle, Container } from "@mui/material";
import { io } from "socket.io-client";
import api, { API_URL } from "../api";
import Header from "./Header";
import StatusSummary from "./StatusSummary";
import EquipmentTable from "./EquipmentTable";
import EquipmentForm from "./EquipmentForm";

function Dashboard({ onLogout, onSessionEnd }) {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [error, setError] = useState("");

  function handleError(error) {
    if (error.status === 401) {
      onSessionEnd();
    } else {
      setError(error.response?.data?.message || "Something went wrong");
    }
  }

  async function loadItems() {
    try {
      const response = await api.get("/equipment");
      setItems(response.data);
      setError("");
    } catch (error) {
      handleError(error);
    }
  }

  useEffect(() => {
    loadItems();

    const socket = io(API_URL, { withCredentials: true });

    socket.on("statusChanged", ({ id, status }) => {
      setItems((currentItems) =>
        currentItems.map((item) =>
          item._id === id ? { ...item, status } : item,
        ),
      );
    });

    socket.io.on("reconnect", loadItems);

    socket.on("connect_error", (error) => {
      if (error.message === "Please log in") onSessionEnd();
    });

    socket.on("disconnect", (reason) => {
      if (reason === "io server disconnect") onSessionEnd();
    });

    return () => socket.disconnect();
  }, []);

  async function saveItem(item) {
    const data = {
      name: item.name,
      type: item.type,
      status: item.status,
    };

    try {
      if (item._id) {
        await api.put(`/equipment/${item._id}`, data);
      } else {
        await api.post("/equipment", data);
      }

      setSelectedItem(null);
      loadItems();
    } catch (error) {
      handleError(error);
    }
  }

  async function deleteItem(item) {
    if (!window.confirm(`Delete ${item.name}?`)) return;

    try {
      await api.delete(`/equipment/${item._id}`);
      loadItems();
    } catch (error) {
      handleError(error);
    }
  }

  function closeForm() {
    setSelectedItem(null);
    setError("");
  }

  return (
    <Container sx={{ maxWidth: { lg: 1092 }, py: 4 }}>
      <Header onAdd={() => setSelectedItem({})} onLogout={onLogout} />
      <StatusSummary items={items} />

      {error && (
        <Alert
          severity="error"
          variant="filled"
          onClose={() => setError("")}
          sx={{ mb: 2, borderRadius: 2 }}
        >
          <AlertTitle>Something went wrong</AlertTitle>
          {error}
        </Alert>
      )}

      <EquipmentTable
        items={items}
        onEdit={setSelectedItem}
        onDelete={deleteItem}
      />

      {selectedItem && (
        <EquipmentForm
          item={selectedItem}
          error={error}
          onSave={saveItem}
          onClose={closeForm}
        />
      )}
    </Container>
  );
}

export default Dashboard;
