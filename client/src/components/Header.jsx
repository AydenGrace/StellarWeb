import Burger from "./Burger";

export default function Header() {
  return (
    <header className="w-full fixed top-0 left-0 p-4 justify-between items-center flex gap-4 z-50">
      <div className="w-full">
        <img
          alt="StellarWeb Agency"
          src="/SW-base-white.svg"
          className="h-[30px]"
        />
      </div>
      <div className="w-full flex items-center justify-between sm:justify-center">
        <div
          className="sm:flex bg-white/20 rounded-[100px] text-white backdrop-blur-lg
"
        >
          <nav className="hidden sm:flex items-center justify-center gap-8 py-4 px-16">
            <a
              href=""
              className="!font-title hover:text-gray-300 hover:underline"
            >
              Accueil
            </a>
            <a
              href=""
              className="!font-title hover:text-gray-300 hover:underline"
            >
              Valeurs
            </a>
            <a
              href=""
              className="!font-title hover:text-gray-300 hover:underline"
            >
              Projets
            </a>
            <a
              href=""
              className="!font-title hover:text-gray-300 hover:underline"
            >
              Mentorat
            </a>
            <a
              href=""
              className="!font-title hover:text-gray-300 hover:underline"
            >
              Contact
            </a>
          </nav>
        </div>
        <div className="sm:hidden flex">
          <Burger></Burger>
        </div>
      </div>
      <div className="w-full sm:flex hidden"></div>
    </header>
  );
}
