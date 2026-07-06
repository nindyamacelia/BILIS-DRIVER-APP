import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Wifi, Gauge, LogOut, ChevronRight, ArrowLeft, RefreshCw } from "lucide-react";
import { EndShiftSheet } from "./EndShiftSheet";
import type { BusOption } from "./BusSelectionScreen";

const ROWS = ["A", "B", "C", "D", "E"];
const COLS = 4;

function makeSeatId(row: string, col: number) {
  return `${row}${col}`;
}

function SeatIcon({ occupied, disabled }: { occupied: boolean; disabled: boolean }) {
  const fill = disabled ? "#D1D5DB" : occupied ? "#EF4444" : "#22C55E";
  const dark = disabled ? "#9CA3AF" : occupied ? "#B91C1C" : "#16A34A";

  return (
    <svg width="40" height="44" viewBox="0 0 40 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Backrest */}
      <rect x="4" y="2" width="32" height="22" rx="6" fill={fill} />
      {/* Backrest shading */}
      <rect x="4" y="18" width="32" height="6" rx="3" fill={dark} opacity="0.35" />
      {/* Left armrest */}
      <rect x="1" y="20" width="7" height="14" rx="3.5" fill={dark} opacity="0.6" />
      {/* Right armrest */}
      <rect x="32" y="20" width="7" height="14" rx="3.5" fill={dark} opacity="0.6" />
      {/* Seat cushion */}
      <rect x="8" y="22" width="24" height="16" rx="5" fill={fill} />
      {/* Cushion crease */}
      <line x1="20" y1="24" x2="20" y2="36" stroke={dark} strokeWidth="1.2" strokeOpacity="0.2" />
      {/* Legs */}
      <rect x="9" y="37" width="5" height="6" rx="2" fill={dark} opacity="0.5" />
      <rect x="26" y="37" width="5" height="6" rx="2" fill={dark} opacity="0.5" />
    </svg>
  );
}

interface Driver {
  name: string;
  initials: string;
  route: string;
  busNumber: string;
}

const MOCK_DRIVER: Driver = {
  name: "Budi Santoso",
  initials: "BS",
  route: "Route A — Gate 1 → Library",
  busNumber: "Bus #04",
};

function formatDuration(seconds: number) {
  const h = Math.floor(seconds / 3600).toString().padStart(2, "0");
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function getSeatStatus(taken: number, capacity: number) {
  const pct = taken / capacity;
  if (pct >= 0.9) return { label: "FULL", bg: "#FEE2E2", text: "#DC2626" };
  if (pct >= 0.5) return { label: "FILLING UP", bg: "#FEF3C7", text: "#D97706" };
  return { label: "AVAILABLE", bg: "#DCFCE7", text: "#16A34A" };
}

// Pulsing green dot
function PulseDot() {
  return (
    <span style={{ position: "relative", display: "inline-flex", width: 10, height: 10 }}>
      <span
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          backgroundColor: "#16A34A",
          animation: "pulse-ring 1.5s ease-out infinite",
          opacity: 0.5,
        }}
      />
      <span
        style={{
          position: "relative",
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: "#16A34A",
        }}
      />
    </span>
  );
}

interface ProfileSheetProps {
  open: boolean;
  driver: Driver;
  bus: BusOption;
  onClose: () => void;
  onChangeBus: () => void;
  onLogout: () => void;
}

