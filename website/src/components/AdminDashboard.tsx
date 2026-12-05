import React, { useState, useEffect } from "react";
import { NavItem } from "./NavItem";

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
        alignItems: "center",
        gap: "0.5rem",
        padding: "1rem 1.5rem",
        background: "#0f0f23",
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
              href={path}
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
}

/* Admin Module Types */
interface AdminModule {
  id: string;
  title: string;
  description: string;
  component: React.ComponentType;
  permission: "read" | "write" | "execute";
}

const adminModules: AdminModule[] = [
  {
    id: "overview",
    title: "Overview",
    description: "Dashboard with project metrics and system status",
    component: OverviewModule,
    permission: "read",
  },
  {
    id: "product-management",
    title: "Product Management",
    description: "Manage DevByAi products and releases",
    component: ProductManagementModule,
    permission: "write",
  },
  {
    id: "feature-management",
    title: "Feature Management",
    description: "Manage MCP tools and features",
    component: FeatureManagementModule,
    permission: "write",
  },
  {
    id: "content-management",
    title: "Website Content Management",
    description: "Manage public website content and announcements",
    component: ContentManagementModule,
    permission: "write",
  },
  {
    id: "hero-section",
    title: "Hero Section Management",
    description: "Control the homepage hero banner and messaging",
    component: HeroSectionModule,
    permission: "write",
  },
  {
    id: "navigation-management",
    title: "Navigation Management",
    description: "Manage website navigation and routing",
    component: NavigationManagementModule,
    permission: "write",
  },
  {
    id: "announcement-management",
    title: "Announcement Management",
    description: "Manage announcements and public notifications",
    component: AnnouncementManagementModule,
    permission: "write",
  },
  {
    id: "ai-model-management",
    title: "AI Model Management",
    description: "Configure AI providers and models",
    component: AIModelManagementModule,
    permission: "write",
  },
  {
    id: "provider-management",
    title: "Provider Management",
    description: "Manage AI provider integrations and API keys",
    component: ProviderManagementModule,
    permission: "write",
  },
  {
    id: "mcp-tool-management",
    title: "MCP Tool Management",
    description: "Manage MCP tools and their configurations",
    component: MCPToolManagementModule,
    permission: "write",
  },
  {
    id: "agent-management",
    title: "Agent Management",
    description: "Manage agent configurations and skills",
    component: AgentManagementModule,
    permission: "write",
  },
  {
    id: "agent-skills-management",
    title: "Agent Skills Management",
    description: "Manage agent skills and capabilities",
    component: AgentSkillsManagementModule,
    permission: "write",
  },
  {
    id: "documentation-management",
    title: "Documentation Management",
    description: "Manage documentation and guides",
    component: DocumentationManagementModule,
    permission: "write",
  },
  {
    id: "release-management",
    title: "Release Management",
    description: "Manage releases and versioning",
    component: ReleaseManagementModule,
    permission: "write",
  },
  {
    id: "changelog-management",
    title: "Changelog Management",
    description: "Manage changelog entries and release notes",
    component: ChangelogManagementModule,
    permission: "write",
  },
  {
    id: "download-management",
    title: "Download Management",
    description: "Manage downloadable assets and installers",
    component: DownloadManagementModule,
    permission: "write",
  },
  {
    id: "roadmap-management",
    title: "Roadmap Management",
    description: "Manage product roadmap and future plans",
    component: RoadmapManagementModule,
    permission: "write",
  },
  {
    id: "seo-management",
    title: "SEO Management",
    description: "Manage SEO settings and metadata",
    component: SEOManagementModule,
    permission: "write",
  },
  {
    id: "marketing-management",
    title: "Marketing Management",
    description: "Manage marketing assets and campaigns",
    component: MarketingManagementModule,
    permission: "write",
  },
  {
    id: "community-management",
    title: "Community Management",
    description: "Manage community channels and contributions",
    component: CommunityManagementModule,
    permission: "write",
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "View analytics and usage metrics",
    component: AnalyticsModule,
    permission: "read",
  },
  {
    id: "feedback-management",
    title: "Feedback Management",
    description: "Manage user feedback and feature requests",
    component: FeedbackManagementModule,
    permission: "read",
  },
  {
    id: "training-modules",
    title: "Training Modules",
    description: "Manage training modules and onboarding content",
    component: TrainingModulesModule,
    permission: "write",
  },
  {
    id: "realizations",
    title: "Realizations",
    description: "Log and view project realizations and achievements",
    component: RealizationsModule,
    permission: "write",
  },
  {
    id: "user-management",
    title: "User Management",
    description: "Manage user accounts and roles",
    component: UserManagementModule,
    permission: "write",
  },
  {
    id: "role-management",
    title: "Role Management",
    description: "Manage user roles and permissions",
    component: RoleManagementModule,
    permission: "write",
  },
  {
    id: "audit-logs",
    title: "Audit Logs",
    description: "View system audit logs and activity history",
    component: AuditLogsModule,
    permission: "read",
  },
  {
    id: "security-settings",
    title: "Security Settings",
    description: "Configure security settings and password policies",
    component: SecuritySettingsModule,
    permission: "write",
  },
  {
    id: "system-settings",
    title: "System Settings",
    description: "Configure general system settings",
    component: SystemSettingsModule,
    permission: "write",
  },
];

