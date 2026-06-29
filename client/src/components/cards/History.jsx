const History = ({amount, type, reason, time}) => {
  return (
    <>
    <div className="history-card">
    <div className="w-full flex flex-col">
        <div className="w-full flex border-b border-primary/30 pb-2 text-l items-center justify-between">
          <p>₹ {amount}</p>
        <p className={type === "Deduct" ? 'text-red-500' : 'text-green-500'}>{type}</p>
        <p>{reason}</p>
        </div>
        <div>
          <p className="text-text/50 mt-2 text-sm">{time}</p>
        </div>
    </div>
        </div>
    </>
  )
}
export default History