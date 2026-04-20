import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid' // a plugin!
import interactionPlugin from "@fullcalendar/interaction"

function MonthCalendar({ handler }) {

  return (
    <FullCalendar
      plugins={[ dayGridPlugin, interactionPlugin ]}
      initialView="dayGridMonth"
      headerToolbar = {
        {
            left: 'prev,next',
            center: 'title',
            right: '' // user can switch between the two}
        }
      }
      dayHeaderFormat = {
        { weekday: 'narrow' }
      }
      contentHeight={'300px'}
    //   dateClick={handleDateClick}
      dateClick={handler}
    />
  )
}

export default MonthCalendar