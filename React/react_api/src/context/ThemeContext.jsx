import{useState, createContext, Children} from "react";
 
const themeContext = createContext();

 export const themeProvider =() =>{
    const [isDark, setIsDark] = useState(false);

    const value = {isDark,setIsDark};

    return(
        <themeContext.Provider value={value}>{children}</themeContext.Provider>
    );
};

export const useTheme