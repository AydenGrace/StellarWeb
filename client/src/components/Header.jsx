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
      <div className="w-full flex items-center justify-center">
        <div
          className="flex items-center justify-center gap-8 py-4 px-16 bg-white/20 rounded-[100px] text-white backdrop-blur-lg
"
        >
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
        </div>
      </div>
      <div className="w-full"></div>
    </header>
  );
}
