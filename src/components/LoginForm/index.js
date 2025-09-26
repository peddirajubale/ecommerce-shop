import {useState} from 'react'
import {useNavigate,Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const LoginForm = () => {
  const [username, setUsername] = useState('') // rahul
  const [password, setPassword] = useState('') // rahul@2021
  const [showErrorMessage, setShowErrorMessage] = useState(false)
  const [error, setError] = useState('')
  
  const navigate = useNavigate()
  const onLoginSuccess = (jwtToken)=>{
    Cookies.set('jwt_token', jwtToken, {expires:30})
    navigate('/',{replace:true})
  }

  const onLoginFailure = (errorMsg)=>{
        setShowErrorMessage(true)
        setError(errorMsg)
  }

  const onChangeUsername = event => {
    setUsername(event.target.value)
  }

  const onChangePassword = event => {
    setPassword(event.target.value)
  }

  const onSubmitForm = async event=>{
    event.preventDefault()
    const userDetails = {
        username,
        password
    }
    const url = 'https://apis.ccbp.in/login'

    const options = {
        method:"POST",
        body:JSON.stringify(userDetails)
    }

    const response = await fetch(url,options)
    const data = await response.json()
    console.log(data)
    
    if (response.ok === true){
        onLoginSuccess(data.jwt_token)
    }else{
        onLoginFailure(data.error_msg)
    }
  }

  const renderUsernameField = () => (
    <>
      <label className="input-label" htmlFor="username">
        USERNAME
      </label>
      <input
        type="text"
        id="username"
        className="username-input-filed"
        value={username}
        onChange={onChangeUsername}
      />
    </>
  )

  const renderPasswordField = () => (
    <>
      <label className="input-label" htmlFor="password">
        PASSWORD
      </label>
      <input
        type="password"
        id="password"
        className="password-input-filed"
        value={password}
        onChange={onChangePassword}
      />
    </>
  )

  const jwtToken = Cookies.get('jwt_token')
  if(jwtToken !== undefined){
        return <Navigate to="/" replace/>
    }
  return (
    
    <div className="login-form-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
        className="login-website-logo-mobile-image"
        alt="website logo"
      />
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
        className="login-image"
        alt="website login"
      />
      <form className="form-container" onSubmit={onSubmitForm}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
          className="login-website-logo-desktop-image"
          alt="website logo"
        />
        <div className="input-container">{renderUsernameField()}</div>
        <div className="input-container">{renderPasswordField()}</div>
        <button type="submit" className="login-button">
          Login
        </button>
        {
            showErrorMessage && <p className='error-message'>*{error}</p>
        }
      </form>
    </div>
  )
}

export default LoginForm
