import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid' // a plugin!

function DayCalendar(props) {
  console.log('props.initialDate: ', props.initialDate, typeof(props.initialDate))
  return (
    <FullCalendar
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
      initialDate={props.initialDate}
    />
  )
}

export default DayCalendar