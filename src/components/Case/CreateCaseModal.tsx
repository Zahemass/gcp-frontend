import React, { useState } from 'react';
import Modal from '../shared/Modal';
import Button from '../shared/Button';

interface CreateCaseModalProps {
  show: boolean;
  onClose: () => void;
  onCreate: (data: {
    case_number: string;
    title: string;
    description?: string;
    status?: string;
  }) => void;
}

const CreateCaseModal: React.FC<CreateCaseModalProps> = ({ show, onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // ✅ Sequential case number generator (auto increments)
  const generateCaseNumber = (): string => {
    const year = new Date().getFullYear();
    const lastNum = Number(localStorage.getItem('last_case_num') || 0) + 1;
    localStorage.setItem('last_case_num', String(lastNum));
    return `CASE-${year}-${String(lastNum).padStart(3, '0')}`;
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      alert('Case title is required');
      return;
    }

    const newCase = {
      case_number: generateCaseNumber(), // ✅ send to backend
      title,
      description,
      status: 'active',
    };

    onCreate(newCase); // ✅ this sends payload to backend via useCase / CaseContext

    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <Modal show={show} onClose={onClose} title="Create New Case">
      <div className="mb-3">
        <label className="form-label fw-semibold">Case Title</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter case title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold">Description</label>
        <textarea
          className="form-control"
          placeholder="Describe the case..."
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="text-end">
        <Button onClick={handleSubmit}>Create</Button>
      </div>
    </Modal>
  );
};

export default CreateCaseModal;
