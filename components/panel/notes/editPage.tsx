"use client";

import {
  dashboardEditNoteService,
  dashboardNoteService,
} from "@/services/dashboard";
import { type AddNoteForms } from "@/validations/panel/addNote";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import PanelNotesForm from "./Form";

export default function PanelNotesEditNotePage() {
  const router = useRouter();
  const id = useSearchParams().get("id") || "";

  const { data: note } = useQuery({
    queryKey: ["note"],
    queryFn: () => dashboardNoteService(id),
  });

  const QueryClient = useQueryClient();

  const editNoteMutation = useMutation({
    mutationFn: dashboardEditNoteService,
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["notes"] });
      router.push("/panel/notes");
    },
    onError: () => {
      toast.error("Failed to edit note");
    },
  });

  const handelAddNote = async (formData: AddNoteForms) => {
    editNoteMutation.mutate({ ...formData, id });
  };

  return (
    <PanelNotesForm
      title={note?.title}
      content={note?.content}
      handleSubmitFn={handelAddNote}
      isLoading={editNoteMutation.isPending}
    />
  );
}
