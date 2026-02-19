import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { TbSearch } from "react-icons/tb";

const username = "Victor Iwm.";

const Header = () => {
  return (
    <div>
      <div className="header">
        <div className="container">
          <div className="content">
            <Link to={"/"} className="logo">
              <img src={assets.brand.logowhite} alt="WorkFrom" />
            </Link>
            <div className="bar">
              <form className="search">
                <button>
                  <span>
                    <TbSearch />
                  </span>
                </button>
                <input type="search" name="" id="" />
              </form>
              <div className="avatar">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=random&color=fff`}
                  alt={username}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
