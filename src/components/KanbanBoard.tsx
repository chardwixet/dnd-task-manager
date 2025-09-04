import React, { useState } from "react";
import PlusIcon from "../icons/PlusIcon";
import type { Column } from "../types";

type Props = {};

export default function KanbanBoard({}: Props) {
  const [columns, setColumns] = useState<Column[]>([]);

  function createNewColumn() {}

  return (
    <div
      className="
      m-auto
      flex
      min-h-screen
      w-full
      items-center
      overflow-x-auto
      overflow-y-hidden
      px-[40px]
    "
    >
      <div className="m-auto">
        <button
          onClick={}
          className="
      h-[60px]
      w-[350px]
      min-w-[350px]
      cursor-pointer
      rounded-lg
      bg-mainBackground
      border-2
      border-columnBackground
      p-4
      ring-rose-500
      hover:ring-2
      flex
      gap-2
      "
        >
          <PlusIcon />
          Add Column
        </button>
      </div>
    </div>
  );
}
