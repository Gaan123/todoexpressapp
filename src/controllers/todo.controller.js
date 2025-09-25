import Todo from '../models/Todo.js';

function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

export const listTodos = asyncHandler(async (req, res) => {
  const { completed } = req.query;
  const filter = {};
  if (completed !== undefined) {
    filter.completed = completed === 'true';
  }
  const todos = await Todo.find(filter).sort({ createdAt: -1 });
  res.json(todos);
});

export const getTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const todo = await Todo.findById(id);
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  res.json(todo);
});

export const createTodo = asyncHandler(async (req, res) => {
  const { title, description, completed, dueDate } = req.body;
  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'title is required' });
  }
  const todo = await Todo.create({
    title: title.trim(),
    description,
    completed,
    dueDate,
  });
  res.status(201).json(todo);
});

export const updateTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const todo = await Todo.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  res.json(todo);
});

export const deleteTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const todo = await Todo.findByIdAndDelete(id);
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  res.status(204).send();
});


