import { HyperText } from "components/HyperText";
import { FlickeringGrid } from "components/FlickeringGrid";
import "pages/styles/Home.css";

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
    </div>
  );
}

export default Home;
