import React, { useState, useEffect } from 'react';

export default function App() {
  const [boards, setBoards] = useState(() => JSON.parse(localStorage.getItem('kb_boards')) || [{ id: 1, name: "Main Project Board" }]);
  const [lists, setLists] = useState(() => JSON.parse(localStorage.getItem('kb_lists')) || [
    { id: 1, boardId: 1, name: "To Do" },
    { id: 2, boardId: 1, name: "In Progress" },
    { id: 3, boardId: 1, name: "Done" }
  ]);
  const [cards, setCards] = useState(() => JSON.parse(localStorage.getItem('kb_cards')) || [
    { id: 1, listId: 1, title: "Setup Project Architecture", tags: ["Setup"], member: "Abhay", dueDate: "2026-06-25" },
    { id: 2, listId: 2, title: "Implement Kanban UI Component", tags: ["Frontend"], member: "Rahul", dueDate: "2026-06-22" }
  ]);

  const [newCardTitle, setNewCardTitle] = useState({});
  const [newListName, setNewListName] = useState("");
  const [newBoardName, setNewBoardName] = useState("");

  useEffect(() => { localStorage.setItem('kb_boards', JSON.stringify(boards)); }, [boards]);
  useEffect(() => { localStorage.setItem('kb_lists', JSON.stringify(lists)); }, [lists]);
  useEffect(() => { localStorage.setItem('kb_cards', JSON.stringify(cards)); }, [cards]);

  const addBoard = () => {
    if (!newBoardName.trim()) return;
    setBoards([...boards, { id: Date.now(), name: newBoardName }]);
    setNewBoardName("");
  };

  const addList = (boardId) => {
    if (!newListName.trim()) return;
    setLists([...lists, { id: Date.now(), boardId, name: newListName }]);
    setNewListName("");
  };

  const deleteList = (listId) => {
    setLists(lists.filter(l => l.id !== listId));
    setCards(cards.filter(c => c.listId !== listId));
  };

  const addCard = (listId) => {
    if (!newCardTitle[listId] || !newCardTitle[listId].trim()) return;
    const newCard = {
      id: Date.now(),
      listId: listId,
      title: newCardTitle[listId],
      tags: ["Feature"],
      member: "Abhay Yadav",
      dueDate: new Date().toISOString().split('T')
    };
    setCards([...cards, newCard]);
    setNewCardTitle({ ...newCardTitle, [listId]: "" });
  };

  const deleteCard = (cardId) => {
    setCards(cards.filter(c => c.id !== cardId));
  };

  const moveCard = (cardId, newListId) => {
    setCards(cards.map(c => c.id === cardId ? { ...c, listId: newListId } : c));
  };

  return (
    <div style={{ padding: '20px', fontFamily: '"Segoe UI", Roboto, sans-serif', background: '#e0e4ec', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', background: '#fff', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ margin: 0, color: '#1a202c' }}>📋 Trello-style Kanban Engine Active</h2>
        <div>
          <input 
            type="text" 
            placeholder="New Board Name..." 
            value={newBoardName} 
            onChange={(e) => setNewBoardName(e.target.value)}
            style={{ padding: '8px', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button onClick={addBoard} style={{ padding: '8px 15px', background: '#4a154b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>+ Create Board</button>
        </div>
      </div>
      
      {boards.map(board => (
        <div key={board.id} style={{ marginBottom: '40px', background: '#f7fafc', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ margin: 0, color: '#2d3748', borderBottom: '2px solid #4a154b', paddingBottom: '5px' }}>📌 {board.name}</h3>
            <div>
              <input 
                type="text" 
                placeholder="New Column/List..." 
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                style={{ padding: '6px', marginRight: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
              <button onClick={() => addList(board.id)} style={{ padding: '6px 12px', background: '#319795', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>+ Add List</button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '10px' }}>
            {lists.filter(l => l.boardId === board.id).map(list => (
              <div key={list.id} style={{ background: '#edf2f7', borderRadius: '6px', padding: '12px', width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <strong style={{ color: '#4a5568' }}>{list.name}</strong>
                  <button onClick={() => deleteList(list.id)} style={{ background: 'none', border: 'none', color: '#e53e3e', cursor: 'pointer', fontSize: '12px' }}>❌</button>
                </div>
                
                <div style={{ minHeight: '50px' }}>
                  {cards.filter(c => c.listId === list.id).map(card => (
                    <div key={card.id} style={{ background: '#fff', padding: '12px', borderRadius: '4px', marginBottom: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', position: 'relative' }}>
                      <button onClick={() => deleteCard(card.id)} style={{ position: 'absolute', right: '5px', top: '5px', background: 'none', border: 'none', color: '#cbd5e0', cursor: 'pointer', fontSize: '10px' }}>✕</button>
                      <h4 style={{ margin: '0 0 8px 0', color: '#2d3748', fontSize: '14px' }}>{card.title}</h4>
                      
                      <div style={{ display: 'flex', gap: '5px', marginBottom: '8px' }}>
                        {card.tags.map((t, idx) => (
                          <span key={idx} style={{ background: '#e2e8f0', padding: '2px 6px', borderRadius: '3px', fontSize: '10px', color: '#4a5568' }}>{t}</span>
                        ))}
                      </div>

                      <div style={{ fontSize: '11px', color: '#718096', marginBottom: '8px' }}>
                        <span>👤 {card.member}</span> | <span>📅 {card.dueDate}</span>
                      </div>

                      <div style={{ display: 'flex', gap: '4px', marginTop: '5px', flexWrap: 'wrap' }}>
                        {lists.filter(l => l.boardId === board.id && l.id !== list.id).map(l => (
                          <button key={l.id} onClick={() => moveCard(card.id, l.id)} style={{ fontSize: '10px', padding: '2px 5px', background: '#fff', border: '1px solid #cbd5e0', borderRadius: '3px', cursor: 'pointer' }}>
                            ➡ {l.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                  <input 
                    type="text" 
                    placeholder="Write card task..." 
                    value={newCardTitle[list.id] || ""}
                    onChange={(e) => setNewCardTitle({ ...newCardTitle, [list.id]: e.target.value })}
                    style={{ width: '92%', padding: '6px', marginBottom: '6px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
                  />
                  <button onClick={() => addCard(list.id)} style={{ width: '100%', padding: '6px', background: '#4299e1', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>+ Add Card</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
