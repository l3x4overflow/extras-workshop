import React from "react";
import Connected from "./connected";
import Topbar from "./topbar";
import Loader from "./loader";
import { SERVER_URL } from "./constantData";
import { useParams } from "react-router";
import { Gift, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";

const MainPage: React.FC = () => {
    const [isConnected, setIsConnected] = React.useState<boolean>(false);
    const [userData, setUserData] = React.useState<any>(null);
    const [userDataLoading, setUserDataLoading] = React.useState<boolean>(true);

    const [action, setAction] = React.useState<any>(null);
    const [actionLoading, setActionLoading] = React.useState<boolean>(false);
    const [dialogOpen, setDialogOpen] = React.useState<boolean>(false);

    const { x } = useParams();
    const navigate = useNavigate();

    const handlePay = async () => {
        setActionLoading(true);
        const res = await fetch(`${SERVER_URL}/api/pay/airdrop-1usd`, {
            method: 'POST',
            credentials: 'include'
        });
        const data = await res.json();
        setActionLoading(false);
        if (!data.ok) return toast.error(data.error || 'Error processing payment');
        toast.success('Payment successful! You received $1');
        setAction(data);
        setDialogOpen(true);
    }

    const handleMint = async () => {
        setActionLoading(true);
        const res = await fetch(`${SERVER_URL}/api/items/mystery-mint`, {
            method: 'POST',
            credentials: 'include'
        });
        const data = await res.json();
        setActionLoading(false);
        if (!data.ok) return toast.error(data.error || 'Error minting Mistery Box');
        toast.success('Mystery Box minted!');
        setAction(data);
        setDialogOpen(true);
    }

    const handleMe = async () => {
        setUserDataLoading(true);
        const res = await fetch(`${SERVER_URL}/api/handcash/me`, {
            method: 'GET',
            credentials: 'include'
        });
        const data = await res.json();
        setUserDataLoading(false);
        if (!data.ok) return;

        setIsConnected(true);
        setUserData(data.profile);
    }

    React.useEffect(() => {
        handleMe();
    }, []);

    if (userDataLoading) {
        return (
            <div className='w-full h-screen flex justify-center items-center'>
                <Loader />
            </div>
        )
    }

    if (x !== 'claim' && x !== 'misterybox') {
        return (
            <div className="w-full h-screen flex flex-col items-center justify-center gap-6">
                <button
                    className="px-6 py-3 rounded-lg bg-[#55FF97] text-black font-semibold text-lg hover:bg-[#46CE7A] transition"
                    onClick={() => navigate('/claim')}
                >
                    Go to Claim
                </button>
                <button
                    className="px-6 py-3 rounded-lg bg-[#55FF97] text-black font-semibold text-lg hover:bg-[#46CE7A] transition"
                    onClick={() => navigate('/misterybox')}
                >
                    Go to Mistery Box
                </button>
            </div>
        );
    }

    return (
        <div className='h-screen w-full flex justify-center items-center'>
            <div className='relative lg:max-w-xl w-full border-1 border-gray-500/20 rounded-lg lg:h-150 h-screen overflow-hidden'>
                {!isConnected && <Connected isConnected={isConnected} setIsConnected={setIsConnected} />}

                {isConnected && <Topbar userData={userData} />}

                {isConnected && x === 'claim' &&
                    <div className='h-full w-full flex items-center justify-center'>
                        <button className='w-xs items-center justify-center flex flex-col gap-3 hover:scale-105 font-medium cursor-pointer bg-[#55FF97] rounded-lg text-black duration-200 hover:bg-[#46CE7A] p-3 text-lg' onClick={handlePay} disabled={actionLoading}>
                            <Gift className='size-20' />
                            <div className='flex gap-1'>
                                {actionLoading && <LoaderCircle className='animate-spin' />}
                                <p className='text-xl'>CLAIM $1</p>
                            </div>
                        </button>
                        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                            <DialogContent className="flex flex-col items-center">
                                <DialogHeader>
                                    <DialogTitle className="text-center">
                                        Congratulations! You received $1
                                    </DialogTitle>
                                </DialogHeader>
                                <div className="flex flex-col items-center gap-2 mt-4">
                                    <p className="text-lg text-gray-300">
                                        <span className="font-semibold">Paid to:</span> {action?.to}
                                    </p>
                                    <p className="text-lg text-gray-300">
                                        <span className="font-semibold">Amount:</span> ${action?.amountUsd}
                                    </p>
                                    <a
                                        href={`https://whatsonchain.com/tx/${action?.txid}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-green-500 underline mt-2"
                                    >
                                        Transaction Link
                                    </a>
                                </div>
                                <div className="w-full flex justify-center items-center mt-4">
                                    <DialogClose asChild>
                                        <button className="bg-gray-700 text-white px-4 py-2 rounded-lg">Close</button>
                                    </DialogClose>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                }

                {isConnected && x === 'misterybox' &&
                    <div className='h-full w-full flex items-center justify-center'>
                        <button
                            className='w-xs items-center justify-center flex flex-col gap-3 hover:scale-105 font-medium cursor-pointer bg-[#55FF97] rounded-lg text-black duration-200 hover:bg-[#46CE7A] p-3 text-lg'
                            onClick={handleMint}
                            disabled={actionLoading}
                        >
                            <Gift className='size-20' />
                            <div className='flex gap-1'>
                                {actionLoading && <LoaderCircle className='animate-spin' />}
                                <p className='text-xl'>CLAIM TOKEN</p>
                            </div>
                        </button>
                        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                            <DialogContent className="flex flex-col items-center">
                                <DialogHeader>
                                    <DialogTitle className="text-center">
                                        Token Sent
                                    </DialogTitle>
                                </DialogHeader>
                                <img
                                    src="https://static.wikia.nocookie.net/robloxbedwars/images/3/3e/Lucky_Block.png"
                                    alt="Mistery Box"
                                    className="w-32 h-32 rounded-lg mx-auto my-4"
                                />
                                <p className="text-lg text-gray-300 font-semibold mb-2">Mistery Box</p>
                                <a
                                    href={`https://whatsonchain.com/tx/${action?.txid}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-green-500 underline mt-2"
                                >
                                    Transaction Link
                                </a>
                                <div className="w-full flex justify-center items-center mt-4">
                                    <DialogClose asChild>
                                        <button className="bg-gray-700 text-white px-4 py-2 rounded-lg">Close</button>
                                    </DialogClose>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                }
            </div>
        </div>
    )
}

export default MainPage;