import './Header.css'

const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="container d-flex justify-content-end align-items-center">
        <a href="#">Portal <i className="bi bi-chevron-down"></i></a>
        <a href="#">Contact Us</a>
        <a href="#"><i className="bi bi-globe"></i> English <i className="bi bi-chevron-down"></i></a>
      </div>
    </div>
  )
}

export default TopBar
