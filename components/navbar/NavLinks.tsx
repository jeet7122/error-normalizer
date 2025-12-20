import Link from "next/link";
import {auth} from "@clerk/nextjs/server";
import {SignedIn, SignedOut, SignInButton, SignUp, SignUpButton, UserButton} from "@clerk/nextjs";

export default function NavLinks(){
    return (
        <ul className='flex gap-6'>
            <li>
                <Link href="/" className='hover:text-blue-400 hover:underline'>Home</Link>
            </li>
            <li>
                <Link href="/docs" className='hover:text-blue-400 hover:underline'>Docs</Link>
            </li>
            <li>
                <Link href="/normalize" className='hover:text-blue-400 hover:underline'>Normalize</Link>
            </li>
            <SignedOut>
                <SignInButton>
                    <span className='hover:text-blue-400 hover:underline'>Login</span>
                </SignInButton>
                <SignUpButton>
                    <span className='hover:text-blue-400 hover:underline'>SignUp</span>
                </SignUpButton>
            </SignedOut>
            <SignedIn>
                <UserButton/>
            </SignedIn>
        </ul>
    )
}