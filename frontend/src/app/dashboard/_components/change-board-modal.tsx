"use client";

import { Modal } from "@/app/_components/shared/modal";
import { Button, ErrorBox, Input, Textarea } from "@/app/_components/ui";
import { RadioInput } from "@/app/_components/ui/radio-input";
import { colorHEX } from "@/constants";
import { ValidationError } from "@/lib/auth";
import { createBoard } from "@/lib/board-actions";
import { useAuth } from "@/providers";
import { CreateBoardSchema, CreateBoardValues } from "@/schemas/create-board";
import { Drawer } from "@base-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export const changeBoardDialog = Drawer.createHandle<ChangeBoardPayload>();

interface ChangeBoardPayload {
  id: string;
  title: string;
  description: string;
  color: number;
}

export const ChangeBoardModal = () => (
  <Modal handle={changeBoardDialog}>
    {(board?: ChangeBoardPayload) => (
      <BoardForm
        key={board?.id ? `edit-${board.id}` : "new-board"}
        board={board}
      />
    )}
  </Modal>
);

const BoardForm = ({ board }: { board?: ChangeBoardPayload }) => {
  const isEdit = !!board;
  const { accessToken } = useAuth();
  const router = useRouter();

  const options = [
    ...Object.entries(colorHEX).map(([value, color]) => ({ value, color })),
  ];

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateBoardValues>({
    resolver: zodResolver(CreateBoardSchema),
    mode: "onTouched",
    defaultValues: {
      title: board?.title ?? "",
      description: board?.description ?? "",
      color: board?.color.toString() ?? options[0].value,
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    if (!accessToken) {
      return;
    }

    try {
      const response = await createBoard(data, accessToken);

      if (response) {
        reset();
        router.push(`/board/${response.id}`);
      }
    } catch (error) {
      if (error instanceof ValidationError) {
        Object.entries(error.errors).forEach(([field, messages]) => {
          setError(field as keyof CreateBoardValues, {
            message: messages[0],
          });
        });

        return;
      }

      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Try again.";

      setError("root", { message });
    }
  });

  return (
    <>
      <div className="flex justify-between items-center">
        <Drawer.Title className="text-xl font-semibold">
          {isEdit ? "Edit board" : "New board"}
        </Drawer.Title>

        <Drawer.Close render={<Button variant="ghost" className="p-1" />}>
          <X className="w-8 h-8" />
        </Drawer.Close>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-4 sm:gap-5">
        <Input
          {...register("title")}
          label="Name"
          id="name"
          placeholder="e.g. Project workflow"
          error={errors.title?.message}
          required
        />

        <Textarea
          {...register("description")}
          id="board-description"
          label="Description"
          error={errors.description?.message}
          action={<span>optional</span>}
          placeholder=""
          tip="Shown under the board name"
        />

        <RadioInput {...register("color")} label="Color" options={options} />

        {errors.root?.message && <ErrorBox error={errors.root.message} />}
        {errors.color?.message && <ErrorBox error={errors.color.message} />}

        <div className="flex justify-end gap-2 w-full sm:justify-end">
          <Drawer.Close
            render={<Button type="button" variant="secondary" />}
            className="w-full sm:w-fit"
          >
            Cancel
          </Drawer.Close>

          <Button
            type="submit"
            className="w-full sm:w-fit"
            disabled={isSubmitting}
          >
            {isEdit ? "Save changes" : "Create board"}
          </Button>
        </div>
      </form>
    </>
  );
};
