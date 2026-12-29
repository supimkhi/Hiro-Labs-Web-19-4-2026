import { HyperText } from "components/HyperText";
import { FlickeringGrid } from "components/FlickeringGrid";
import "pages/styles/Home.css";

const capabilities = [
  {
    title: "Software engineering",
    text: "Full stack web applications, APIs and cloud services built with React, TypeScript, Python and Java.",
  },
  {
    title: "AI and decision support",
    text: "AI integration, agentic workflow automation and decision support tools that keep a human in control and show their reasoning.",
  },
  {
    title: "Systems integration and test",
    text: "Integration, test and root cause analysis for software on aviation and defense style programs.",
  },
  {
    title: "Data dashboards",
    text: "Operational dashboards and reporting that turn scattered data into one live view for decision makers.",
  },
];

const companyData = [
  ["Legal name", "Hiro Labs LLC"],
  ["Location", "Jacksonville, Florida"],
  ["Entity", "Wyoming limited liability company"],
  ["CAGE", "21P92"],
  ["UEI", "H2DWHZ8RXRD7"],
  ["Primary NAICS", "541330 Engineering Services"],
  ["Other NAICS", "541715, 541511, 541512, 541519"],
  ["Registration", "Active in SAM.gov"],
];

const projects = [
  {
    name: "Lead Desk",
    blurb: "Catering and event leads dashboard",
    href: "https://desk.hirolabs.org",
  },
  {
    name: "Island Hands",
    blurb: "Local service pros in The Bahamas",
    href: "https://islandhands.org",
  },
];

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
      <FlickeringGrid
        className="home-flickering-grid"
        squareSize={4}
        gridGap={6}
        flickerChance={0.1}
        color="#49596d"
        maxOpacity={0.5}
        centerGlow
        centerGlowRadius={450}
        mouseGlow
        mouseGlowRadius={300}
        clickRipple
      />
      <div style={{ textAlign: "center" }} className="home-content">
        <HyperText as="h1" duration={1000} startOnView>
          Hiro Labs
        </HyperText>
        <p className="home-projects-label">What we have built</p>
        <div className="home-projects">
          {projects.map((p) => (
            <a
              key={p.name}
              className="home-project"
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="home-project-name">{p.name}</span>
              <span className="home-project-blurb">{p.blurb}</span>
            </a>
          ))}
        </div>
      </div>
      </section>

      <section className="home-info" aria-labelledby="about-heading">
        <div className="home-info-inner">
          <h2 id="about-heading">About Hiro Labs</h2>
          <p className="home-lead">
            Hiro Labs LLC is a small business engineering firm based in Jacksonville, Florida.
            We build software, AI and decision support tools for defense, federal and commercial
            clients, and we team with prime contractors on clearly scoped engineering work.
          </p>

          <h2>What we do</h2>
          <div className="home-cards">
            {capabilities.map((c) => (
              <div key={c.title} className="home-card">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>

          <h2>Company data</h2>
          <dl className="home-data">
            {companyData.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <h2>Contact</h2>
          <p className="home-lead">
            Khiri Jenkins, Co-Founder
            <br />
            <a href="mailto:khiri@hirolabs.org">khiri@hirolabs.org</a>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