function ProfileSheet({ open, driver, bus, onClose, onChangeBus, onLogout }: ProfileSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="bd"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 20px",
          }}
        >
          <motion.div
            key="ps"
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 340,
              backgroundColor: "#FFFFFF",
              borderRadius: 20,
              padding: "28px 24px 24px",
              boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
            }}
          >
            {/* Avatar centered */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  backgroundColor: "#E8F3FC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 22,
                  color: "#1A73C8",
                  marginBottom: 12,
                }}
              >
                {driver.initials}
              </div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 17, color: "#1A1F2E", textAlign: "center" }}>
                {driver.name}
              </div>
              <div style={{ fontSize: 13, color: "#6B7280", fontFamily: "'Inter', sans-serif", marginTop: 4, textAlign: "center" }}>
                {bus.route}
              </div>
              <div style={{ fontSize: 12, color: "#B0B8C1", fontFamily: "'Inter', sans-serif", marginTop: 2, textAlign: "center" }}>
                {bus.number}
              </div>
            </div>

            <div style={{ height: 1, backgroundColor: "#E2E8EE", marginBottom: 16 }} />

            {/* Change Bus */}
            <button
              onClick={onChangeBus}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                width: "100%",
                height: 48,
                background: "none",
                border: "1.5px solid #E2E8EE",
                borderRadius: 12,
                cursor: "pointer",
                transition: "background-color 150ms",
                marginBottom: 10,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#F7F9FB")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <RefreshCw size={15} color="#1A73C8" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#1A73C8", fontWeight: 600 }}>
                Change Bus
              </span>
            </button>

            {/* Log Out */}
            <button
              onClick={onLogout}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                width: "100%",
                height: 48,
                background: "none",
                border: "1.5px solid #FCA5A5",
                borderRadius: 12,
                cursor: "pointer",
                transition: "background-color 150ms",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FEF2F2")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <LogOut size={16} color="#DC2626" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#DC2626", fontWeight: 600 }}>
                Log Out
              </span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface HomeScreenProps {
  bus: BusOption;
  onBack: () => void;
  onLogout: () => void;
}

