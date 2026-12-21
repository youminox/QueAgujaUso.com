export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/queagujauso-chat";

export const OPEN_CHAT_EVENT = "qau-open-chat";
export const SELECT_FABRIC_EVENT = "qau-select-fabric";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function selectFabricInTool(fabricId: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(SELECT_FABRIC_EVENT, {
      detail: { fabricId },
    })
  );
  const el = document.getElementById("selector");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
