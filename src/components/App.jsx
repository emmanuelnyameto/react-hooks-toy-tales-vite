import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

const API = "http://localhost:3001/toys";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [toys, setToys] = useState([]);
// On first load, GET all toys and store them in state
  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then((data) => setToys(data))
      .catch((error) => console.error(error));
  }, []);

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }
// On form submit, POST the new toy with 0 likes and add it to state
  function handleAddToy(newToy) {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newToy, likes: 0 }),
    })
      .then((r) => r.json())
      .then((createdToy) => setToys((toys) => [...toys, createdToy]))
      .catch((error) => console.error(error));
  }
// On donate, DELETE the toy, then remove it from state
  function handleDonate(id) {
    fetch(`${API}/${id}`, { method: "DELETE" })
      .then((r) => {
        if (r.ok) {
          setToys((toys) => toys.filter((toy) => toy.id !== id));
        }
      })
      .catch((error) => console.error(error));
  }
// On like, PATCH the new count and swap in the updated toy, keeping the order

  function handleLike(toy) {
    fetch(`${API}/${toy.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes: toy.likes + 1 }),
    })
      .then((r) => r.json())
      .then((updatedToy) =>
        setToys((toys) =>
          toys.map((t) => (t.id === updatedToy.id ? updatedToy : t))
        )
      )
      .catch((error) => console.error(error));
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer toys={toys} onDonate={handleDonate} onLike={handleLike} />
    </>
  );
}

export default App;