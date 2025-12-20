import Link from "next/link";
import {Bug} from "lucide-react";

export default function Logo(){
    return (
        <div>
            <Link href="/" className='flex'>
                <Bug className="w-6 h-6 mr-2" />
                <span className='text-md font-semibold'>Stack Simplify</span>
            </Link>
        </div>
    )
}