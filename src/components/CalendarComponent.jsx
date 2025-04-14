import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { openModal, moveEvent, deleteEvent } from '../redux/eventsSlice';
import { useDrop } from 'react-dnd';

const localizer = momentLocalizer(moment);

// ✅ Custom Event Display
const CustomEvent = ({ event }) => (
  <div>
    <div style={{ fontWeight: 'bold' }}>{event.title}</div>
    <div style={{ fontSize: '11px', opacity: 0.9 }}>
      {moment(event.start).format('hh:mm A')} - {moment(event.end).format('hh:mm A')}
    </div>
  </div>
);

// ✅ Month view wrapper for individual days
const CustomDateCellWrapper = ({ value, children }) => {
  const dispatch = useDispatch();

  const [, drop] = useDrop(() => ({
    accept: 'EXTERNAL_TASK',
    drop: (item) => {
      const start = new Date(value);
      start.setHours(9, 0, 0, 0); // default 9am
      const end = new Date(start.getTime() + 30 * 60000);

      dispatch(openModal({
        start: start.toISOString(),
        end: end.toISOString(),
        prefillTitle: item.taskName,
        prefillCategory: item.goalCategory,
        prefillColor: item.goalColor,
      }));
    },
  }));

  return React.cloneElement(React.Children.only(children), { ref: drop });
};

function CalendarComponent() {
  const dispatch = useDispatch();
  const events = useSelector(state => state.events.events);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState('week');

  const mappedEvents = useMemo(() => events.map(event => ({
    ...event,
    start: new Date(event.start),
    end: new Date(event.end),
  })), [events]);

  // ✅ Global Drop Handler — cleaner than individual slots!
  const [, dropRef] = useDrop(() => ({
    accept: 'EXTERNAL_TASK',
    drop: (item, monitor) => {
      const clientOffset = monitor.getClientOffset();
      const calendarContent = document.querySelector('.rbc-time-content');

      if (!clientOffset || !calendarContent) return;

      const calendarRect = calendarContent.getBoundingClientRect();
      const x = clientOffset.x - calendarRect.left;
      const y = clientOffset.y - calendarRect.top;

      // Step 1: Get day column width
      const columnCount = document.querySelectorAll('.rbc-time-header-content .rbc-header').length;
      const columnWidth = calendarRect.width / columnCount;

      // Step 2: Determine day index
      const dayIndex = Math.floor(x / columnWidth);
      const targetDate = new Date(currentDate);
      targetDate.setDate(currentDate.getDate() + dayIndex);

      // Step 3: Calculate time slot
      const timeSlotHeight = document.querySelector('.rbc-time-slot')?.getBoundingClientRect().height || 40;
      const minutesFromTop = Math.round(y / timeSlotHeight) * 30;

      targetDate.setHours(0, 0, 0, 0);
      targetDate.setMinutes(minutesFromTop);

      const end = new Date(targetDate.getTime() + 30 * 60000);

      dispatch(openModal({
        start: targetDate.toISOString(),
        end: end.toISOString(),
        prefillTitle: item.taskName,
        prefillCategory: item.goalCategory,
        prefillColor: item.goalColor,
      }));
    },
  }));

  const handleSelectSlot = ({ start, end }) => {
    dispatch(openModal({ start: start.toISOString(), end: end.toISOString() }));
  };

  const handleSelectEvent = (event) => {
    if (window.confirm('Delete this event?')) {
      dispatch(deleteEvent(event.id));
    }
  };

  const handleEventDrop = ({ event, start, end }) => {
    dispatch(moveEvent({
      eventId: event.id,
      newStart: start.toISOString(),
      newEnd: end.toISOString(),
    }));
  };

  const handleEventResize = ({ event, start, end }) => {
    dispatch(moveEvent({
      eventId: event.id,
      newStart: start.toISOString(),
      newEnd: end.toISOString(),
    }));
  };

  const eventPropGetter = (event) => ({
    style: {
      backgroundColor: event.color || '#2196f3',
      color: 'white',
      borderRadius: '5px',
      border: 'none',
      display: 'block',
      padding: '2px 4px',
      fontSize: '12px',
    },
  });

  const handleNavigate = (date) => setCurrentDate(date);
  const handleViewChange = (view) => setCurrentView(view);

  return (
    <div ref={dropRef} style={{ height: '90vh', padding: '20px', flex: 1 }}>
      <Calendar
        localizer={localizer}
        events={mappedEvents}
        startAccessor="start"
        endAccessor="end"
        selectable
        resizable
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        onEventDrop={handleEventDrop}
        onEventResize={handleEventResize}
        draggableAccessor={() => true}
        defaultView="week"
        view={currentView}
        views={['week', 'day', 'month']}
        step={15}
        timeslots={4}
        eventPropGetter={eventPropGetter}
        components={{
          event: CustomEvent,
          dateCellWrapper: CustomDateCellWrapper,
        }}
        popup
        date={currentDate}
        onNavigate={handleNavigate}
        onView={handleViewChange}
      />
    </div>
  );
}

export default CalendarComponent;
