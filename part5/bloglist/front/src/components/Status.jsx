const Status = ({ status }) => {
  const baseStyle = {
    background: "lightgrey",
    fontSize: "20px",
    borderStyle: "solid",
    borderRadius: "5px",
    padding: "10px",
    marginBottom: "10px",
  }

  const style = {
    success: {
      ...baseStyle,
      color: "green",
    },
    failure: {
      ...baseStyle,
      color: "red",
    },
  }
  console.log(status)
  if (!status.note) {
    console.log("failed the check")
    return null
  }
    console.log("passed the check")
  console.log(status)
  return (
    <div style={style[status.type]}>
      {status.note}
    </div>
  )
}

export default Status