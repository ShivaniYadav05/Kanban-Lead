import React from 'react';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import Column from './Column';

export default function Board({ columns, setColumns, leads, setLeads, addLead, search }) {
  const onDragEnd = result => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const startCol = columns[source.droppableId];
    const finishCol = columns[destination.droppableId];

    // moving within same column
    if (startCol === finishCol) {
      const newLeadIds = Array.from(startCol.leadIds);
      newLeadIds.splice(source.index, 1);
      newLeadIds.splice(destination.index, 0, draggableId);
      const newCol = { ...startCol, leadIds: newLeadIds };
      setColumns(prev => ({ ...prev, [newCol.id]: newCol }));
      return;
    }

    // moving to different column
    const startLeadIds = Array.from(startCol.leadIds);
    startLeadIds.splice(source.index, 1);
    const newStart = { ...startCol, leadIds: startLeadIds };

    const finishLeadIds = Array.from(finishCol.leadIds);
    finishLeadIds.splice(destination.index, 0, draggableId);
    const newFinish = { ...finishCol, leadIds: finishLeadIds };

    setColumns(prev => ({ ...prev, [newStart.id]: newStart, [newFinish.id]: newFinish }));
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="board">
        {Object.values(columns).map(column => (
          <Droppable droppableId={column.id} key={column.id}>
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps} className="column-wrapper">
                <Column
                  column={column}
                  leads={leads}
                  setLeads={setLeads}
                  addLead={addLead}
                  search={search}
                />
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
