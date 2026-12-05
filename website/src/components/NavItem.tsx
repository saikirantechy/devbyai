import React from "react";

interface NavItem {
  title: string;
  path: string;
  adminOnly?: boolean;
  icon?: string;
}

/* Premium navigation item component with hover effects */
const NavItem: React.FC<{
  items: NavItem[];
  onLogin?: (password: string) => void;
  onLogout?: () => void;
  isAdmin?: boolean;
  setIsAdmin?: (value: boolean) => void;
}> = ({
  items,
  onLogin,
  onLogout,
  isAdmin,
  setIsAdmin,
}) => {
  const [adminLoggedIn, setAdminLoggedIn] = React.useState<boolean>(
    !!isAdmin
  );

  const login = (password: string) => {
    setAdminLoggedIn(password === "devbyai-admin-2026");
    if (onLogin) onLogin(password);
  };
  const logout = () => {
    setAdminLoggedIn(false);
    if (onLogout) onLogout();
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "1rem 1.5rem",
        background: "#0f0f23",
        color: "#fff",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
          <span
            style={{
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
            }}
          >
            DEVBYAI
          </span>
        </span>

        <span
          style={{
            color: "rgba(255, 255, 255, 0.6)",
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          v0.1.0
        </span>
      </div>

      <ul
        style={{
          display: "flex",
          gap: "1rem",
          marginLeft: "auto",
          padding: "0",
          alignItems: "center",
        }}
      >
        {items.map((item) => {
          const isAdminItem = item.adminOnly;
          const showAdmin =
            isAdminItem && !adminLoggedIn ? "login" : "show";

          /* Show admin login if admin-only item and not logged in */
          if (isAdminItem && !adminLoggedIn) {
            return (
              <li key={item.path} style={{ listStyle: "none" }}>
                <div style={{ textAlign: "center", margin: "2rem 0" }}>
                  <h3>Admin Area</h3>
                  <p>Enter admin password to access management features:</p>
                  <input
                    type="password"
                    ref={(ref) => {
                      (ref as HTMLInputElement).focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") login((ref as HTMLInputElement).value);
                    }}
                  />
                </div>
              </li>
            );
          }

          return (
            <li key={item.path} style={{ listStyle: "none" }}>
              <a
                href={item.path}
                style={{
                  textDecoration: "none",
                  color: "rgba(255, 255, 255, 0.8)",
                  fontWeight: adminLoggedIn && item.adminOnly ? "bold" : "500",
                  fontSize: "0.875rem",
                  transition: "color 0.3s",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "6px",
                  background: adminLoggedIn && item.adminOnly
                    ? "rgba(255, 255, 255, 0.1)"
                    : "transparent",
                }}
              >
                <span
                  style={{
                    verticalAlign: "middle",
                    fontSize: "1rem",
                    marginRight: "0.25rem",
                  }}
                >
                  {item.icon}
                </span>
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>

      {/* Admin status */}
      {adminLoggedIn && (
        <span style={{ marginLeft: "auto", color: "#FFD700", fontWeight: "bold", fontSize: "0.75rem" }}>
          ✅ Admin
        </span>
      )}

      {adminLoggedIn && (
        <button
          onClick={() => logout()}
          style={{
            background: "transparent",
            border: "none",
            color: "#FFD700",
            cursor: "pointer",
            fontSize: "0.75rem",
            padding: "0",
          }}
        >
          Logout
        </button>
      )}

      {/* GitHub link */}
      <a
        href="https://github.com/saikirantechy/devbyai"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          marginLeft: "auto",
          color: "#FFD700",
          fontWeight: "500",
          fontSize: "0.75rem",
          textDecoration: "none",
        }}
      >
        ⬗ GitHub
      </a>
    </nav>
  );
};

export { NavItem };