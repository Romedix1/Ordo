import { Button } from "@/app/_components/ui/button";
import { Drawer } from "@base-ui/react";
import { X } from "lucide-react";

export const CloseModalBtn = () => {
  return (
    <Drawer.Close render={<Button variant="ghost" className="p-1" />}>
      <X className="size-8" />
    </Drawer.Close>
  );
};
