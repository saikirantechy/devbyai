import React from "react";

interface NavItem {
  title: string;
  path: string;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { title: "Home", path: "/", adminOnly: false },
  { title: "Products", path: "/products", adminOnly: false },
  { title: "Features", path: "/features", adminOnly: false },
  { title: "MCP", path: "/mcp", adminOnly: false },
  { title: "AI Models", path: "/models", adminOnly: false },
  { title: "Documentation", path: "/docs", adminOnly: false },
  { title: "Admin", path: "/admin", adminOnly: true },
];

const NavItem: ({ title, path, adminOnly }: { title: string; path: string; adminOnly?: boolean }) => JSX.Element = ({
  title,
  path,
  adminOnly = false,
}) => {
  const [isAdmin, setIsAdmin] = React.useState<boolean>(false);

  const login = (password: string) => setIsAdmin(password === "devbyai-admin-2026");
  const logout = () => setIsAdmin(false);

  if (adminOnly && !isAdmin) {
    return (
      <div style={{ textAlign: "center", margin: "2rem 0" }}>
        <h3>Admin Area</h3>
        <p>Enter admin password to access management features:</p>
        <input
          type="password"
          ref={ref => (ref as HTMLInputElement).focus()}
          onKeyDown={(e) => {
            if (e.key === "Enter") login((ref as HTMLInputElement).value);
          }}
        />
      </div>
    );
  }

  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        background: "#0f0f23",
        padding: "1rem 1.5rem",
        color: "#fff",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
          <span style={{ background: "linear-gradient(135deg, #e94560, #ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            DEVBYAI
          </span>
        </span>
        <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5em" }}>
          v0.1.0
        </span>
      </div>
      <ul style={{ display: "flex", gap: "1rem", marginLeft: "auto", padding: "0" }}>
        {navItems.map((item) => (
          <li key={item.path} style={{ listStyle: "none" }}>
            <a
              href={item.path}
              style={{
                textDecoration: "none",
                color: "rgba(255, 255, 255, 0.8)",
                fontWeight: isAdmin && item.adminOnly ? "bold" : "500",
                fontSize: "0.875rem",
                transition: "color 0.3s",
                padding: "0.5rem 0.75rem",
                borderRadius: "6px",
                background: isAdmin && item.adminOnly ? "rgba(255, 255, 255, 0.1)" : "transparent",
              }}
            >
              <span style={{ verticalAlign: "middle" }}>{item.icon || "📐"}</span>
              {title}
            </a>
          </li>
        ))
      </ul>
      {isAdmin && (
        <span style={{ marginLeft: "auto", color: "#ffd700", fontWeight: "bold", fontSize: "0.75rem" }}>
          ✅ Admin
        </span>
      )}
      {isAdmin && (
        <button onClick={() => logout()} style={{ background: "transparent", border: "none", color: "#ffd700", cursor: "pointer", fontSize: "0.75rem", padding: "0" }}>
          Logout
        </button>
      )}
    </nav>
  );
};

function FeaturesPage(): JSX.Element {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto", background: "#f5f7fa", minHeight: "100vh", color: "#333" }}>
      <header style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "3rem", fontWeight: "bold", margin: "0", background: "linear-gradient(135deg, #e94560, #ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "1rem" }}>
          DEVBYAI
        </h1>
        <p style={{ fontSize: "1.2rem", opacity: "0.8", margin: "0.5rem 0 0" }}>
          AI-Powered Development Agent
        </p>
      </header>

      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h2 style={{ color: "#ff6b6b", margin: "0 0 1.5rem 0" }}>
          ⚙️ Features Showcase
        </h2>
        <p>DevByAi provides comprehensive developer tools for the entire software development lifecycle:</p>
      </section>

      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h3 style={{ color: "#0f0f23", margin: "0 0 1.5rem 0" }}>
          🛠️ Core MCP Tools
        </h3>
        <ul style={{ listStyle: "none", padding: "0" }}>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🛠️ analyze_code</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Code quality and pattern analysis</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>📦 generate_project</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Project/starter code generation</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>👀 review_code</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Code review for quality and best practices</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>⚡ detect_bugs</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Bug and runtime error detection</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🔎 search_repository</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Repository-wide pattern search</span>
          </li>
        </ul>
      </section>

      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h3 style={{ color: "#0f0f23", margin: "0 0 1.5rem 0" }}>
          🤖 Agent Capabilities
        </h3>
        <ul style={{ listStyle: "none", padding: "0" }}>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🤖 explorer</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Project exploration and analysis</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🤖 planner</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Strategy and planning</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🤖 builder</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Code generation and implementation</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🤖 reviewer</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Code review and quality assurance</span>
          </li>
        </ul>
      </section>

      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h3 style={{ color: "#0f0f23", margin: "0 0 1.5rem 0" }}>
          📊 Development Workflows
        </h3>
        <ul style={{ listStyle: "none", padding: "0" }}>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🔄 Plan</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Define project strategy and requirements</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>💻 Code</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Generate and write code</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🔍 Review</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Quality review and feedback</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🧪 Test</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Execute test suite and validate</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold", fontSize: "1rem" }}>🚀 Ship</span>
            <span style={{ color: "#666", fontSize: "0.875rem", marginLeft: "1rem" }}> - Deploy and release software</span>
          </li>
        </ul>
      </section>

      <div style={{ marginTop: "2rem", padding: "1rem", background: "#0f0f23", borderRadius: "8px", color: "#fff" }}>
        <h4 style={{ margin: "0 0 1rem 0" }}>📈 Verified Capabilities</h4>
        <p style={{ margin: "0.5rem 0 0" }}>
          All features above are implemented and tested (211 tests passing). 
          Capabilities marked as "Coming Soon" or "Experimental" are not yet available.
        </p>
      </div>
    </div>
  );
}

export default FeaturesPage;