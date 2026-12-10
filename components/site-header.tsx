type SiteHeaderProps = {
  active: "home" | "paths" | "topics";
};

export function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="/" aria-label="MBD Learning home">
          <img src="/design_elements/mbd-logo.png" alt="" className="brand-mark" />
          <strong className="brand-copy">MBD</strong>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className={active === "home" ? "active" : ""} href="/">Home</a>
          <a className={active === "paths" ? "active" : ""} href="/learning-paths">Learning paths</a>
          <a className={active === "topics" ? "active" : ""} href="/topics">Topics</a>
        </nav>
        <span className="header-note">Learn at your own pace</span>
      </div>
    </header>
  );
}
