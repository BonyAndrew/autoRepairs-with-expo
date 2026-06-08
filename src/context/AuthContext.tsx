import {
    createContext,
    useContext,
    useState
} from "react";

import { User } from "../models/User";

interface AuthContextType{

    user:User|null;

    signIn:(user:User)=>void;

    signOut:()=>void;

}

const AuthContext=createContext<AuthContextType>(
    {} as AuthContextType
);

export function AuthProvider(
    {children}:{children:React.ReactNode}
){

    const [user,setUser]=useState<User|null>(null);

    function signIn(user:User){

        setUser(user);

    }

    function signOut(){

        setUser(null);

    }

    return(

        <AuthContext.Provider
            value={{
                user,
                signIn,
                signOut
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}

export function useAuth(){

    return useContext(AuthContext);

}