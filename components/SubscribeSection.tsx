"use client";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";



const schema = z.object({
    email: z.string().email("Please enter a valid email"),
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    company: z.string().optional(),
   
  });
  type FormValues = z.infer<typeof schema>;

export default function SubscribeSection() {

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
      } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
          email: "",
          firstName: "",
          lastName: "",
          company: "",
        },
      });
    const onSubmit = () => {
        alert("Form submitted:");
        reset();
    };

    return (
        <section className="border-y border-border py-16 my-16">
                <div className="pt-8 lg:pt-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] items-start gap-6 border-gray-200 pb-2 ">
                    <div>
                        <header>
                            <h2 className="   text-ink leading-tight
              lg:text-[2.6rem] lg:font-normal 
              xl:text-[2.5rem] xl:font-light">
                                
                                World class ideas
                                <br />
                                right in your inbox
                            </h2>
                        </header>
                        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 mr-30">
                            <fieldset className="grid grid-cols-1 sm:grid-cols-2">
                                <input
                                    type="email"
                                    required
                                    placeholder="Your email *"
                                    {...register("email", { required: true })}
                                    className="
                  h-12 w-full rounded-lg border
                  border-[color:var(--color-accent-300)]
                  bg-white px-4 text-sm text-ink
                  placeholder:text-ink/60
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500
                "
                                />
                                <input
                                    type="text"
                                    placeholder="Your company name"
                                    {...register("company")}
                                    className="
                  h-12 w-full rounded-lg border
                  border-[color:var(--color-accent-200)]
                  bg-white px-4 text-sm text-ink
                  placeholder:text-ink/60
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500
                "
                                />
                                <input
                                    type="text"
                                    placeholder="First name"
                                    {...register("firstName")}
                                    className="
                  h-12 w-full rounded-lg border
                  border-[color:var(--color-accent-200)]
                  bg-white px-4 text-sm text-ink
                  placeholder:text-ink/60
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500
                "
                                />
                                <input
                                    type="text"
                                    placeholder="Last name"
                                    {...register("lastName")}
                                    className="
                  h-12 w-full rounded-lg border
                  border-[color:var(--color-accent-200)]
                  bg-white px-4 text-sm text-ink
                  placeholder:text-ink/60
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500
                "
                                />
                            </fieldset>
                            <button
                                type="submit"
                                className="
                mt-5 inline-flex cursor-pointer items-center justify-center
                rounded-md bg-accent-800 px-10 py-2.5
                text-sm font-semibold text-white
                hover:bg-accent-700 transition-colors
                disabled:opacity-60
              "
                            >
                                Subscribe
                            </button>
                            <div className="mt-4 flex items-start gap-3">
                                <p className="text-sm text-ink/90">
                                    By filling out this form you agree to the terms and conditions in our{" "}
                                    <a href="/privacy" target="_blank" className="underline text-accent-700 hover:text-accent-600 font-bold">
                                        privacy notice
                                    </a>.
                                </p>
                            </div>
                        </form>
                    </div>
                    <div className="relative h-80 w-80 mx-auto lg:mx-3">
                        <Image
                            src="/images/newsletter.png"
                            alt="Newsletter"
                            fill
                            sizes="280px"
                            className="object-contain"
                            priority={false}
                        />
                    </div>
                </div>
        </section>
    );
}
