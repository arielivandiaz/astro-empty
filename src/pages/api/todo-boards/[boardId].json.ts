import type { APIContext } from "astro";
import { getTodoBoard } from "@/api/todoBoards";

export async function GET({ params }: APIContext) {
  const boardId = params.boardId ?? "classic";
  const payload = await getTodoBoard(boardId);

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
