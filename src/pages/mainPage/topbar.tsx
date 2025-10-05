import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { CircleUser, CircleUserRound, Tag, ToyBrick } from "lucide-react";
import type React from "react";
import { SERVER_URL } from "./constantData";
import { useParams } from "react-router";

const Topbar: React.FC = ({ userData }) => {

    const { x } = useParams();

    const handleLogout = async () => {
        const resp = await fetch(`${SERVER_URL}/api/handcash/logout`, {
            method: 'GET',
            credentials: 'include',
        });
        window.location.reload();
    }

    return (
        <div className='border-b-1 border-gray-500/20 w-full p-6 flex justify-between items-center'>
            <div className='flex gap-3 items-center justify-center'>
                <div className='flex justify-center items-center p-2 bg-[#55FF97] rounded-full'>
                    <ToyBrick className='size-7 text-black' />
                </div>
                <div>
                    {
                        x === 'claim' ?
                            <>
                                <h1 className='text-xl font-medium'>Claim</h1>
                                <p className='text-gray-500'>Claim $1 to your Wallet.</p>
                            </>
                            :
                            <>
                                <h1 className='text-xl font-medium'>Mistery Box</h1>
                                <p className='text-gray-500'>Get a mistery box token.</p>
                            </>

                    }
                </div>
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <CircleUserRound className='cursor-pointer size-8 hover:scale-115 duration-200 hover:text-[#55FF97]' />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuLabel>Profile</DropdownMenuLabel>
                    <DropdownMenuGroup>
                        <DropdownMenuItem className='flex gap-2'>
                            <img src={userData.avatarUrl} className='size-6' />
                            ${userData.handle}
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleLogout()}>
                        Logout
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}

export default Topbar;