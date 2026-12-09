'use client';

import { signOut as serverSignOut } from '@/lib/actions/auth.action';
import { signOut as firebaseSignOut } from 'firebase/auth';
import { auth } from '@/firebase/client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

const LogoutButton = () => {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await serverSignOut();
            await firebaseSignOut(auth);
            toast.success('Logout Successfully');
            router.push('/sign-in');
            router.refresh();
        } catch (err) {
            toast.error('Logout Failed, Please Try Again');
            console.error(err);
        }
    };

    return (
        <Button
            onClick={handleLogout}
            className="w-fit rounded-full border border-[#567C8D] bg-[#567C8D] text-white hover:bg-[#C8D9E6] hover:text-[#2F4156] font-bold px-5 min-h-10 cursor-pointer transition-colors"
        >
            Logout
        </Button>
    );
};

export default LogoutButton;
