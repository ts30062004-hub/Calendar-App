import React, { useEffect, useState } from 'react';
import { useDrag } from 'react-dnd';

const mockData = [
  {
    id: 'goal1',
    name: 'Learn',
    color: '#2196f3',
    tasks: [
      { id: 'task1', name: 'AI Based Agents' },
      { id: 'task2', name: 'MLE' },
      { id: 'task3', name: 'DE Related' },
      { id: 'task4', name: 'Basics' },
    ],
  },
  {
    id: 'goal2',
    name: 'Exercise',
    color: '#4caf50',
    tasks: [
      { id: 'task5', name: 'Morning Yoga' },
      { id: 'task6', name: 'Gym Session' },
      { id: 'task7', name: 'Evening Walk' },
    ],
  },
];

function Sidebar() {
  const [goals, setGoals] = useState([]);
  const [activeGoal, setActiveGoal] = useState(null);

  useEffect(() => {
    setGoals(mockData);
  }, []);

  const handleGoalClick = (goalId) => {
    setActiveGoal(prev => (prev === goalId ? null : goalId));
  };

  return (
    <aside style={{ width: '250px', padding: '20px', borderRight: '1px solid #ddd', backgroundColor: '#f9f9f9' }}>
      <h3 style={{ marginBottom: '20px' }}>Goals</h3>
      {goals.map(goal => (
        <div key={goal.id} style={{ marginBottom: '15px' }}>
          <div
            onClick={() => handleGoalClick(goal.id)}
            style={{ cursor: 'pointer', color: goal.color, fontWeight: 'bold', marginBottom: '5px' }}
          >
            {goal.name}
          </div>

          {activeGoal === goal.id && (
            <div style={{ marginLeft: '10px' }}>
              {goal.tasks.map(task => (
                <DraggableTask
                  key={task.id}
                  task={task}
                  goalColor={goal.color}
                  goalCategory={goal.name.toLowerCase()}
                />
              ))}
            </div>
          )}
        </div>
      ))}
    </aside>
  );
}

function DraggableTask({ task, goalColor, goalCategory }) {
  const [, drag] = useDrag(() => ({
    type: 'EXTERNAL_TASK',
    item: {
      taskName: task.name,
      goalColor,
      goalCategory,
    },
  }));

  return (
    <div
      ref={drag}
      style={{
        padding: '4px 8px',
        backgroundColor: goalColor,
        color: 'white',
        borderRadius: '4px',
        marginBottom: '5px',
        cursor: 'grab',
        fontSize: '13px',
      }}
    >
      {task.name}
    </div>
  );
}

export default Sidebar;
