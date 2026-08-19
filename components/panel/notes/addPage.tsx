"use client";

import { dashboardAddNoteService } from "@/services/dashboard";
import { type AddNoteForms } from "@/validations/panel/addNote";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import PanelNotesForm from "./Form";

export default function PanelNotesAddNotePage() {
  const router = useRouter();

  const QueryClient = useQueryClient();

  const addNoteMutation = useMutation({
    mutationFn: dashboardAddNoteService,
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
      router.push("/panel/notes");
    },
    onError: () => {
      toast.error("Failed to add new note");
    },
  });

  const handelAddNote = async (formData: AddNoteForms) => {
    addNoteMutation.mutate(formData);
  };

  return <PanelNotesForm isLoading={addNoteMutation.isPending} handleSubmitFn={handelAddNote} />;
}
