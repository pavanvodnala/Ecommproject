import { NavLink, Outlet } from "react-router-dom";
import "./Dashboard.css";
import CartIcon from "./CartIcon";  // Adjust the import path as needed
import { useState } from "react";
// import CartDrawer from "./CartDrawer";
const Dashboard = () => {
    //const [cartOpen, setCartOpen] = useState(false);

    return (
        <>
            
            <div className="dashboard-container">
                <header className="dashboard-header">
                    
                    <nav className="dashboard-nav" aria-label="Dashboard sections">
                        <NavLink
                            to=""
                            className={({ isActive }) => "dashboard-link" + (isActive ? " active" : "")}
                            end
                        >
                            Laptops
                        </NavLink>
                        <NavLink
                            to="dashboard/mobiles"
                            className={({ isActive }) => "dashboard-link" + (isActive ? " active" : "")}
                        >
                            Mobiles
                        </NavLink>
                        <NavLink
                            to="dashboard/headphones"
                            className={({ isActive }) => "dashboard-link" + (isActive ? " active" : "")}
                        >
                            Headphones
                        </NavLink>
                    </nav>
                    {/* <div className="cart-icon-wrapper">
                        <CartIcon />
                    </div> */}
                    <div style={{ display: "flex", justifyContent: "flex-end", padding: "1rem" }}>
                        <CartIcon onClick={() => setCartOpen(true)} />
                    </div>
                        {/* <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} /> */}
                </header>
                <Outlet />
            </div>
            <footer className="dashboard-footer">
                &copy; {new Date().getFullYear()} My Company Name. All rights reserved.
            </footer>
        </>
    );
};

export default Dashboard;
