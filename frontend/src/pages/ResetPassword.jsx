
import Input from '../components/Input'
import Button from '../components/Button'
import { useParams } from 'react-router-dom'

import { useDispatch } from 'react-redux'
import { resetPassword } from '../redux/userSlice'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ResetPassword = () => {
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const { token } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const forgotFunc = async () => {
    setError("");
    setMessage("");
    try {
      const res = await dispatch(resetPassword({ token, password }))
      if (res.payload && res.payload.token) {
        setMessage("Şifre başarıyla değiştirildi. Giriş sayfasına yönlendiriliyorsunuz...")
        setTimeout(() => {
          navigate("/auth")
        }, 2000)
      } else if (res.payload && res.payload.message) {
        setError(res.payload.message)
      } else {
        setError("Bir hata oluştu. Lütfen tekrar deneyin.")
      }
    } catch (err) {
      setError("Bir hata oluştu. Lütfen tekrar deneyin.")
    }
  }

  return (
    <div className='flex h-screen items-center justify-center'>
      <div className='1/3 space-y-3'>
        <div className='text-3xl '>Yeni Şifre Oluştur</div>
        <Input placeholder={"Yeni Şifre"} onChange={(e) => setPassword(e.target.value)} name={"password"} id={""} type={"password"} />
        <Button text={"Onayla"} onClick={forgotFunc} />
        {message && <div className='text-green-600'>{message}</div>}
        {error && <div className='text-red-600'>{error}</div>}
      </div>
    </div>
  )
}

export default ResetPassword