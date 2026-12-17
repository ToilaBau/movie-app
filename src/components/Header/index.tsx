import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import netflixLogo from "@/assets/Netflix-Logo.png";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

export default function Header() {
  return (
    <header className="flex h-14 items-center justify-between bg-slate-950 pr-4 text-white xl:h-20">
      <div className="flex items-center gap-2">
        <img src={netflixLogo} className="w-30 sm:w-34 md:w-40" />
        <a href="#">Phim</a>
        <a href="#">Truyền Hình</a>
      </div>
      <div className="">
        <FontAwesomeIcon icon={faSearch} className="cursor-pointer" />
      </div>
    </header>
  );
}
