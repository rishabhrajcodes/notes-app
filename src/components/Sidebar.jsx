import { Plus, Archive, Trash } from "lucide-react";

export const Sidebar = () => (
  <aside className="flex h-full w-36 flex-col items-center border-r border-[#e8e8e8] rounded-tl-[32px] bg-white pt-9">
    <h1 className="text-xl font-medium text-black">Notes</h1>

    <nav className="mt-20 flex flex-col items-center gap-5">
      <button
        type="button"
        aria-label="Add note"
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#111] text-white hover:bg-black cursor-pointer"
      >
        <Plus size={26} />
      </button>

      <button
        type="button"
        aria-label="Archive notes"
        className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 cursor-pointer"
      >
        <Archive size={21} />
      </button>

      <button
        type="button"
        aria-label="Trash"
        className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 cursor-pointer"
      >
        <Trash size={21} />
      </button>
    </nav>
  </aside>
);
