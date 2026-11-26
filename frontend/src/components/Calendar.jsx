
function Calendar() {
  const today = new Date();

  return (
    <div>
      <h1>{today.getDate()}</h1>
      <h2>
        {today.toLocaleString("en-US", { month: "short" })}
      </h2>
    </div>
  );
}

export default Calendar;
