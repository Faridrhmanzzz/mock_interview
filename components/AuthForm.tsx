"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from "@/components/ui/form"

import Image from "next/image"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { toast } from "sonner"
// import FormField from "@/components/FormField"
import { useRouter } from "next/navigation"

// ✅ TAMBAHAN IMPORT FIREBASE
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/firebase/client" // pastikan path sesuai

// ✅ IMPORT FUNCTION CUSTOM
import { signIn, signUp } from "@/lib/actions/auth.action" // sesuaikan path

const authFormSchema = (type: FormType) => {
    return z.object({
        name: type === "sign-up"
            ? z.string({ message: "This field is required, minimum 3 characters." })
                .trim()
                .min(1, { message: "This field is required, minimum 3 characters." })
                .min(3, { message: "Minimum 3 characters required." })
            : z.string().optional(),
        email: z.string({ message: "This field is required. Example: user@gmail.com" })
            .trim()
            .min(1, { message: "This field is required. Example: user@gmail.com" })
            .email({ message: "Please enter a valid email address. Example: user@gmail.com" }),
        password: type === "sign-up"
            ? z.string({ message: "This field is required, minimum 6 characters." })
                .min(1, { message: "This field is required, minimum 6 characters." })
                .min(6, { message: "Minimum 6 characters required." })
            : z.string().min(1, { message: "Password is required" }),
    })
}

const AuthForm = ({ type }: { type: FormType }) => {
    const router = useRouter();
    const formSchema = authFormSchema(type)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        mode: "onSubmit",
        reValidateMode: "onChange",
        defaultValues: {
            name: "",
            email: "",
            password: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            if (type === "sign-up") {
                const { name, email, password } = values;

                // ✅ FIX FUNCTION NAME
                const userCredentials = await createUserWithEmailAndPassword(auth, email, password)

                const result = await signUp({
                    uid: userCredentials.user.uid, // ✅ FIX TYPO
                    name: name!,
                    email,
                    password,
                })

                if (!result.success) {
                    if (
                        result?.message?.includes("already registered") ||
                        result?.message?.includes("already in use") ||
                        result?.message?.includes("already exists")
                    ) {
                        const emailRegisteredMessage = "This email is already registered. Please sign in.";
                        form.setError("email", {
                            type: "manual",
                            message: emailRegisteredMessage,
                        });
                        toast.error(emailRegisteredMessage);
                    } else {
                        toast.error(result?.message);
                    }
                    return;
                }

                toast.success('Account created successfully. Please sign in');
                router.push('/sign-in')

            } else {
                // ✅ TAMBAHAN SIGN IN
                const { email, password } = values;

                // FIX: Menambahkan nama variabel userCredential dan menghapus 'await' yang salah posisi
                const userCredential = await signInWithEmailAndPassword(auth, email, password);

                const idToken = await userCredential.user.getIdToken();

                if (!idToken) {
                    toast.error("Sign in failed")
                    return;
                }

                const result = await signIn({
                    email, idToken
                })

                if (!result?.success) {
                    toast.error(result?.message || "Sign in failed");
                    return;
                }

                toast.success('Sign in successfully.');
                router.push('/')
            }
        } catch (error: any) {
            console.log(error)
            const isEmailAlreadyInUse =
                error?.code === "auth/email-already-in-use" ||
                error?.code === "auth/email-already-exists" ||
                error?.message?.includes("auth/email-already-in-use") ||
                error?.message?.includes("email-already-in-use");

            if (isEmailAlreadyInUse) {
                const emailRegisteredMessage = "This email is already registered. Please sign in.";
                form.setError("email", {
                    type: "manual",
                    message: emailRegisteredMessage,
                });
                toast.error(emailRegisteredMessage);
            } else {
                toast.error(`There was an error: ${error.message}`)
            }
        }
    }

    const isSignIn = type === "sign-in"
    const inputClassName =
        "h-12 rounded-full border-[#DDD3CB] bg-[#FAF7F5] dark:bg-[#FAF7F5] px-5 text-[#2F4156] placeholder:text-[#8A94A6] focus-visible:border-[#567C8D] focus-visible:ring-[#567C8D]/25"

    return (
        <div className="w-full max-w-[566px] lg:min-w-[566px] rounded-2xl border border-[#E4DBD4] bg-white shadow-[0_12px_36px_rgba(47,65,86,0.08)]">
            <div className="flex flex-col gap-6 py-14 px-10 text-[#2F4156]">

                <div className="flex flex-row gap-2.5 justify-center items-center">
                    <Image src="/logo.svg" alt="Logo" width={36} height={36} />
                    <h2 className="text-[#2F4156]">Interview Simulation</h2>
                </div>

                <h3 className="text-[#2F4156]">Let's Practice Your Interview</h3>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6 mt-4">

                        {!isSignIn && (
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input className={inputClassName} placeholder="Your name" {...field} />
                                        </FormControl>
                                        <FormMessage name="name" />
                                    </FormItem>
                                )}
                            />
                        )}

                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input className={inputClassName} placeholder="Your email address" {...field} />
                                    </FormControl>
                                    <FormMessage name="email" />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input className={inputClassName} type="password" placeholder="Enter your password" {...field} />
                                    </FormControl>
                                    <FormMessage name="password" />
                                </FormItem>
                            )}
                        />

                        <Button
                            className="w-full h-11 rounded-full bg-[#2F4156] text-white font-bold hover:bg-[#233243] cursor-pointer"
                            type="submit"
                        >
                            {isSignIn ? "Sign In" : "Create an Account"}
                        </Button>

                    </form>
                </Form>

                <p className="text-center text-[#567C8D]">
                    {isSignIn ? "No account yet?" : "Have an account already?"}
                    <Link
                        href={!isSignIn ? "/sign-in" : "/sign-up"}
                        className="font-bold text-[#2F4156] hover:text-[#567C8D] ml-1"
                    >
                        {!isSignIn ? "Sign In" : "Sign Up"}
                    </Link>
                </p>

            </div>
        </div>
    )
}

export default AuthForm