/* Admin Module Components */
const OverviewModule = () => {
  const [modules, setModules] = React.useState<any[]>([]);
  const [realizations, setRealizations] = React.useState<any[]>([]);
  const [trainingModules, setTrainingModules] = React.useState<any[]>([]);

  const defaultModules = [
    { id: "1", name: "MCP Tools Management", status: "active", lastUpdated: "2024-01-15" },
    { id: "2", name: "Agent Training", status: "inactive", lastUpdated: "2024-02-20" },
  ];

  const defaultRealizations = [
    { id: "1", name: "MCP Implementation", completed: true, date: "2024-01-20" },
  ];

  const defaultTraining = [
    { id: "1", name: "MCP Tool Configuration", status: "pending", progress: 0 },
  ];

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📊 Admin Overview</h2>
      <p>Project metrics and system status</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "2rem" }}>
        <div>
          <h3>📦 Training Modules</h3>
          {trainingModules.length === 0 ? (
            <p>No training modules yet.</p>
          ) : (
            <ul>
              {trainingModules.map((m) => (
                <li key={m.id}>
                  <strong>{m.name}</strong> - {m.status}: {Math.round(m.progress)}% complete
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3>📊 Realizations</h3>
          {realizations.length === 0 ? (
            <p>No realizations logged.</p>
          ) : (
            <ul>
              {realizations.map((r) => (
                <li key={r.id}>
                  <strong>{r.name}</strong> - {"Completed": r.completed ? "✅" : "⏳"} ({r.date})
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div style={{ background: "#f0f0f0", padding: "1rem", borderRadius: "8px" }}>
        <h4>📈 Project Metrics</h4>
        <ul>
          <li>MCP Tools Active: 10/10</li>
          <li>Test Suite: 211 passing</li>
          <li>Agent Systems: 4/4 configured</li>
        </ul>
      </div>
    </div>
  );
};

const ProductManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📦 Product Management</h2>
      <p>Manage DevByAi products and releases</p>
      <p>Coming soon: Full product management interface</p>
    </div>
  );
};

const FeatureManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>⚙️ Feature Management</h2>
      <p>Manage MCP tools and features</p>
      <p>Coming soon: Full feature management interface</p>
    </div>
  );
};

const ContentManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📝 Content Management</h2>
      <p>Manage public website content and announcements</p>
      <p>Coming soon: Full CMS interface</p>
    </div>
  );
};

const HeroSectionModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🎯 Hero Section Management</h2>
      <p>Control the homepage hero banner and messaging</p>
      <p>Coming soon: Hero section editor</p>
    </div>
  );
};

const NavigationManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🧭 Navigation Management</h2>
      <p>Manage website navigation and routing</p>
      <p>Coming soon: Navigation editor</p>
    </div>
  );
};

const AnnouncementManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📢 Announcement Management</h2>
      <p>Manage announcements and public notifications</p>
      <p>Coming soon: Announcement scheduler</p>
    </div>
  );
};

const AIModelManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🤖 AI Model Management</h2>
      <p>Configure AI providers and models</p>
      <p>Coming soon: Model configuration interface</p>
    </div>
  );
};

const ProviderManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🔌 Provider Management</h2>
      <p>Manage AI provider integrations and API keys</p>
      <p>Coming soon: Provider configuration interface</p>
    </div>
  );
};

const MCPToolManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🛠️ MCP Tool Management</h2>
      <p>Manage MCP tools and their configurations</p>
      <p>Coming soon: Full MCP tool editor</p>
    </div>
  );
};

const AgentManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🤖 Agent Management</h2>
      <p>Manage agent configurations and skills</p>
      <p>Coming soon: Agent management interface</p>
    </div>
  );
};

const AgentSkillsManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📋 Agent Skills Management</h2>
      <p>Manage agent skills and capabilities</p>
      <p>Coming soon: Skills editor</p>
    </div>
  );
};

const DocumentationManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📖 Documentation Management</h2>
      <p>Manage documentation and guides</p>
      <p>Coming soon: Documentation editor</p>
    </div>
  );
};

const ReleaseManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📦 Release Management</h2>
      <p>Manage releases and versioning</p>
      <p>Coming soon: Release management interface</p>
    </div>
  );
};

const ChangelogManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📝 Changelog Management</h2>
      <p>Manage changelog entries and release notes</p>
      <p>Coming soon: Changelog editor</p>
    </div>
  );
};

const DownloadManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📥 Download Management</h2>
      <p>Manage downloadable assets and installers</p>
      <p>Coming soon: Download manager</p>
    </div>
  );
};

const RoadmapManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🗺️ Roadmap Management</h2>
      <p>Manage product roadmap and future plans</p>
      <p>Coming soon: Roadmap editor</p>
    </div>
  );
};

const SEOManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🔍 SEO Management</h2>
      <p>Manage SEO settings and metadata</p>
      <p>Coming soon: SEO configuration</p>
    </div>
  );
};

const MarketingManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📢 Marketing Management</h2>
      <p>Manage marketing assets and campaigns</p>
      <p>Coming soon: Marketing campaign manager</p>
    </div>
  );
};

const CommunityManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>👥 Community Management</h2>
      <p>Manage community channels and contributions</p>
      <p>Coming soon: Community manager</p>
    </div>
  );
};

const AnalyticsModule = () => {
  const [modules, setModules] = React.useState<any[]>([]);
  const [realizations, setRealizations] = React.useState<any[]>([]);

  const defaultModules = [
    { id: "1", name: "MCP Tools Management", status: "active", lastUpdated: "2024-01-15" },
  ];

  const defaultRealizations = [
    { id: "1", name: "MCP Implementation", completed: true, date: "2024-01-20" },
  ];

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📊 Analytics</h2>
      <p>View analytics and usage metrics</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "2rem" }}>
        <div>
          <h3>📦 Training Modules</h3>
          {modules.length === 0 ? (
            <p>No data yet.</p>
          ) : (
            <ul>
              {modules.map((m) => (
                <li key={m.id}>
                  <strong>{m.name}</strong> - {m.status}: {Math.round(m.progress)}% complete
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3>📊 Realizations</h3>
          {realizations.length === 0 ? (
            <p>No realizations logged.</p>
          ) : (
            <ul>
              {realizations.map((r) => (
                <li key={r.id}>
                  <strong>{r.name}</strong> - {"Completed": r.completed ? "✅" : "⏳"} ({r.date})
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

const FeedbackManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>💬 Feedback Management</h2>
      <p>Manage user feedback and feature requests</p>
      <p>Coming soon: Feedback management interface</p>
    </div>
  );
};

const TrainingModulesModule = () => {
  const [modules, setModules] = React.useState<any[]>([]);
  const defaultModules = [
    { id: "1", name: "MCP Tool Configuration", status: "pending", progress: 0 },
  ];

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🎓 Training Modules</h2>
      <p>Manage training modules and onboarding content</p>
      <p>Coming soon: Full training module editor</p>
      <p>Current modules: {modules.length}</p>
    </div>
  );
};

const RealizationsModule = () => {
  const [realizations, setRealizations] = React.useState<any[]>([]);
  const defaultRealizations = [
    { id: "1", name: "MCP Implementation", completed: true, date: "2024-01-20" },
  ];

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📝 Realizations</h2>
      <p>Log and view project realizations and achievements</p>
      <p>Current realizations: {realizations.length}</p>
    </div>
  );
};

const UserManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>👥 User Management</h2>
      <p>Manage user accounts and roles</p>
      <p>Coming soon: User management interface</p>
    </div>
  );
};

const RoleManagementModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>👤 Role Management</h2>
      <p>Manage user roles and permissions</p>
      <p>Coming soon: Role management interface</p>
    </div>
  );
};

const AuditLogsModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>📋 Audit Logs</h2>
      <p>View system audit logs and activity history</p>
      <p>Coming soon: Audit log viewer</p>
    </div>
  );
};

const SecuritySettingsModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>🔒 Security Settings</h2>
      <p>Configure security settings and password policies</p>
      <p>Coming soon: Security configuration</p>
    </div>
  );
};

const SystemSettingsModule = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>⚙️ System Settings</h2>
      <p>Configure general system settings</p>
      <p>Coming soon: System settings interface</p>
    </div>
  );
};

/* Main Admin Dashboard Component */
function AdminDashboard(): JSX.Element {
  const [isAdmin, setIsAdmin] = React.useState<boolean>(false);
  const [selectedModule, setSelectedModule] = React.useState<string | null>(null);

  const login = (password: string) => setIsAdmin(password === "devbyai-admin-2026");
  const logout = () => setIsAdmin(false);

  // Module render map
  const moduleMap: Record<string, React.ComponentType> = {};
  adminModules.forEach((mod) => {
    moduleMap[mod.id] = mod.component;
  });

  return (
    <div style={{
      padding: "2rem",
      maxWidth: "1200px",
      margin: "0 auto",
      background: "#f5f7fa",
      minHeight: "100vh",
      color: "#333",
    }}>
      <nav
        style={{
          background: "#0f0f23",
          padding: "1.5rem",
          borderRadius: "0 8px 8px 0",
          marginBottom: "2rem",
        }}
      >
        <h2 style={{ margin: "0", color: "#fff" }}>
          <span style={{ fontSize: "1.5rem" }}>🛡️</span>
          Admin Portal
        </h2>
      </nav>

      {/* Module Navigation */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {adminModules.map((mod) => (
          <div
            key={mod.id}
            style={{
              background: isAdmin ? "#f8f9fa" : "#e0e0e0",
              borderRadius: "8px",
              padding: "1rem",
              cursor: isAdmin ? "pointer" : "default",
              transition: "background 0.3s",
              border: isAdmin ? "2px solid #0f0f23" : "2px solid #cccccc",
            }}
            onClick={() => setSelectedModule(mod.id)}
            title={mod.title}
            style={{ transition: "all 0.2s" }}
          >
            <h4 style={{ margin: "0 0 0.5rem 0", color: isAdmin ? "#0f0f23" : "#555" }}>
              {mod.title}
            </h4>
            <p style={{ margin: "0", fontSize: "0.875rem", color: isAdmin ? "#666" : "#888", opacity: isAdmin ? "1" : "0.5" }}>
              {mod.description}
            </p>
          </div>
        ))}
      </div>

      {/* Selected Module Content */}
      {selectedModule && moduleMap[selectedModule] ? (
        <moduleMap[selectedModule] />
      ) : (
        <div style={{ textAlign: "center", padding: "2rem", color: "#666" }}>
          <h3>Select a module from the sidebar</h3>
          <p>Click on any module above to view its management interface</p>
        </div>
      )}
    </div>
  );
}

/* Export all modules for use */
export { adminModules, moduleMap };

export default function App() {
  const [isAdmin, setIsAdmin] = React.useState<boolean>(false);

  return (
    <div style={{ minHeight: "100vh" }}>
      <NavItem isAdmin={isAdmin} />
      <hr style={{ margin: "2rem 0", borderColor: "rgba(255, 255, 255, 0.1)" } />}
      {isAdmin ? <AdminDashboard /> : undefined}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);