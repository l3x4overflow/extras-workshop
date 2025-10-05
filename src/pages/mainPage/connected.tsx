import { Loader, LoaderCircle } from "lucide-react";
import { SERVER_URL } from "./constantData";
import React from "react";

interface ConnectedProps {
    children?: React.ReactNode;
    isConnected: boolean;
    setIsConnected: (arg: boolean) => void;
}

const Connected: React.FC<ConnectedProps> = ({ children, isConnected }) => {
    const [connectLoading, setConnectLoading] = React.useState<boolean>(false);
    const handleConnect = async () => {
        setConnectLoading(true);
        const res = await fetch(`${SERVER_URL}/api/handcash/auth-url`);
        const data = await res.json();

        
        window.location.href = data.url;
        return null;
    }

    return (
        <div className='h-full w-full flex items-center justify-center'>
            {isConnected ?
                children
                :
                <button className='items-center justify-center flex gap-1 hover:scale-105 font-medium cursor-pointer bg-[#55FF97] rounded-lg text-black duration-200 hover:bg-[#46CE7A] p-3 text-lg' onClick={() => handleConnect()} disabled={connectLoading}>
                    {connectLoading && <LoaderCircle className='animate-spin' />}
                    Connect Wallet
                </button>}
        </div>
    )
}

export default Connected