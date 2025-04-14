import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import { useDispatch, useSelector } from 'react-redux';
import { closeModal, createEvent } from '../redux/eventsSlice';

Modal.setAppElement('#root');

function EventModal() {
  const dispatch = useDispatch();
  const { isModalOpen, selectedCell } = useSelector((state) => state.events);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('exercise');
  const [color, setColor] = useState('#2196f3');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  useEffect(() => {
    if (selectedCell?.start) {
      const start = new Date(selectedCell.start);
      const end = new Date(selectedCell.end);
      setStartTime(start.toISOString().slice(0, 16));
      setEndTime(end.toISOString().slice(0, 16));
    }

    setTitle(selectedCell?.prefillTitle || '');
    setCategory(selectedCell?.prefillCategory || 'exercise');
    setColor(selectedCell?.prefillColor || '#2196f3');
  }, [selectedCell]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEvent = {
      id: Date.now(),
      title,
      category,
      color,
      start: new Date(startTime),
      end: new Date(endTime),
    };

    dispatch(createEvent(newEvent));
    dispatch(closeModal());
  };

  return (
    <Modal
      isOpen={isModalOpen}
      onRequestClose={() => dispatch(closeModal())}
      contentLabel="Create Event"
      style={{
        content: {
          width: '400px',
          margin: 'auto',
          height: 'fit-content',
          borderRadius: '10px',
          padding: '20px',
        },
      }}
    >
      <h2>Create Event</h2>
      <form onSubmit={handleSubmit}>
        {/* Inputs */}
        <input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Title" style={{ width: '100%', marginBottom: '10px' }} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', marginBottom: '10px' }}>
          <option value="exercise">Exercise</option>
          <option value="eating">Eating</option>
          <option value="work">Work</option>
          <option value="relax">Relax</option>
          <option value="family">Family</option>
          <option value="social">Social</option>
        </select>
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} style={{ width: '100%', marginBottom: '10px' }} />
        <input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} required style={{ width: '100%', marginBottom: '10px' }} />
        <input type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} required style={{ width: '100%', marginBottom: '10px' }} />
        <button type="submit" style={{ padding: '8px 16px' }}>Create Event</button>
      </form>
    </Modal>
  );
}

export default EventModal;
