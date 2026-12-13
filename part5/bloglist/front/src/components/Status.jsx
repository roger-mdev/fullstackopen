import { Alert } from '@mui/material'

const Status = ({ status }) => {
  const baseStyle = {
    background: 'lightgrey',
    fontSize: '20px',
    borderStyle: 'solid',
    borderRadius: '5px',
    padding: '10px',
    marginBottom: '10px',
  }

  const style = {
    success: {
      ...baseStyle,
      color: 'green',
    },
    failure: {
      ...baseStyle,
      color: 'red',
    },
  }
  console.log(status)
  if (!status.note) {
    return null
  }
  return (
    <Alert style ={style[status.type]}>
      {status.note}
    </Alert>
  )
}

export default Status