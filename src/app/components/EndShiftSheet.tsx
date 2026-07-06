import { motion, AnimatePresence } from "motion/react";
import { Bus } from "lucide-react";

interface EndShiftSheetProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function EndShiftSheet({ open, onConfirm, onCancel }: EndShiftSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onCancel}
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
          {/* Modal — stop click propagation so clicking inside doesn't close */}
          <motion.div
            key="modal"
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
            {/* Icon */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: "#FEE2E2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Bus size={28} color="#DC2626" strokeWidth={1.5} />
              </div>
            </div>

            {/* Title */}
            <div
              style={{
                textAlign: "center",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 20,
                color: "#1A1F2E",
                marginBottom: 8,
              }}
            >
              End your shift?
            </div>

            {/* Body */}
            <div
              style={{
                textAlign: "center",
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                color: "#6B7280",
                lineHeight: 1.6,
                marginBottom: 24,
              }}
            >
              The bus will be removed from the passenger map.
            </div>

            {/* Buttons */}
            <button
              onClick={onConfirm}
              style={{
                display: "block",
                width: "100%",
                height: 52,
                backgroundColor: "#DC2626",
                border: "none",
                borderRadius: 12,
                color: "#FFFFFF",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 15,
                cursor: "pointer",
                marginBottom: 10,
                transition: "background-color 150ms",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#B91C1C")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#DC2626")}
            >
              End Shift
            </button>

            <button
              onClick={onCancel}
              style={{
                display: "block",
                width: "100%",
                height: 52,
                backgroundColor: "transparent",
                border: "1.5px solid #E2E8EE",
                borderRadius: 12,
                color: "#1A1F2E",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                transition: "background-color 150ms",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#F7F9FB")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              Keep Driving
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
