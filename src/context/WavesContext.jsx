import { createContext } from "react";
import { useState } from "react";

export const WavesContext = createContext(); 

export const WavesProvider = ({ children }) => {

    const [waves, setWaves] = useState([]);

    const addWave = (wave) => {
        setWaves([...waves, wave]);
    }

    const deleteWave = (wave) => {
        setWaves(waves.filter((w) => w.id !== wave.id));
    }

    return (
        <WavesContext.Provider value={{ waves, addWave, deleteWave }}>
            {children}
        </WavesContext.Provider>    
    );

};  
