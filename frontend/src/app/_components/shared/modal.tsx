"use client";

import { Drawer } from "@base-ui/react";
import { cn } from "cn";
import { ReactElement, ReactNode } from "react";

interface ModalProps<Payload> {
  handle?: Drawer.Handle<Payload>;
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: (payload: Payload | undefined) => ReactNode;
}

export const Modal = <Payload,>({
  trigger,
  handle,
  open,
  onOpenChange,
  children,
}: ModalProps<Payload>) => {
  return (
    <Drawer.Root
      swipeDirection="down"
      handle={handle}
      open={open}
      onOpenChange={(open) => onOpenChange?.(open)}
    >
      {({ payload }) => (
        <>
          {trigger && <Drawer.Trigger render={trigger} />}

          <Drawer.Portal>
            <Drawer.Backdrop className="fixed inset-0 z-20 bg-black/70" />

            <Drawer.Viewport>
              <Drawer.Popup
                className={cn(
                  "fixed bottom-0 sm:left-1/2 sm:top-1/2 z-30 sm:-translate-x-1/2 sm:-translate-y-1/2",
                  "px-4 py-3 sm:p-6 w-screen sm:w-110 sm:h-fit",
                  "flex flex-col gap-4 sm:gap-5",
                  "bg-card border border-border rounded-xl",
                )}
              >
                <div
                  aria-hidden="true"
                  className="mx-auto sm:hidden h-1 w-9 cursor-grab rounded-full bg-secondary"
                />

                <Drawer.Content className={"flex flex-col gap-4 sm:gap-5"}>
                  {children(payload as Payload)}
                </Drawer.Content>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </>
      )}
    </Drawer.Root>
  );
};
