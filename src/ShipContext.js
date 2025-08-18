import { createContext, useContext } from "react";
export const ShipContext = createContext();
export const useShips = () => useContext(ShipContext);