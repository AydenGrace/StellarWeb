import BlurText from "./components/BlurText";
import DarkVeil from "./components/DarkVeil";
import Header from "./components/Header";
import ShinyText from "./components/ShinyText";

function App() {
  return (
    <main className="flex flex-col w-full min-h-[200vh] bg-bg">
      <Header />
      <section className="w-full min-h-screen bg-[url(/img/landing_bg.webp)] bg-cover bg-center flex flex-col p-4 justify-center items-center relative">
        <div className="w-full h-[40%] sm:h-[60%] overflow-hidden absolute top-0 left-0">
          <DarkVeil speed={1} warpAmount={5} hueShift={45} />
        </div>

        <div className="flex flex-col text-white text-center gap-2">
          <h1>
            <BlurText
              className="text-4xl sm:text-7xl !font-title justify-center text-center"
              direction="bottom"
              animateBy="words"
              delay={20}
              text="STELLARWEB AGENCY"
            />
          </h1>
          <ShinyText
            text={"L'agence digitale qui ira vous conquérir les étoiles"}
            className="sm:text-[1rem] text-[14px] font-display"
          />
        </div>
      </section>
    </main>
  );
}

export default App;
