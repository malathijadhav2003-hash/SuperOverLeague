const element = (
  //   Write your code here.
  <div className='col-12'>
    <div className='bg-container'>
      <h1 id='heading'>Super Over League</h1>
      <div className='image-container'>
        <img
          src='https://assets.ccbp.in/frontend/react-js/rcb-img.png'
          alt='RCB'
          className='team-logo'
        />
        <img
          src='https://assets.ccbp.in/frontend/react-js/csk-img.png'
          alt='CSK'
          className='team-logo'
        />
      </div>
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
