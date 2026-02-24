import Link from "next/link";
import { assets } from "@/lib/data";
import { TbSearch } from "react-icons/tb";

const username = "Victor Iwm.";

export default function Header() {
  return (
    <div>
      <div className="header">
        <div className="container">
          <div className="content">
            <Link href="/" className="logo">
              <img src={assets.brand.logowhite} alt="WorkFrom" />
            </Link>
            <div className="bar">
              <button>
                <span>
                  <TbSearch />
                </span>
              </button>
              <div className="avatar">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=8c8c8c&color=fff`}
                  alt={username}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
