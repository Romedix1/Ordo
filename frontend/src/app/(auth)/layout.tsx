import { Footer } from "@/app/_components";
import { Logo } from "@/app/_components/ui";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="flex items-center justify-center flex-1 px-4">
        <main className="flex flex-col gap-6 mt-12">
          <div className="flex justify-center">
            <Logo />
          </div>

          {children}
        </main>
      </div>

      <Footer />
    </>
  );
}
