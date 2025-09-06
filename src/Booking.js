import React, { useState } from 'react';
import './Booking.css';

function Booking() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('10:30 AM');

  const times = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:45 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
  ];
  const disabledTimes = ['12:00 PM', '5:30 PM'];

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const handleDateClick = (day) => {
    const newDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day);
    setSelectedDate(newDate);
  };

  const renderCalendar = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);

    return (
      <div className="calendar">
        {blanks.map(blank => (
          <div key={`blank-${blank}`} className="calendar-day empty"></div>
        ))}
        {dates.map(date => (
          <div key={date} className="calendar-day">
            <button
              className={`btn btn-outline-primary ${selectedDate.getDate() === date ? 'active' : ''}`}
              onClick={() => handleDateClick(date)}
            >
              {date}
            </button>
          </div>
        ))}
      </div>
    );
  };

  const goToPreviousMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1));
  };

  return (
    <div className="booking-container p-4">
      <h3 className="mb-4">Services</h3>
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="service">Service</label>
            <select className="form-control" id="service">
              <option>Teeth Whitening</option>
              <option>Braces</option>
              <option>Cleaning</option>
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="doctor">Doctor</label>
            <select className="form-control" id="doctor">
              <option>Dr. Anika Rahman</option>
              <option>Dr. John Doe</option>
            </select>
          </div>
        </div>
      </div>

      <div className="calendar-container mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <button className="btn btn-link" onClick={goToPreviousMonth}>&lt;</button>
          <h5 className="mb-0">{selectedDate.toLocaleString('default', { month: 'long' })} {selectedDate.getFullYear()}</h5>
          <button className="btn btn-link" onClick={goToNextMonth}>&gt;</button>
        </div>
        {renderCalendar()}
      </div>

      <div className="time-slots-container">
        <h5 className="mb-3">Available Times</h5>
        <div className="row">
          {times.map(time => (
            <div className="col-2 mb-2" key={time}>
              <button
                className={`btn btn-outline-secondary w-100 ${selectedTime === time ? 'active' : ''}`}
                disabled={disabledTimes.includes(time)}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="text-right mt-4">
        <button className="btn btn-primary">Confirm Booking</button>
      </div>
    </div>
  );
}

export default Booking;
