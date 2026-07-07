import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { useContext, useState } from "react";

import { AuthContext } from "../../contexts/AuthContext";
import {Button, LogoutBtn} from "../ui/Button";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { useEffect } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleSetOpen = (prev)=>{
     setMenuOpen((prev)=> !prev)  
  }

  const { user, loading, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };
  const [userWallet, setUserWallet] = useState(null)
  useEffect(()=>{
    setUserWallet(user?.wallet)
  },[user])


  return (
    <nav className="bg-primary/10 border-b border-primary/50 shadow-xl  sticky z-100 backdrop-blur-2xl top-0 left-0 text-white">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">
          MRA
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "text-secondary " : "")}
          >
            Home
          </NavLink>

          {
            user?.role === "admin" ? <NavLink
            className={({ isActive }) => (isActive ? "text-secondary " : "")}
            to="/game-participants"
          >
            participants
          </NavLink>
          :
          <NavLink
            className={({ isActive }) => (isActive ? "text-secondary " : "")}
            to="/tournaments"
          >
            Tournament
          </NavLink>
          }

          {loading ? (
            <p>Loading...</p>
          ) : user ? (
            <>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-secondary " : ""
                }
                to="/wallet"
              >
                Wallet
              </NavLink>

              {user?.role === "admin" ? (
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-secondary " : ""
                  }
                  to="/admin"
                >
                  Admin
                </NavLink>
              ) : (
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-secondary " : ""
                  }
                  to="/profile"
                >
                  Profile
                </NavLink>
              )}
              <NavLink
            className={({ isActive }) => (isActive ? "text-secondary  transform" : "")}
            to="/admin-dashboard"
          >
            Dashboard
          </NavLink>
            </>
          ) : (
            <>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-secondary " : ""
                }
                to="/login"
              >
                Login
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-secondary " : ""
                }
                to="/signup"
              >
                Signup
              </NavLink>
            </>
          )}
        </div>

        {
          user ? <div className="flex  items-center gap-5">
          <h2 className="text-2xl hidden md:block">
          ₹ {userWallet}
        </h2>

        {user && <LogoutBtn text={<RiLogoutCircleRLine />} click={handleLogout}
        style={"hidden md:block"}
        />}

        </div> :""
        }
        <button
          className="md:hidden text-3xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-5 pb-5 flex flex-col gap-4">
          <NavLink to="/" onClick={handleSetOpen}>
            Home
          </NavLink>

          {
            user?.role === "admin" ? <NavLink
            className={({ isActive }) => (isActive ? "text-secondary " : "")}
            onClick={handleSetOpen}
            to="/game-participants"
          >
            participants
          </NavLink>
          :
          <NavLink
            className={({ isActive }) => (isActive ? "text-secondary " : "")}
            to="/tournaments"
            onClick={handleSetOpen}
          >
            Tournament
          </NavLink>
          }

          {loading ? (
            <p>Loading...</p>
          ) : user ? (
            <>
              <NavLink to="/wallet" onClick={handleSetOpen}>
                Wallet
              </NavLink>

              <NavLink to="/profile" onClick={handleSetOpen}>
                Profile
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={handleSetOpen}>
                Login
              </NavLink>
              <NavLink to="/signup" onClick={handleSetOpen}>
                Signup
              </NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
