import React from 'react';
import CalendarCell from './CalendarComponent';

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Let's do 24 hours time slots (you can later customize for 15 min slots!)
const timeSlots = Array.from({ length: 24 }, (_, index) => `${index}:00`);

function Calendar() {
  return (
    <div style={styles.calendarWrapper}>
      {/* Days Header */}
      <div style={styles.headerRow}>
        <div style={styles.timeColumn}></div> {/* Empty corner cell */}
        {daysOfWeek.map((day) => (
          <div key={day} style={styles.headerCell}>{day}</div>
        ))}
      </div>

      {/* Time Rows */}
      <div style={styles.body}>
        {timeSlots.map((time) => (
          <div key={time} style={styles.row}>
            <div style={styles.timeColumn}>{time}</div>
            {daysOfWeek.map((day) => (
              <CalendarCell key={`${day}-${time}`} day={day} time={time} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  calendarWrapper: {
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid #ccc',
    overflowX: 'auto',
  },
  headerRow: {
    display: 'grid',
    gridTemplateColumns: '100px repeat(7, 1fr)',
    backgroundColor: '#f0f0f0',
    borderBottom: '1px solid #ccc',
  },
  headerCell: {
    padding: '10px',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  body: {
    display: 'flex',
    flexDirection: 'column',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '100px repeat(7, 1fr)',
    borderBottom: '1px solid #eee',
  },
  timeColumn: {
    padding: '8px',
    borderRight: '1px solid #ccc',
    backgroundColor: '#f9f9f9',
    textAlign: 'center',
    fontSize: '12px',
  },
};

export default Calendar;
