import { ReactNode } from 'react'
import Image from "next/image"
import Link from "next/link"
import { isAuthenticated } from "@/lib/actions/auth.action";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";


const RootLayout = async ({ children }: { children: ReactNode }) => {
    // UBAH: Nama variabel menjadi 'isAuth' agar tidak bentrok dengan nama fungsi
    const isAuth = await isAuthenticated();

    if (!isAuth) redirect('/sign-in');

    return (
        <div className="flow-root min-h-screen w-full bg-[#C8D9E6]">
            <div className="root-layout !my-0 py-12 max-sm:py-8">
                <nav className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/logo.svg" alt="Logo" width={36} height={36} />
                        <h2 className="text-[#2F4156]">Interview Simulation</h2>
                    </Link>
                    <LogoutButton />
                </nav>

                {children}
            </div>
        </div>
    )
}

export default RootLayout