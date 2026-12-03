
"use client";

import { useRef, useState } from "react";
import { X, ImageOff, ImagePlus } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

import {
  useDeleteTodoImage,
  useAddTodoImages,
} from "@/hooks/useTodos";

import type { Todo } from "@/types/todo.types";

type Props = {
  todoId: number;
  images: Todo["images"];
};

export default function TodoImages({
  todoId,
  images,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [error, setError] = useState("");

  const deleteMutation = useDeleteTodoImage();
  const addMutation = useAddTodoImages();

  const imageList = images ?? [];

  const isPending =
    addMutation.isPending || deleteMutation.isPending;

  const handleAddImages = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files ?? []);

    e.target.value = "";
    setError("");

    if (!files.length) return;

    if (files.length > 5) {
      setError("Maximum 5 images per upload");
      return;
    }

    if (imageList.length + files.length > 10) {
      setError("Maximum 10 images per task");
      return;
    }

    const invalidFile = files.some(
      (file) =>
        file.size > 5 * 1024 * 1024 ||
        !/\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)
    );

    if (invalidFile) {
      setError("Invalid image format or size");
      return;
    }

    const formData = new FormData();

    files.forEach((file) => {
      formData.append("images", file);
    });

    addMutation.mutate({
      id: todoId,
      formData,
    });
  };

  return (
    <div className="space-y-3">
      {imageList.length > 0 ? (
        <Carousel
          opts={{
            loop: true,
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent>
            {imageList.map((image, index) => (
              <CarouselItem key={image.id}>
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={image.url}
                    alt="Task image"
                    className="h-48 w-full object-cover"
                  />

                  <button
                    type="button"
                    aria-label="Delete image"
                    disabled={isPending}
                    onClick={() => {
                      setError("");
                      deleteMutation.mutate(image.id);
                    }}
                    className="absolute right-2 top-2 z-10 rounded-full bg-black/60 p-1.5 text-white hover:bg-red-600 disabled:opacity-50"
                  >
                    <X size={18} />
                  </button>

                  <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-1 text-xs text-white">
                    {index + 1} / {imageList.length}
                  </span>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {imageList.length > 1 && (
            <>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </>
          )}
        </Carousel>
      ) : (
        <div className="flex h-48 flex-col items-center justify-center rounded-xl bg-gray-100 text-gray-400">
          <ImageOff size={32} />
          <p>No images</p>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".jpg,.jpeg,.png,.webp,.gif"
        onChange={handleAddImages}
        disabled={isPending}
        className="hidden"
      />

      {/* Add Images */}
      <button
        type="button"
        disabled={isPending || imageList.length >= 10}
        onClick={() => inputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed p-2 text-sm text-blue-600 transition hover:bg-blue-50 disabled:opacity-50"
      >
        <ImagePlus size={18} />

        {addMutation.isPending
          ? "Uploading..."
          : `Add Images (${imageList.length}/10)`}
      </button>

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

      {addMutation.isError && (
        <p className="text-sm text-red-500">
          {addMutation.error.message}
        </p>
      )}

      {deleteMutation.isError && (
        <p className="text-sm text-red-500">
          {deleteMutation.error.message}
        </p>
      )}
    </div>
  );
}
