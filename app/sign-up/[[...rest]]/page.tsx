import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
    return(
        <div className="flex flex-col justify-center items-center home min-h-screen pt-16">
            <SignUp path="/sign-up" routing="path" />
        </div>
        )
}
