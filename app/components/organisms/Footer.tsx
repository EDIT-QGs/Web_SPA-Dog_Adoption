import { Link } from "react-router";
import Logo from "../../assets/pata-no_background.svg";

interface FooterLinkItem {
  label: string;
  to: string;
}

const colSobre: FooterLinkItem[] = [
  { label: "Divulgar um animal", to: "/divulgar-animal" },
  { label: "Quero adotar", to: "/quero-adotar" },
  { label: "Sou uma instituição", to: "/cadastro-instituicao" },
];

const colAjuda: FooterLinkItem[] = [
  { label: "Fale com a gente", to: "/contato" },
  { label: "Central de segurança", to: "/seguranca" },
  { label: "Denunciar um anúncio", to: "/denunciar" },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#30291F] py-8 text-[#F6EAD4] sm:py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Logo e Título */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <img
                src={Logo}
                alt="Logo PataNova"
                className="w-11 shrink-0 rounded-xl sm:w-13"
              />
              <span className="text-2xl leading-none font-semibold sm:text-[30px]">
                PataNova
              </span>
            </div>
            <div className="flex flex-col gap-1.5 text-xs leading-relaxed text-[#F6EAD4]/90">
              <span>Adoção que aproxima. Amor que fica.</span>
              <span>Adote com cuidado.</span>
              <span>Doe com responsabilidade.</span>
            </div>
          </div>

          <div className="hidden md:block" />

          <div className="grid grid-cols-1 gap-6 pt-1 sm:grid-cols-2">
            {/* Explorar */}
            <div className="flex md:justify-end">
              <div className="flex flex-col gap-2.5">
                <span className="text-sm font-semibold sm:text-[15px]">
                  Explorar
                </span>
                <div className="flex flex-col gap-2 text-xs sm:text-[13px]">
                  {colAjuda.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="py-0.5 transition-opacity hover:opacity-80"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Precisa de ajuda */}
            <div className="flex md:justify-end">
              <div className="flex flex-col gap-2.5">
                <span className="text-sm font-semibold sm:text-[15px]">
                  Precisa de Ajuda?
                </span>
                <div className="flex flex-col gap-2 text-xs sm:text-[13px]">
                  {colSobre.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="py-0.5 transition-opacity hover:opacity-80"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copy e termo */}
        <div className="flex flex-col gap-3 border-t border-[#F6EAD4]/20 pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div>&copy; {new Date().getFullYear()} PataNova</div>
          <div className="flex flex-wrap gap-5">
            <span>Privacidade</span>
            <span>Termo de uso</span>
          </div>
        </div>
      </div>
    </footer>
  );
}