import React, { useState } from 'react';
import './Booking.css';

function Booking() {
  const [selectedDate, setSelectedDate] = useState(5);
  const [selectedTime, setSelectedTime] = useState('10:30 AM');

  const dates = Array.from({ length: 31 }, (_, i) => i + 1);
  const times = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:45 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
  ];
  const disabledTimes = ['12:00 PM', '5:30 PM'];

  return (
    <div className="booking-container p-4">
      <h3 className="mb-4">Book an Appointment</h3>
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="service">Service</label>
            <select className="form-control" id="service">
              <option>Teeth Whitening</option>
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="doctor">Doctor</label>
            <select className="form-control" id="doctor">
              <option>Dr. Anika Rahman</option>
            </select>
          </div>
        </div>
      </div>

      <div className="calendar-container mb-4">
        <h5 className="mb-3">July 2024</h5>
        <div className="d-flex justify-content-between">
          {dates.map(date => (
            <button
              key={date}
              className={`btn btn-outline-primary ${selectedDate === date ? 'active' : ''}`}
              onClick={() => setSelectedDate(date)}
            >
              {date}
            </button>
          ))}
        </div>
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
