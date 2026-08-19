"use client";

import Btn from "@/components/generic/btn";
import Card from "@/components/generic/card";
import Input from "@/components/generic/input";
import Textarea from "@/components/generic/textarea";
import { AddNoteSchema, type AddNoteForms } from "@/validations/panel/addNote";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function PanelNotesForm({
  title = "",
  content = "",
  handleSubmitFn,
  isLoading=false
}: {
  title?: string;
  content?: string;
  handleSubmitFn: (formData: AddNoteForms) => void;
  isLoading?:boolean
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddNoteForms>({
    resolver: zodResolver(AddNoteSchema),
  });

  const submitfn = async (formData: AddNoteForms) => {
    handleSubmitFn(formData);
    reset();
  };

  return (
    <Card
      as="form"
      onSubmit={handleSubmit(submitfn)}
      className="max-w-[400px] mx-auto"
    >
      <Input
        defaultValue={title}
        msg={errors.title?.message}
        showMsg={!!errors.title?.message}
        {...register("title")}
        label="note name"
        wrapClasses="mb-4"
      />
      <Textarea
        defaultValue={content}
        msg={errors.content?.message}
        showMsg={!!errors.content?.message}
        {...register("content")}
        label="note content"
        wrapClasses="mb-4"
      />
      <Btn
        type="submit"
        size="sm"
        rounded
        iconPlace="end"
        className="ms-auto"
        icon={title?"icon-send":"icon-add-circle"}
        loading={isLoading}
      >
        {title?
        "Edit Note":
        "Add Note"
      }
      </Btn>
    </Card>
  );
}
