import React from 'react';
import { Link } from 'react-router-dom';
import FAQSection from '@/components/FAQSection.jsx';

/**
 * ToolGuide — crawlable "how it works" content for tool pages.
 * Renders plain server-side HTML (steps, worked examples, related links) plus an FAQ block,
 * so thin calculator pages carry real, useful text for users and search engines.
 */
const GUIDES = {
  'time-difference-calculator': {
    heading: 'How to calculate the time difference between two cities',
    intro:
      'The time difference between two places is the gap between their UTC offsets on a given date. Because many countries change their clocks for daylight saving time (DST), the gap is not always the same all year, so this calculator always uses the current offsets rather than a fixed number.',
    steps: [
      'Choose the first city or time zone in the "from" selector.',
      'Choose the second city or time zone in the "to" selector.',
      'Read the result: it shows how many hours (and minutes) one place is ahead of or behind the other right now, with both live clocks.',
      'Use the converter or the meeting planner if you need to turn that gap into an actual meeting time.',
    ],
    examples: [
      'New York and London: 5 hours for most of the year. It drops to 4 hours for a few weeks in March and October/November, because the US and the UK change their clocks on different dates.',
      'Dubai and London: 4 hours in winter and 3 hours in summer. The UAE has no DST, so only London changes.',
      'India and London: 5 hours 30 minutes in winter and 4 hours 30 minutes in summer. India uses UTC+5:30 all year.',
    ],
    links: [
      ['/timezone-converter', 'Time zone converter'],
      ['/meeting-planner', 'Meeting planner'],
      ['/world-clock', 'World clock'],
      ['/time-difference/london-and-dubai', 'London and Dubai time difference'],
    ],
    faqs: [
      {
        question: 'How do I calculate the time difference between two countries?',
        answer:
          'Find the UTC offset of each place on the date you care about, then subtract one from the other. For example, UTC+5:30 (India) minus UTC+0 (London in winter) is 5 hours 30 minutes. This calculator does the subtraction for you and applies daylight saving time automatically.',
      },
      {
        question: 'Why does the time difference between two cities change during the year?',
        answer:
          'Because countries start and end daylight saving time on different dates, and some countries never use it. The gap can shift by an hour twice a year, and for a few weeks it can differ from the usual gap when only one of the two places has changed its clocks.',
      },
      {
        question: 'Does the calculator handle half-hour and 45-minute time zones?',
        answer:
          'Yes. Places such as India (UTC+5:30), Nepal (UTC+5:45) and parts of Australia (UTC+9:30) are shown with their exact offsets, so the result can include minutes as well as hours.',
      },
      {
        question: 'Is the result for today or for a future date?',
        answer:
          'The calculator shows the difference as of right now. For a date in the future, check the city pages or the converter, because a DST change between now and then can change the gap by an hour.',
      },
    ],
  },
  timer: {
    heading: 'How to use the online timer',
    intro:
      'This is a free countdown timer that runs in your browser. Set a duration, press start, and a sound plays when time is up. It needs no app, no sign-up and no download.',
    steps: [
      'Enter the hours, minutes and seconds you want to count down from.',
      'Press Start. The progress bar shows how much time is left.',
      'Press Pause to stop the clock and Start to resume, or Reset to go back to your original time.',
      'Keep the tab open so the sound alert can play when the timer reaches zero.',
    ],
    examples: [
      'Cooking: 10 minutes for pasta, 3 to 4 minutes for a soft-boiled egg.',
      'Focus work: the Pomodoro method uses 25 minutes of work followed by a 5 minute break.',
      'Workouts: 30 to 60 second intervals for rest between sets.',
      'Meetings: 5 minute warnings so presentations finish on time.',
    ],
    links: [
      ['/stopwatch', 'Stopwatch'],
      ['/countdown', 'Event countdown'],
      ['/time-calculator', 'Time calculator'],
      ['/world-clock', 'World clock'],
    ],
    faqs: [
      {
        question: 'Does the timer keep running if I switch tabs?',
        answer:
          'Usually yes, but browsers can slow down background tabs to save battery, so the alert may be a moment late. For long timers, keep the tab visible or open it in its own window.',
      },
      {
        question: 'How do I make sure I hear the alarm?',
        answer:
          'Turn up your device volume and allow sound for the site in your browser. Some browsers block audio until you have interacted with the page, so press Start on the page itself rather than loading it already running.',
      },
      {
        question: 'What is the difference between a timer and a stopwatch?',
        answer:
          'A timer counts down from a time you choose and alerts you at zero. A stopwatch counts up from zero so you can measure how long something takes.',
      },
    ],
  },
  countdown: {
    heading: 'How to count down to an event',
    intro:
      'The event countdown shows the days, hours, minutes and seconds left until a date you choose. Use it for birthdays, holidays, trips, product launches, exams and deadlines.',
    steps: [
      'Type a name for your event, for example "Summer holiday".',
      'Pick the date and time of the event.',
      'Read the live countdown. It updates every second.',
      'Change the date at any time to count down to something else.',
    ],
    examples: [
      'Count the days until a flight, a wedding or a school term starts.',
      'Track a project deadline in days and hours.',
      'Count down to the next public holiday or religious occasion.',
    ],
    links: [
      ['/date-calculator', 'Date calculator'],
      ['/timer', 'Countdown timer'],
      ['/hijri-calendar', 'Hijri calendar'],
      ['/world-clock', 'World clock'],
    ],
    faqs: [
      {
        question: 'Which time zone does the countdown use?',
        answer:
          'It uses the time zone of your device, so the event time is read as your local time. If your event is in another time zone, convert the time first with the time zone converter.',
      },
      {
        question: 'Does the countdown account for leap years and daylight saving?',
        answer:
          'Yes. The remaining time is calculated from real calendar dates, so leap days and clock changes are included.',
      },
      {
        question: 'How do I count only the working days until a date?',
        answer:
          'This page shows total elapsed time. For working days or business hours between two dates, use the date calculator or the work hours calculator.',
      },
    ],
  },
  'date-calculator': {
    heading: 'How to calculate the difference between two dates',
    intro:
      'The date calculator finds how many days, weeks, months and years lie between two dates, or the date you reach after adding or subtracting a number of days.',
    steps: [
      'Enter a start date and an end date.',
      'Read the result in days, and in weeks, months and years.',
      'To find a future or past date, enter a start date and add or subtract the number of days.',
      'Check whether the end date should be counted: the result shows the gap, not including the start day.',
    ],
    examples: [
      'From 1 January to 31 December in a non-leap year is 364 days.',
      'Adding 90 days to 1 March gives 30 May.',
      'A 30-day notice period starting on 15 June ends on 15 July.',
    ],
    links: [
      ['/countdown', 'Event countdown'],
      ['/time-calculator', 'Time calculator'],
      ['/work-hours-calculator', 'Work hours calculator'],
      ['/week-number', 'Week number'],
    ],
    faqs: [
      {
        question: 'Does the date calculator include the start and end date?',
        answer:
          'It counts the number of days between the two dates, so the start day is not counted twice. If you need both days counted, add one day to the result.',
      },
      {
        question: 'How are leap years handled?',
        answer:
          'Leap days (29 February) are counted when they fall inside your range, so a range that spans a leap year is one day longer than the same range in a normal year.',
      },
      {
        question: 'Can I use it to find a deadline?',
        answer:
          'Yes. Enter the start date and add the number of days. For deadlines in working days only, use the work hours calculator.',
      },
    ],
  },
  'work-hours-calculator': {
    heading: 'How to calculate your work hours',
    intro:
      'The work hours calculator turns start times, end times and unpaid breaks into a total of hours worked. It is useful for timesheets, payroll checks, freelancers and shift work.',
    steps: [
      'Enter your start time and end time for each day.',
      'Enter your unpaid break, for example 30 or 60 minutes.',
      'Read the daily total and the weekly total.',
      'Multiply the total hours by your hourly rate if you want to estimate pay.',
    ],
    examples: [
      '9:00 to 17:30 with a 30 minute unpaid break is 8 hours.',
      '8:00 to 16:00 with a 60 minute unpaid break is 7 hours.',
      'Five days of 8 hours each is a 40-hour week.',
    ],
    links: [
      ['/time-calculator', 'Time calculator'],
      ['/date-calculator', 'Date calculator'],
      ['/meeting-planner', 'Meeting planner'],
      ['/time-difference-calculator', 'Time difference calculator'],
    ],
    faqs: [
      {
        question: 'How do I calculate hours worked with a lunch break?',
        answer:
          'Subtract the unpaid break from the time between your start and end. For example, 9:00 to 17:30 is 8.5 hours, and a 30 minute break leaves 8 hours.',
      },
      {
        question: 'How do I handle a shift that ends after midnight?',
        answer:
          'Enter the end time as normal. When the end time is earlier than the start time, the calculator treats it as the next day, so a 22:00 to 06:00 shift counts as 8 hours.',
      },
      {
        question: 'Why do my hours show as decimals?',
        answer:
          'Payroll often uses decimal hours: 7 hours 30 minutes is 7.5 hours. Both forms are shown so you can use whichever your employer needs.',
      },
    ],
  },
};

export default function ToolGuide({ id, withFaq = true }) {
  const g = GUIDES[id];
  if (!g) return null;
  return (
    <>
      <section className="py-14 border-t border-border/40" aria-labelledby={`guide-${id}`}>
        <div className="container max-w-3xl mx-auto space-y-8">
          <div className="space-y-3">
            <h2 id={`guide-${id}`} className="text-2xl md:text-3xl font-bold tracking-tight">{g.heading}</h2>
            <p className="text-muted-foreground leading-relaxed">{g.intro}</p>
          </div>
          <ol className="list-decimal pl-6 space-y-2 text-muted-foreground leading-relaxed">
            {g.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Examples</h3>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
              {g.examples.map((e) => <li key={e}>{e}</li>)}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Related tools</h3>
            <ul className="flex flex-wrap gap-3">
              {g.links.map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-primary underline underline-offset-4 hover:no-underline">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {withFaq && <FAQSection faqs={g.faqs} title="Frequently asked questions" />}
    </>
  );
}
