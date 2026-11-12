const Logout = ({ setUser }) => {
  
  const onLogout = () => {
    window.localStorage.removeItem('loggedBlogUser')
    setUser(null)
  }

  return (
    <button onClick={onLogout} >Logout</button>
  )
}

export default Logout