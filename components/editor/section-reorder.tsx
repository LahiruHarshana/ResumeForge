"use client";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { useResumeStore } from "@/stores/resume-store";
import { SECTION_LABELS } from "@/lib/constants";

function SortableItem({ id }: { id: string }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-2 border border-dashed border-border bg-background px-3 py-2 text-sm font-light text-zinc-400 select-none"
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab touch-none text-zinc-600 hover:text-foreground"
        aria-label="Drag to reorder"
      >
        <GripVertical size={14} />
      </button>
      <span className="capitalize">{SECTION_LABELS[id] ?? id}</span>
    </div>
  );
}

export function SectionReorder() {
  const order = useResumeStore((state) => state.data.sectionOrder);
  const reorder = useResumeStore((state) => state.reorderSections);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = order.indexOf(String(active.id));
      const newIndex = order.indexOf(String(over.id));
      reorder(arrayMove(order, oldIndex, newIndex));
    }
  }

  return (
    <div className="space-y-3 border border-dashed border-border bg-background/80 p-5">
      <div>
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">Layout</p>
        <h3 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">Section order</h3>
      </div>
      <p className="text-xs font-light text-zinc-500">Drag to reorder sections in the preview.</p>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <div className="space-y-1">
            {order.map((id) => (
              <SortableItem key={id} id={id} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
