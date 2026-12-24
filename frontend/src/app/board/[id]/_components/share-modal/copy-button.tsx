import { Button } from "@/app/_components/ui";
import { Link } from "lucide-react";
import { usePathname } from "next/navigation";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

interface CopyButtonProps {
  setCopyError: Dispatch<SetStateAction<string>>;
}

export const CopyButton = ({ setCopyError }: CopyButtonProps) => {
  const [isCopied, setIsCopied] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    if (!isCopied) return;

    const timer = setTimeout(() => setIsCopied(false), 2000);

    return () => clearTimeout(timer);
  }, [isCopied]);

  const handleCopy = async () => {
    setCopyError("");

    try {
      const url = `${window.location.origin}${pathname}`;

      await navigator.clipboard.writeText(url);
      setIsCopied(true);
    } catch {
      setCopyError("Couldn't copy");
    }
  };

  return (
    <div className="flex flex-col gap-2 w-50 sm:w-fit sm:flex-row">
      <Button
        onClick={handleCopy}
        variant="secondary"
        className="shrink-0 w-full sm:w-fit"
      >
        <Link className="size-4" />
        {isCopied ? "Copied" : "Copy link"}
      </Button>
      <p className="text-xs text-zinc-500">
        Only people with access can open the link
      </p>
    </div>
  );
};
