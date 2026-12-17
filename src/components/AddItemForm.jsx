
import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [enteredName, setEnteredName] = useState('');
  const [validationMessage, setValidationMessage] = useState('');

  async function handleFormSubmit(event) {
    event.preventDefault();

    const cleanedName = enteredName.trim();

    // Prevent submitting an empty name
    if (cleanedName === '') {
      setValidationMessage('Please enter an item name.');
      return;
    }

    setValidationMessage('');

    try {
      await onAdd(cleanedName);
      setEnteredName('');
    } catch (submissionError) {
      setValidationMessage(
        'Failed to add item. Please try again.'
      );
    }
  }

  return (
    <section>
      <h2>Add New Item</h2>

      <form onSubmit={handleFormSubmit}>
        <label htmlFor="item-name">Name:</label>

        <input
          id="item-name"
          type="text"
          placeholder="Enter item name"
          value={enteredName}
          onChange={(event) => setEnteredName(event.target.value)}
        />

        {validationMessage && (
          <p role="alert">{validationMessage}</p>
        )}

        <button type="submit">Add Item</button>
      </form>
    </section>
  );
}
