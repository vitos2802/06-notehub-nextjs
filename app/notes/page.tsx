import { Suspense } from "react";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import NotesClient from "./Notes.client";
import { fetchNotes } from "@/lib/api";

export default function NotesPage() {
  return (
    <Suspense fallback={<p>Loading, please wait...</p>}>
      <NotesData />
    </Suspense>
  );
}

async function NotesData() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", "", 1],
    queryFn: () => fetchNotes({ search: "", page: 1 }),
    staleTime: 60_000,
  });

  return <NotesClient dehydratedState={dehydrate(queryClient)} />;
}
