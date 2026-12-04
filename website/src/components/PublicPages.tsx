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
        ))}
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
}

function PublicPages(): JSX.Element {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "2rem",
        minHeight: "100vh",
        background: linear-gradient(180deg, #0f0f23 0%, #1a1a3e 100%),
        color: "#fff",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1
          style={{
            fontSize: "3.5rem",
            fontWeight: "bold",
            margin: "0",
            background: linear-gradient(135deg, #e94560, #ff6b6b),
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
            letterSpacing: "-0.05em",
          }}
        >
          DEVBYAI
        </h1>
        <p style={{ fontSize: "1.5rem", opacity: "0.8", margin: "1rem 0 0" }}>
          AI-Powered Development Agent
        </p>
      </header>

      {/* Announcement Banner */}
      <section style={{
        background: "rgba(233, 69, 96, 0.1)",
        border: "1px solid rgba(233, 69, 96, 0.3)",
        borderRadius: "8px",
        padding: "1.5rem",
        marginBottom: "2rem",
        color: "#ff6b6b",
        textAlign: "center",
      }}>
        <h3 style={{ margin: "0 0 0.5rem 0", fontSize: "1.2rem" }}>
          🚀 New Release Available
        </h3>
        <p style={{ margin: "0", fontSize: "0.875rem", opacity: "0.9" }}>
          DevByAi v0.1.0 is now available with 10 MCP tools, 211 tests passing, and CLI/Desktop/Web/Chat products.
        </p>
      </section>

      {/* Hero Section */}
      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h2 style={{ color: "#ffd700", margin: "0 0 1.5rem 0" }}>
          🏠 Welcome to DevByAi
        </h2>
        <p style={{ fontSize: "1.25rem", opacity: "0.8", margin: "0.5rem 0 0" }}>
          Your AI-powered developer ecosystem for planning, coding, debugging, testing, and building software
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="/products"
            style={{
              background: "linear-gradient(135deg, #e94560, #ff6b6b)",
              color: "#fff",
              padding: "0.875rem 1.5rem",
              borderRadius: "6px",
              fontWeight: "bold",
              fontSize: "1rem",
              textDecoration: "none",
              transition: "background 0.3s",
            }}
          >
            Explore Products
          </a>
          <a
            href="/features"
            style={{
              background: "transparent",
              color: "#ffd700",
              padding: "0.875rem 1.5rem",
              border: "1px solid #ffd700",
              borderRadius: "6px",
              fontWeight: "500",
              fontSize: "1rem",
              textDecoration: "none",
              transition: "background 0.3s",
            }}
          >
            View Features
          </a>
          <a
            href="/docs"
            style={{
              background: "transparent",
              color: "#6bffbb",
              padding: "0.875rem 1.5rem",
              border: "1px solid #6bffbb",
              borderRadius: "6px",
              fontWeight: "500",
              fontSize: "1rem",
              textDecoration: "none",
              transition: "background 0.3s",
            }}
          >
            Read Docs
          </a>
        </div>
      </section>

      {/* Product Demonstration Section */}
      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h2 style={{ color: "#ff6b6b", margin: "0 0 1.5rem 0" }}>
          🛠️ DevByAi MCP Tools
        </h2>
        <p>Automatically discover and categorize DevByAi's verified features:</p>
        <ul style={{ listStyle: "none", padding: "0", marginBottom: "1.5rem" }}>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#ff6b6d", fontWeight: "bold" }}>analyze_code</span> - Code quality analysis
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#ff6b6d", fontWeight: "bold" }}>generate_project</span> - Project generation
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#ff6b6d", fontWeight: "bold" }}>review_code</span> - Code review
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#ff6b6d", fontWeight: "bold" }}>detect_bugs</span> - Bug detection
          </li>
        </ul>
      </section>

      {/* Why DevByAi? Section */}
      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h2 style={{ color: "#ffd700", margin: "0 0 1.5rem 0" }}>
          💡 Why DevByAi?
        </h2>
        <ul style={{ listStyle: "none", padding: "0", marginBottom: "1.5rem" }}>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <strong>AI-assisted software development</strong> - Accelerate your development workflow
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <strong>Developer-first terminal experience</strong> - Native CLI experience
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <strong>Flexible AI model support</strong> - OpenAI, Anthropic, local models
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <strong>Open-source development</strong> - Fully open-source and community-driven
          </li>
        </ul>
        <div style={{ marginTop: "1rem", padding: "1rem", background: "#0f0f23", borderRadius: "6px" }}>
          <p style={{ margin: "0.5rem 0 0", opacity: "0.8", fontSize: "0.875rem" }}>
            All capabilities are verified and tested (211 tests passing).
          </p>
        </div>
      </section>

      {/* Installation Section */}
      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h2 style={{ color: "#ffd700", margin: "0 0 1.5rem 0" }}>
          📦 Installation
        </h2>
        <div style={{ background: "#1a1a3e", padding: "1.5rem", borderRadius: "8px", marginBottom: "1rem" }}>
          <h3 style={{ margin: "0 0 1rem 0", color: "#ffd700" }}>Quick Install</h3>
          <code style={{ fontSize: "0.875rem", color: "#ffd700", background: "#0f0f23", padding: "0.25rem 0.5rem", borderRadius: "4px", display: "block", wordBreak: "break-all" }}>
            devbyai
          </code>
          <p style={{ margin: "0.5rem 0 0", fontSize: "0.875rem", opacity: "0.8" }}>
            Install the DevByAi CLI globally or use <code>pnpm install</code> in your project.
          </p>
        </div>
        <div style={{ background: "#1a1a3e", padding: "1.5rem", borderRadius: "8px" }}>
          <h3 style={{ margin: "0 0 1rem 0", color: "#ffd700" }}>Platform-Specific</h3>
          <ul style={{ listStyle: "none", padding: "0" }}>
            <li style={{ padding: "0.25rem 0", marginBottom: "0.25rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "4px", marginBottom: "0.25rem" }}>
              <strong>Windows</strong>: Download installer from GitHub Releases
            </li>
            <li style={{ padding: "0.25rem 0", marginBottom: "0.25rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "4px", marginBottom: "0.25rem" }}>
              <strong>macOS</strong>: <code>brew install</code> or download PKG
            </li>
            <li style={{ padding: "0.25rem 0", marginBottom: "0.25rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "4px", marginBottom: "0.25rem" }}>
              <strong>Linux</strong>: <code>curl -sSL https://... | bash</code>
            </li>
            <li style={{ padding: "0.25rem 0", marginBottom: "0.25rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "4px", marginBottom: "0.25rem" }}>
              <strong>WSL</strong>: <code>devbyai --wsl</code>
            </li>
          </ul>
        </div>
      </section>

      {/* Get Started Call-to-Action */}
      <section style={{
        background: linear-gradient(135deg, #0f0f23, #1a1a3e),
        padding: "2rem",
        borderRadius: "12px",
        marginBottom: "2rem",
        textAlign: "center",
        color: "#fff",
      }}>
        <h2 style={{ margin: "0 0 1rem 0", fontSize: "2rem", background: "linear-gradient(135deg, #e94560, #ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          🚀 Get Started
        </h2>
        <p style={{ margin: "0.5rem 0 0", opacity: "0.8" }}>
          Install DevByAi and start building with AI-powered development tools today.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="/docs"
            style={{
              background: "linear-gradient(135deg, #e94560, #ff6b6b)",
              color: "#fff",
              padding: "0.875rem 1.5rem",
              borderRadius: "6px",
              fontWeight: "bold",
              fontSize: "1rem",
              textDecoration: "none",
            }}
          >
            Read Documentation
          </a>
          <a
            href="https://github.com/saikirantechy/devbyai"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "transparent",
              color: "#ffd700",
              padding: "0.875rem 1.5rem",
              border: "1px solid #ffd700",
              borderRadius: "6px",
              fontWeight: "500",
              fontSize: "1rem",
              textDecoration: "none",
            }}
          >
            View on GitHub
          </a>
        </div>
      </section>
    </div>
  );
}

export default PublicPages;