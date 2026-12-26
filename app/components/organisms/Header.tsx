import { useState } from "react";
import { Link } from "react-router";
import Logo from "../../assets/pata-background.svg";

interface NavItem {
  label: string;
  to: string;
  destaque?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Sobre", to: "/sobre" },
  { label: "Cuidado pet", to: "/cuidado-pet" },
  { label: "Quero adotar", to: "/quero-adotar" },
  { label: "Como funciona", to: "/como-funciona" },
  { label: "Pet perdido", to: "/pet-perdido", destaque: true },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-[#F2EBDD]/95 text-[#30291F] backdrop-blur-md">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Logo e Título */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5"
        >
          <img
            src={Logo}
            alt="Logo PataNova"
            className="w-11 shrink-0 rounded-xl bg-[#FFFCF7] p-1 sm:w-13"
          />

          <div className="flex w-fit flex-col">
            <span className="text-2xl leading-none font-semibold sm:text-[30px]">
              PataNova
            </span>
            <span className="-mt-0.5 self-end text-[11px] leading-tight sm:text-[12px]">
              adoção que aproxima
            </span>
          </div>
        </Link>

        {/* Botão de menu apenas no mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Alternar menu de navegação"
          className="rounded-lg border border-[#3D2E24]/30 bg-[#FFFCF7] px-3 py-2 text-sm font-medium text-[#30291F] transition-colors hover:bg-[#F3E5CE] md:hidden"
        >
          {menuOpen ? "Fechar" : "Menu"}
        </button>

        {/* Navegação + Cadastro e Divulgar (empilha no mobile, alinha em linha no desktop) */}
        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } w-full flex-col gap-3 border-t border-[#3D2E24]/15 pt-3 md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-t-0 md:pt-0`}
        >
          <nav
            aria-label="Navegação principal"
            className="flex flex-col gap-1 text-sm font-medium text-[#3D2E24] md:flex-row md:items-center md:gap-0.5"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2 transition-colors md:py-1.5 ${
                  item.destaque
                    ? "bg-[#F3E5CE] hover:bg-[#ead6b5]"
                    : "hover:bg-[#F3E5CE]/60"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <Link
              to="/entrar"
              onClick={() => setMenuOpen(false)}
              className="w-full rounded-lg px-3 py-2 text-center text-sm font-semibold text-[#2B2118] transition-opacity hover:opacity-75 sm:w-auto sm:px-1"
            >
              Entrar
            </Link>

            <Link
              to="/divulgar-animal"
              onClick={() => setMenuOpen(false)}
              className="w-full rounded-xl bg-[#E5A93B] px-4 py-2.5 text-center text-sm font-medium text-[#2B2118] transition-colors hover:bg-[#d69a2e] sm:w-auto sm:px-5"
            >
              Divulgar um animal
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}