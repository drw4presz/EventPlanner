import { useState } from "react";

function Calendar({ events, setEvents }) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState("");
    const [eventInput, setEventInput] = useState("");

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const monthName = currentDate.toLocaleString("en-US", {
        month: "long"
    });

    function changeMonth(amount) {
        setCurrentDate(new Date(year, month + amount, 1));
        setSelectedDate("");
    }

    function getDateKey(day) {
        return `${year}-${month + 1}-${day}`;
    }

    function addEvent() {
        if (!selectedDate || !eventInput.trim()) return;

        setEvents([...events, {
            id: crypto.randomUUID(),
            name: eventInput.trim(),
            date: selectedDate
        }]);

        setEventInput("");
    }

    function deleteEvent(id) {
        setEvents(events.filter(event => event.id !== id));
    }

    return (
        <section>
            <h2>Interactive Calendar:</h2>
            <p>Schedule and manage your upcoming events here.</p>

            <div className="calendar-header">
                <button onClick={() => changeMonth(-1)}>
                    Previous
                </button>

                <h3>{monthName} {year}</h3>

                <button onClick={() => changeMonth(1)}>
                    Next
                </button>
            </div>

            <div className="calendar-grid">

                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
                    .map(day => (
                        <div className="weekday" key={day}>
                            {day}
                        </div>
                    ))}

                {Array.from({ length: firstDay }, (_, i) => (
                    <div className="empty-day" key={`empty-${i}`} />
                ))}

                {Array.from({ length: daysInMonth }, (_, i) => {
                    const day = i + 1;
                    const dateKey = getDateKey(day);

                    return (
                        <button
                            key={dateKey}
                            className={`calendar-day ${
                                selectedDate === dateKey
                                    ? "selected-day" : ""
                            }`}
                            onClick={() => setSelectedDate(dateKey)}
                        >
                            <strong>{day}</strong>

                            {events
                                .filter(event => event.date === dateKey)
                                .map(event => (
                                    <span
                                        className="calendar-event"
                                        key={event.id}
                                    >
                                        {event.name}
                                    </span>
                                ))}
                        </button>
                    );
                })}
            </div>

            {selectedDate && (
                <div className="event-editor">
                    <h3>Events for {selectedDate}</h3>

                    <div className="input-row">
                        <input
                            type="text"
                            placeholder="Enter event name..."
                            value={eventInput}
                            onChange={e => setEventInput(e.target.value)}
                        />

                        <button onClick={addEvent}>
                            Add Event
                        </button>
                    </div>

                    {events
                        .filter(event => event.date === selectedDate)
                        .map(event => (
                            <div className="task-card" key={event.id}>
                                <span>{event.name}</span>

                                <button onClick={() => deleteEvent(event.id)}>
                                    Delete
                                </button>
                            </div>
                        ))}
                </div>
            )}
        </section>
    );
}

export default Calendar;