export function HomeScreen({ bus, onBack, onLogout }: HomeScreenProps) {
  const SEAT_CAPACITY = bus.capacity;
  const [isOnShift, setIsOnShift] = useState(false);
  const [occupiedSeats, setOccupiedSeats] = useState<Set<string>>(new Set());
  const [shiftSeconds, setShiftSeconds] = useState(0);
  const [showEndSheet, setShowEndSheet] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [gpsSignal] = useState<"Strong" | "Weak" | "No Signal">("Strong");

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speedRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startShift = useCallback(() => {
    setIsOnShift(true);
    setShiftSeconds(0);
    setSpeed(18);
    timerRef.current = setInterval(() => setShiftSeconds((s) => s + 1), 1000);
    speedRef.current = setInterval(() => {
      setSpeed(Math.round(10 + Math.random() * 40));
    }, 3000);
  }, []);

  const endShift = useCallback(() => {
    setIsOnShift(false);
    setShiftSeconds(0);
    setOccupiedSeats(new Set());
    setSpeed(0);
    setShowEndSheet(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (speedRef.current) clearInterval(speedRef.current);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (speedRef.current) clearInterval(speedRef.current);
    };
  }, []);

  const seatsTaken = occupiedSeats.size;
  const status = getSeatStatus(seatsTaken, SEAT_CAPACITY);

  function toggleSeat(id: string) {
    if (!isOnShift) return;
    setOccupiedSeats((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const cardStyle: React.CSSProperties = {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 1px 8px rgba(0,0,0,0.04)",
    marginBottom: 16,
  };

  const sectionLabelStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontSize: 11,
    fontWeight: 600,
    color: "#6B7280",
    letterSpacing: "0.8px",
    textTransform: "uppercase" as const,
    marginBottom: 14,
  };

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
      <div style={{ width: "100%", maxWidth: 390 }}>

        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 20px 12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <AnimatePresence>
              {!isOnShift && (
                <motion.button
                  key="back"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.18 }}
                  onClick={onBack}
                  title="Back to bus selection"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    border: "1.5px solid #E2E8EE",
                    backgroundColor: "#FFFFFF",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <ArrowLeft size={15} color="#6B7280" />
                </motion.button>
              )}
            </AnimatePresence>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 16,
                color: "#6B7280",
              }}
            >
              Bilis Tracker
            </div>
          </div>

          <button
            onClick={() => setShowProfile(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px 8px",
              borderRadius: 10,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                backgroundColor: "#E8F3FC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 13,
                color: "#1A73C8",
              }}
            >
              {MOCK_DRIVER.initials}
            </div>
            <span style={{ fontSize: 13, color: "#1A1F2E", fontWeight: 600 }}>
              {MOCK_DRIVER.name.split(" ")[0]}
            </span>
            <ChevronRight size={14} color="#B0B8C1" />
          </button>
        </div>

        {/* Main content */}
        <div style={{ padding: "4px 20px 20px" }}>

          {/* ── Shift Toggle Card ── */}
          <div style={cardStyle}>
            <div style={sectionLabelStyle}>Shift Status</div>

            <motion.button
              onClick={() => {
                if (!isOnShift) startShift();
                else setShowEndSheet(true);
              }}
              animate={{
                backgroundColor: "#1A73C8",
                color: "#FFFFFF",
                borderColor: "#1A73C8",
                opacity: isOnShift ? 1 : 0.85,
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: 72,
                border: "1.5px solid",
                borderRadius: 12,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 15,
                letterSpacing: "0.5px",
                cursor: "pointer",
                boxShadow: "0 2px 12px rgba(26,115,200,0.25)",
              }}
            >
              {isOnShift ? "ON SHIFT — TAP TO END" : "START SHIFT"}
            </motion.button>

            {/* Shift timer */}
            <AnimatePresence>
              {isOnShift && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: "hidden" }}
                >
                  <div
                    style={{
                      textAlign: "center",
                      marginTop: 12,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 600,
                      fontSize: 22,
                      color: "#1A73C8",
                      letterSpacing: "2px",
                    }}
                  >
                    {formatDuration(shiftSeconds)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Route metadata */}
            <div
              style={{
                display: "flex",
                gap: 6,
                marginTop: 12,
                fontSize: 12,
                color: "#6B7280",
              }}
            >
              <span>{bus.route}</span>
              <span style={{ color: "#E2E8EE" }}>·</span>
              <span>{bus.number}</span>
            </div>
          </div>

          {/* ── Seat Occupancy Card ── */}
          <div style={cardStyle}>
            {/* Header row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={sectionLabelStyle}>Seat Occupancy</div>
              {/* Count + badge */}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  color: isOnShift ? "#1A1F2E" : "#B0B8C1",
                }}>
                  {isOnShift ? seatsTaken : "—"}
                  <span style={{ fontWeight: 400, fontSize: 13, color: "#6B7280" }}> / {SEAT_CAPACITY}</span>
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isOnShift ? status.label : "off"}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      backgroundColor: isOnShift ? status.bg : "#F7F9FB",
                      color: isOnShift ? status.text : "#B0B8C1",
                      borderRadius: 8,
                      padding: "4px 10px",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: 10,
                      letterSpacing: "0.8px",
                      textTransform: "uppercase" as const,
                    }}
                  >
                    {isOnShift ? status.label : "—"}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Legend */}
            <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
              {[
                { color: "#22C55E", label: "Available" },
                { color: "#EF4444", label: "Occupied" },
                { color: "#D1D5DB", label: "Off shift" },
              ].map(({ color, label }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: color, display: "inline-block" }} />
                  <span style={{ fontSize: 11, color: "#6B7280", fontFamily: "'Inter', sans-serif" }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Seat map */}
            <div style={{ overflowX: "auto" }}>
              {/* Column headers */}
              <div style={{ display: "flex", alignItems: "center", marginBottom: 4, paddingLeft: 24 }}>
                <div style={{ display: "grid", gridTemplateColumns: "40px 8px 40px 20px 40px 8px 40px", gap: 0, width: "100%" }}>
                  {["1", "2", "", "3", "4"].map((label, i) => (
                    <div key={i} style={{ textAlign: "center", fontSize: 11, color: "#B0B8C1", fontFamily: "'Inter', sans-serif", gridColumn: [1,2,3,5,6,7][i] }}>
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Rows */}
              {ROWS.map((row) => (
                <div
                  key={row}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: 6,
                    gap: 4,
                  }}
                >
                  {/* Row label */}
                  <div style={{
                    width: 20,
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#6B7280",
                    fontFamily: "'Inter', sans-serif",
                    textAlign: "center",
                    flexShrink: 0,
                  }}>
                    {row}
                  </div>

                  {/* Left 2 seats */}
                  <div style={{ display: "flex", gap: 4 }}>
                    {[0, 1].map((col) => {
                      const id = makeSeatId(row, col);
                      const occupied = occupiedSeats.has(id);
                      return (
                        <motion.button
                          key={id}
                          onClick={() => toggleSeat(id)}
                          disabled={!isOnShift}
                          whileTap={isOnShift ? { scale: 0.9 } : {}}
                          style={{
                            background: "none",
                            border: "none",
                            padding: 0,
                            cursor: isOnShift ? "pointer" : "default",
                            borderRadius: 6,
                            display: "flex",
                            outline: "none",
                          }}
                          title={`Seat ${id} — ${occupied ? "Occupied" : "Available"}`}
                        >
                          <SeatIcon occupied={occupied} disabled={!isOnShift} />
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Aisle */}
                  <div style={{ width: 16, flexShrink: 0 }} />

                  {/* Right 2 seats */}
                  <div style={{ display: "flex", gap: 4 }}>
                    {[2, 3].map((col) => {
                      const id = makeSeatId(row, col);
                      const occupied = occupiedSeats.has(id);
                      return (
                        <motion.button
                          key={id}
                          onClick={() => toggleSeat(id)}
                          disabled={!isOnShift}
                          whileTap={isOnShift ? { scale: 0.9 } : {}}
                          style={{
                            background: "none",
                            border: "none",
                            padding: 0,
                            cursor: isOnShift ? "pointer" : "default",
                            borderRadius: 6,
                            display: "flex",
                            outline: "none",
                          }}
                          title={`Seat ${id} — ${occupied ? "Occupied" : "Available"}`}
                        >
                          <SeatIcon occupied={occupied} disabled={!isOnShift} />
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Live Status Card ── */}
          <div style={{ ...cardStyle, marginBottom: 0 }}>
            <div style={sectionLabelStyle}>Live Status</div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 8,
              }}
            >
              {/* GPS Signal */}
              <div style={{ textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                  <Wifi
                    size={18}
                    color={isOnShift ? "#16A34A" : "#B0B8C1"}
                    strokeWidth={1.5}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: 13,
                    color: isOnShift ? "#1A1F2E" : "#B0B8C1",
                    marginBottom: 3,
                  }}
                >
                  {isOnShift ? gpsSignal : "—"}
                </div>
                <div style={{ fontSize: 11, color: "#6B7280" }}>GPS Signal</div>
              </div>

              {/* Transmitting */}
              <div style={{ textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 6, height: 18 }}>
                  {isOnShift ? <PulseDot /> : (
                    <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#B0B8C1", display: "inline-block" }} />
                  )}
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: 13,
                    color: isOnShift ? "#16A34A" : "#B0B8C1",
                    marginBottom: 3,
                  }}
                >
                  {isOnShift ? "Live" : "Off"}
                </div>
                <div style={{ fontSize: 11, color: "#6B7280" }}>Transmitting</div>
              </div>

              {/* Speed */}
              <div style={{ textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                  <Gauge
                    size={18}
                    color={isOnShift ? "#1A73C8" : "#B0B8C1"}
                    strokeWidth={1.5}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: 13,
                    color: isOnShift ? "#1A1F2E" : "#B0B8C1",
                    marginBottom: 3,
                  }}
                >
                  {isOnShift ? `${speed} km/h` : "—"}
                </div>
                <div style={{ fontSize: 11, color: "#6B7280" }}>Speed</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* End Shift confirmation sheet */}
      <EndShiftSheet
        open={showEndSheet}
        onConfirm={endShift}
        onCancel={() => setShowEndSheet(false)}
      />

      {/* Profile / logout sheet */}
      <ProfileSheet
        open={showProfile}
        driver={MOCK_DRIVER}
        bus={bus}
        onClose={() => setShowProfile(false)}
        onChangeBus={() => { setShowProfile(false); onBack(); }}
        onLogout={() => {
          setShowProfile(false);
          onLogout();
        }}
      />

      <style>{`
        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: 0.5; }
          70%  { transform: scale(2.2); opacity: 0; }
          100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
