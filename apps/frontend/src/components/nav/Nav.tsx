import { NavLink } from "react-router-dom";
import {
    Show,
    SignInButton,
    SignOutButton
} from "@clerk/react";
import "./Nav.css";

function Nav() {
    return (
        <nav>
            <NavLink to="/employees">Employees</NavLink>
            <NavLink to="/organization">Organization</NavLink>

            <div className="nav-auth">
                <Show when="signed-out">
                    <SignInButton mode="modal">
                        <button>Log In</button>
                    </SignInButton>
                </Show>

                <Show when="signed-in">
                    <SignOutButton>
                        <button>Log Out</button>
                    </SignOutButton>
                </Show>
            </div>
        </nav>
    );
}

export default Nav;