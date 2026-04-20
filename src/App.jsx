import { useState, useRef, useEffect } from 'react'
import './App.css'
import MonthCalendar from './MonthCalendar'
import DayCalendar from './DayCalendar'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid' // a plugin!

function App() {
  const [currDay, setCurrDay] = useState(null)
  const calendarRef = useRef(null);

  const handleNotify = (data) => {
    console.log("Child notified with:", data.dateStr);
    setCurrDay(data.dateStr)
    const calendarApi = calendarRef.current.getApi();
    // Navigate to a specific date (YYYY-MM-DD)
    calendarApi.gotoDate(data.dateStr);
  };

  return (
    <div className="grid grid-cols-[300px_1fr] gap-2 h-screen">
      <div >
        <MonthCalendar handler={handleNotify}/>
      </div>
      <div >
        {/* <DayCalendar initialDate={currDay}/> */}
        <FullCalendar
          ref={calendarRef}
          plugins={[ timeGridPlugin ]}
          initialView="timeGridDay"
          headerToolbar = {
            {
                left: 'prev,next',
                center: 'title',
                right: '' // user can switch between the two}
            }
          }
          allDaySlot = {false}
          height={'auto'}
          initialDate={currDay}
        />
      </div>
    </div>
  )
}

export default App
