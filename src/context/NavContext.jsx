/** @format */

import React, { createContext, useState } from "react";

// ✅ Create context OUTSIDE the component
export const NavBarContext = createContext();

const NavContext = ({ children }) => {
 const [navOpen, setNavOpen] = useState(false)
    return (
    <NavBarContext.Provider value={{navOpen , setNavOpen}}>
      {children}
    </NavBarContext.Provider>
  );
};

export default NavContext;
