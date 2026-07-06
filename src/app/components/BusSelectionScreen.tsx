import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bus, Users, MapPin, CheckCircle } from "lucide-react";

export interface BusOption {
  id: string;
  number: string;
  route: string;
  routeShort: string;
  capacity: number;
  status: "available" | "in-use";
}

const BUSES: BusOption[] = [
  {
    id: "bus-01",
    number: "Bus #01",
    route: "Route A — Gate 1 → Library",
    routeShort: "Gate 1 → Library",
    capacity: 20,
    status: "available",
  },
  {
    id: "bus-02",
    number: "Bus #02",
    route: "Route B — Library → Auditorium",
    routeShort: "Library → Auditorium",
    capacity: 20,
    status: "available",
  },
  {
    id: "bus-03",
    number: "Bus #03",
    route: "Route C — Gate 2 → Faculty of Science",
    routeShort: "Gate 2 → Faculty of Science",
    capacity: 20,
    status: "in-use",
  },
  {
    id: "bus-04",
    number: "Bus #04",
    route: "Route D — Auditorium → Gate 3",
    routeShort: "Auditorium → Gate 3",
    capacity: 20,
    status: "available",
  },
];

interface BusSelectionScreenProps {
  driverName: string;
  onConfirm: (bus: BusOption) => void;
}

export function BusSelectionScreen({ driverName, onConfirm }: BusSelectionScreenProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const selectedBus = BUSES.find((b) => b.id === selected);

  return (
    <div
      style={{
        minHeight: "100dvh",
        backgroundColor: "#F7F9FB",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div style={{ width: "100%", maxWidth: 390, padding: "0 20px 32px" }}>

        {/* Header */}
        <div style={{ paddingTop: 48, paddingBottom: 28 }}>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 24,
              color: "#1A1F2E",
              marginBottom: 6,
            }}
          >
            Select Your Bus
          </div>
          <div style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.6 }}>
            Welcome, <span style={{ color: "#1A73C8", fontWeight: 600 }}>{driverName.split(" ")[0]}</span>. Choose the bus assigned to you for today's shift.
          </div>
        </div>

        {/* Bus list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          {BUSES.map((bus, i) => {
            const isSelected = selected === bus.id;
            const isDisabled = bus.status === "in-use";

            return (
              <motion.button
                key={bus.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.22 }}
                onClick={() => !isDisabled && setSelected(bus.id)}
                disabled={isDisabled}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  width: "100%",
                  backgroundColor: "#FFFFFF",
                  border: `2px solid ${isSelected ? "#1A73C8" : isDisabled ? "#E2E8EE" : "#E2E8EE"}`,
                  borderRadius: 16,
                  padding: "16px 16px",
                  cursor: isDisabled ? "not-allowed" : "pointer",
                  textAlign: "left",
                  boxShadow: isSelected
                    ? "0 0 0 4px rgba(26,115,200,0.1)"
                    : "0 1px 3px rgba(0,0,0,0.06), 0 1px 8px rgba(0,0,0,0.04)",
                  transition: "border-color 150ms, box-shadow 150ms",
                  opacity: isDisabled ? 0.55 : 1,
                  position: "relative",
                }}
              >
                {/* Bus icon */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    backgroundColor: isSelected ? "#E8F3FC" : isDisabled ? "#F3F4F6" : "#F7F9FB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "background-color 150ms",
                  }}
                >
                  <Bus
                    size={22}
                    color={isSelected ? "#1A73C8" : isDisabled ? "#9CA3AF" : "#6B7280"}
                    strokeWidth={1.5}
                  />
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      color: isDisabled ? "#9CA3AF" : "#1A1F2E",
                      marginBottom: 4,
                    }}
                  >
                    {bus.number}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      marginBottom: 6,
                    }}
                  >
                    <MapPin size={11} color="#B0B8C1" />
                    <span style={{ fontSize: 12, color: "#6B7280", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {bus.routeShort}
                    </span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Users size={11} color="#B0B8C1" />
                      <span style={{ fontSize: 12, color: "#6B7280" }}>{bus.capacity} seats</span>
                    </div>

                    {/* Status badge */}
                    <div
                      style={{
                        backgroundColor: bus.status === "available" ? "#DCFCE7" : "#FEE2E2",
                        color: bus.status === "available" ? "#16A34A" : "#DC2626",
                        borderRadius: 6,
                        padding: "2px 8px",
                        fontSize: 10,
                        fontWeight: 600,
                        letterSpacing: "0.5px",
                        textTransform: "uppercase" as const,
                      }}
                    >
                      {bus.status === "available" ? "Available" : "In Use"}
                    </div>
                  </div>
                </div>

                {/* Checkmark */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.15 }}
                      style={{ flexShrink: 0 }}
                    >
                      <CheckCircle size={22} color="#1A73C8" fill="#E8F3FC" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        {/* Confirm button */}
        <motion.button
          animate={{
            opacity: selectedBus ? 1 : 0.4,
          }}
          transition={{ duration: 0.15 }}
          onClick={() => selectedBus && onConfirm(selectedBus)}
          disabled={!selectedBus}
          style={{
            display: "block",
            width: "100%",
            height: 56,
            backgroundColor: "#1A73C8",
            border: "none",
            borderRadius: 12,
            color: "#FFFFFF",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: 15,
            cursor: selectedBus ? "pointer" : "not-allowed",
            transition: "background-color 150ms",
          }}
          onMouseEnter={(e) => {
            if (selectedBus) e.currentTarget.style.backgroundColor = "#0D5AA7";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#1A73C8";
          }}
        >
          {selectedBus ? `Continue with ${selectedBus.number}` : "Select a Bus to Continue"}
        </motion.button>
      </div>
    </div>
  );
}
