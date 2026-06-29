const Input = ({placeholder, value, name, change, type}) => {
  return (
    <>
    <input type={type}
    placeholder={placeholder}
    value={value}
    name={name}
    onChange={change}
    className="inpMain" />
    </>
  )
}
export default Input