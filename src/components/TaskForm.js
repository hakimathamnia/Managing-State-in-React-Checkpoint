import React, { useId, useState } from 'react';
import { PRIORITIES } from '../utils/tasks';

const emptyTask = { name: '', description: '', priority: 'medium', dueDate: '' };

// Check the form: returns an object with one message per invalid field.
// trim() is used so a field with only spaces counts as empty.
const validate = (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = 'The task name is required.';
  if (!values.description.trim()) errors.description = 'The description is required.';
  return errors;
};

// TaskForm: controlled form used to add a task AND to edit a task.
// - initialTask: values used to pre-fill the form (edit mode)
// - onCancel: if it is given, a Cancel button is displayed (edit mode)
const TaskForm = ({ initialTask = emptyTask, submitLabel, onSubmit, onCancel }) => {
  const [values, setValues] = useState({
    name: initialTask.name,
    description: initialTask.description,
    priority: initialTask.priority,
    dueDate: initialTask.dueDate,
  });
  const [errors, setErrors] = useState({});

  // The add form and the edit form can be on the page together,
  // so each one needs unique ids for its labels
  const formId = useId();

  // Update one field and remove its error message
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  // Validate the form, send the values to the parent, then reset the form
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate(values);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      ...values,
      name: values.name.trim(),
      description: values.description.trim(),
    });
    setValues(emptyTask);
    setErrors({});
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor={`${formId}-name`}>Task name *</label>
        <input
          id={`${formId}-name`}
          name="name"
          placeholder="Example: Learn React hooks"
          value={values.name}
          onChange={handleChange}
          className={errors.name ? 'invalid' : ''}
          aria-invalid={Boolean(errors.name)}
          autoFocus={Boolean(onCancel)} // in edit mode, we can type directly
        />
        {errors.name && (
          <p className="field-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor={`${formId}-description`}>Description *</label>
        <textarea
          id={`${formId}-description`}
          name="description"
          placeholder="What do you need to do?"
          rows="3"
          value={values.description}
          onChange={handleChange}
          className={errors.description ? 'invalid' : ''}
          aria-invalid={Boolean(errors.description)}
        />
        {errors.description && (
          <p className="field-error" role="alert">
            {errors.description}
          </p>
        )}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor={`${formId}-priority`}>Priority</label>
          <select
            id={`${formId}-priority`}
            name="priority"
            value={values.priority}
            onChange={handleChange}
          >
            {PRIORITIES.map((priority) => (
              <option key={priority.value} value={priority.value}>
                {priority.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor={`${formId}-dueDate`}>Due date (optional)</label>
          <input
            id={`${formId}-dueDate`}
            type="date"
            name="dueDate"
            value={values.dueDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
