import React from "react";

/* Announcement bar component */
const AnnouncementBar: React.FC<{
  onClose?: () => void;
  announcements?: { message: string; type?: "info" | "success" | "warning" | "error" }[];
}> = ({
  onClose,
  announcements,
}) => {
  /* Default announcement if none provided */
  const defaultAnnouncement =
    "DevByAi v0.1.0 is now available with 10 MCP tools, 211 tests passing, and CLI/Desktop/Web/Chat products.";

  const message =
    announcements && announcements.length > 0
      ? announcements[0].message
      : defaultAnnouncement;
  const type = announcements?.[0]?.type || "info";

  const variantStyles = {
    info: {
      background: "rgba(99, 102, 241, 0.1)",
      color: "#6366F1",
      borderColor: "rgba(99, 102, 241, 0.3)",
    },
    success: {
      background: "rgba(16, 185, 129, 0.1)",
      color: "#10B981",
      borderColor: "rgba(16, 185, 129, 0.3)",
    },
    warning: {
      background: "rgba(245, 158, 11, 0.1)",
      color: "#F59E0B",
      borderColor: "rgba(245, 158, 11, 0.3)",
    },
    error: {
      background: "rgba(248, 113, 113, 0.1)",
      color: "#F87171",
      borderColor: "rgba(248, 113, 113, 0.3)",
    },
  };

  const styles = variantStyles[type] || variantStyles.info;

  return (
    <section
      style={{
        background: styles.background,
        border: `1px solid ${styles.borderColor}`,
        borderRadius: "8px",
        padding: "1.5rem",
        marginBottom: "2rem",
        color: styles.color,
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h3
          style={{
            margin: "0 0 0.5rem 0",
            fontSize: "1.2rem",
          }}
        >
          {message}
        </h3>

        {onClose && (
          <button
            style={{
              marginLeft: "auto",
              background: "transparent",
              border: "none",
              color: "currentColor",
              cursor: "pointer",
              fontSize: "0.75rem",
              padding: "0",
            }}
            onClick={onClose}
          >
            ✕
          </button>
        )}
      </div>
    </section>
  );
};

export { AnnouncementBar };